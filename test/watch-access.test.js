// Access-control tests for the loopback Agent Watch endpoints.
// Run: node --test test/watch-access.test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { createHostingServer } from '../lib/hosting.js';
import { HearthStore } from '../lib/store.js';

// A stand-in for DSH's connection.admit: applies the same Host/Origin source policy and verifies a
// cookie, so the tests exercise real decisions rather than a stub that always says yes.
function fakeAdmit({ validCookie = 'dsh-session=ok' } = {}) {
  return ({ headers }) => {
    const host = String(headers.host || '');
    const origin = headers.origin;
    if (!/^(127\.0\.0\.1|localhost):\d+$/.test(host)) return { rejection: 403 };
    if (origin && origin !== 'null') {
      let same = false;
      try { same = new URL(origin).host === host; } catch {}
      if (!same) return { rejection: 403 };
    }
    if (String(headers.cookie || '').split(';').map((c) => c.trim()).includes(validCookie)) {
      return { peer: { id: 'test-peer' } };
    }
    return { rejection: 401 };
  };
}

async function withServer(opts, fn) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-watch-'));
  const store = new HearthStore({ dataDir });
  store.publishApp({ id: 'dsh-watch', name: 'Agent 值守', html: '<h1>w</h1>' });
  const rulesSeen = [];
  const watch = {
    buildSnapshot: async () => ({ summary: { waiting_count: 1 }, sessions: [{ title: 'secret session title' }] }),
    updateRules: (body) => { rulesSeen.push(body); return { ...body }; },
    sendTestNotification: async () => { rulesSeen.push('__test__'); return { id: 1 }; },
  };
  const hosting = createHostingServer(store, null, watch);
  if (opts.admit !== null) hosting.setWatchAdmit(opts.admit ?? fakeAdmit());
  const port = await hosting.start(0);
  const base = `http://127.0.0.1:${port}`;
  try {
    return await fn({ base, port, rulesSeen });
  } finally {
    hosting.stop();
    store.close();
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
}

const SNAP = '/api/builtin/dsh-watch/snapshot';
const RULES = '/api/builtin/dsh-watch/rules';
const TEST = '/api/builtin/dsh-watch/test';
const cookie = { cookie: 'dsh-session=ok' };

test('admission unavailable (no connection service): every endpoint is closed, nothing leaks', async () => {
  await withServer({ admit: null }, async ({ base, rulesSeen }) => {
    for (const [url, init] of [[SNAP, {}], [RULES, { method: 'PUT', body: '{}' }], [TEST, { method: 'POST' }]]) {
      const res = await fetch(base + url, init);
      assert.equal(res.status, 503, `${url} must be 503 without Host admission`);
      assert.equal((await res.text()).includes('secret session title'), false);
    }
    assert.deepEqual(rulesSeen, []);
  });
});

test('admit throwing: fail closed', async () => {
  await withServer({ admit: () => { throw new Error('connection gone'); } }, async ({ base, rulesSeen }) => {
    const res = await fetch(base + SNAP);
    assert.equal(res.status, 500);
    assert.equal((await res.text()).includes('secret session title'), false);
    assert.deepEqual(rulesSeen, []);
  });
});

// Regression: `admit` checks the request source before it verifies credentials, and in the real Host
// the credential step needs a second injected service. If that step throws, a request with a valid
// source but no credentials must NOT slip through on the strength of the source check alone.
test('admit that passes the source check but fails in the credential step never admits', async () => {
  const admit = ({ headers }) => {
    if (!/^127\.0\.0\.1:\d+$/.test(String(headers.host))) return { rejection: 403 };
    if (headers.origin && headers.origin !== 'null') return { rejection: 403 };
    throw new Error('cannot get property "connection.authentication" without inject');
  };
  await withServer({ admit }, async ({ base, rulesSeen }) => {
    const res = await fetch(base + SNAP);
    assert.equal(res.status, 500);
    assert.equal((await res.text()).includes('secret session title'), false);
    assert.equal((await fetch(base + TEST, { method: 'POST' })).status, 500);
    assert.deepEqual(rulesSeen, []);
  });
});

test('credential verification is really consulted for a same-source request', async () => {
  let verified = 0;
  const admit = ({ headers }) => {
    if (!/^127\.0\.0\.1:\d+$/.test(String(headers.host))) return { rejection: 403 };
    if (headers.origin && headers.origin !== 'null') return { rejection: 403 };
    verified += 1;
    return String(headers.cookie || '').includes('dsh-session=ok') ? { peer: { id: 'p' } } : { rejection: 401 };
  };
  await withServer({ admit }, async ({ base }) => {
    assert.equal((await fetch(base + SNAP)).status, 401);
    assert.equal((await fetch(base + SNAP, { headers: cookie })).status, 200);
    assert.equal(verified, 2, 'both same-source requests reached the credential step');
  });
});

test('no DSH cookie: a local process or a browser that is not signed in cannot read session state', async () => {
  await withServer({}, async ({ base }) => {
    const res = await fetch(base + SNAP);
    assert.equal(res.status, 401);
    const body = await res.text();
    assert.equal(body.includes('secret session title'), false);
  });
});

test('no DSH cookie: rule changes and test notifications are refused', async () => {
  await withServer({}, async ({ base, rulesSeen }) => {
    assert.equal((await fetch(base + RULES, { method: 'PUT', body: '{"enabled":false}' })).status, 401);
    assert.equal((await fetch(base + TEST, { method: 'POST' })).status, 401);
    assert.deepEqual(rulesSeen, []);
  });
});

test('a web page on another origin is refused even when it carries the signed-in cookie', async () => {
  await withServer({}, async ({ base, rulesSeen }) => {
    const evil = { ...cookie, origin: 'https://evil.example' };
    const read = await fetch(base + SNAP, { headers: evil });
    assert.equal(read.status, 403);
    assert.equal((await read.text()).includes('secret session title'), false);
    assert.equal((await fetch(base + RULES, { method: 'PUT', headers: evil, body: '{"enabled":false}' })).status, 403);
    assert.equal((await fetch(base + TEST, { method: 'POST', headers: evil })).status, 403);
    assert.deepEqual(rulesSeen, []);
    // and it gets no CORS grant to read a response from a script
    assert.equal(read.headers.get('access-control-allow-origin'), null);
  });
});

test('a sandboxed (Origin: null) page may read the snapshot but never change rules or notify', async () => {
  await withServer({}, async ({ base, rulesSeen }) => {
    const sandboxed = { ...cookie, origin: 'null' };
    const read = await fetch(base + SNAP, { headers: sandboxed });
    assert.equal(read.status, 200);
    assert.equal(read.headers.get('access-control-allow-origin'), 'null');
    assert.equal((await fetch(base + RULES, { method: 'PUT', headers: sandboxed, body: '{"enabled":false}' })).status, 403);
    assert.equal((await fetch(base + TEST, { method: 'POST', headers: sandboxed })).status, 403);
    assert.deepEqual(rulesSeen, []);
  });
});

test('preflight for a state-changing method is refused; only the snapshot read is preflightable', async () => {
  await withServer({}, async ({ base }) => {
    const pre = (method) => fetch(base + SNAP, { method: 'OPTIONS', headers: { origin: 'null', 'access-control-request-method': method } });
    assert.equal((await pre('GET')).status, 204);
    assert.equal((await pre('PUT')).status, 403);
    assert.equal((await fetch(base + RULES, { method: 'OPTIONS', headers: { origin: 'null', 'access-control-request-method': 'PUT' } })).status, 403);
  });
});

test('DNS-rebinding style Host header is refused by Host admission even with the cookie', async () => {
  await withServer({}, async ({ port, rulesSeen }) => {
    // fetch() refuses to override Host, so send the rebinding request on a raw socket.
    const status = await new Promise((resolve, reject) => {
      const req = http.request({ host: '127.0.0.1', port, path: SNAP, method: 'GET', headers: { ...cookie, host: 'rebind.attacker.example' } }, (res) => {
        let body = '';
        res.setEncoding('utf8');
        res.on('data', (c) => { body += c; });
        res.on('end', () => resolve({ status: res.statusCode, body }));
      });
      req.on('error', reject);
      req.end();
    });
    assert.equal(status.status, 403);
    assert.equal(status.body.includes('secret session title'), false);
    assert.deepEqual(rulesSeen, []);
  });
});

test('the signed-in owner on this Host is admitted', async () => {
  await withServer({}, async ({ base, rulesSeen }) => {
    const read = await fetch(base + SNAP, { headers: cookie });
    assert.equal(read.status, 200);
    assert.equal(read.headers.get('access-control-allow-origin'), null, 'same-origin caller gets no CORS grant');
    assert.equal((await read.json()).sessions[0].title, 'secret session title');

    const put = await fetch(base + RULES, { method: 'PUT', headers: { ...cookie, 'content-type': 'application/json' }, body: '{"enabled":false}' });
    assert.equal(put.status, 200);
    assert.equal((await fetch(base + TEST, { method: 'POST', headers: cookie })).status, 200);
    assert.deepEqual(rulesSeen, [{ enabled: false }, '__test__']);
  });
});

test('malformed rule bodies are rejected as 400 without touching the rules', async () => {
  await withServer({}, async ({ base, rulesSeen }) => {
    const res = await fetch(base + RULES, { method: 'PUT', headers: { ...cookie, 'content-type': 'application/json' }, body: '{bad json' });
    assert.equal(res.status, 400);
    assert.deepEqual(rulesSeen, []);
  });
});

test('denied responses are never cacheable', async () => {
  await withServer({}, async ({ base }) => {
    for (const [url, headers] of [[SNAP, {}], [SNAP, { ...cookie, origin: 'https://evil.example' }], [RULES, { origin: 'null' }]]) {
      const res = await fetch(base + url, { method: url === RULES ? 'PUT' : 'GET', headers, body: url === RULES ? '{}' : undefined });
      assert.equal(res.headers.get('cache-control'), 'no-store', `${url} ${JSON.stringify(headers)}`);
    }
  });
});
