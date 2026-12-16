// Access-control tests for the loopback notification intake (/api/notify).
// The intake can trigger a Bark push, so it must not be callable by arbitrary web pages.
// Run: node --test test/notify-access.test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { createHostingServer } from '../lib/hosting.js';
import { HearthStore } from '../lib/store.js';

async function withServer(fn) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-notify-'));
  const store = new HearthStore({ dataDir });
  const pub = store.publishApp({ id: 'demo', name: 'Demo', html: '<h1>d</h1>' });
  const hosting = createHostingServer(store, null, null);
  const port = await hosting.start(0);
  const base = `http://127.0.0.1:${port}`;
  try {
    return await fn({ base, port, key: pub.notify_key, store });
  } finally {
    hosting.stop();
    store.close();
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
}

const post = (base, key, headers = {}) => fetch(`${base}/api/notify`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...headers },
  body: JSON.stringify({ title: 't' }),
});

test('a local process without an Origin header may post with the key', async () => {
  await withServer(async ({ base, key }) => {
    const res = await post(base, key);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.deduplicated, false);
  });
});

test('a sandboxed (Origin: null) widget page may post and is answered with ACAO null', async () => {
  await withServer(async ({ base, key }) => {
    const res = await post(base, key, { Origin: 'null' });
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), 'null');
    assert.equal(res.headers.get('vary'), 'Origin');
  });
});

test('its preflight is allowed only for the sandboxed origin', async () => {
  await withServer(async ({ base, key }) => {
    const ok = await fetch(`${base}/api/notify`, { method: 'OPTIONS', headers: { Origin: 'null', 'Access-Control-Request-Method': 'POST', 'Access-Control-Request-Headers': 'authorization,content-type' } });
    assert.equal(ok.status, 204);
    assert.equal(ok.headers.get('access-control-allow-origin'), 'null');
    assert.match(ok.headers.get('access-control-allow-headers'), /authorization/i);
    const bad = await fetch(`${base}/api/notify`, { method: 'OPTIONS', headers: { Origin: 'https://evil.example', 'Access-Control-Request-Method': 'POST' } });
    assert.equal(bad.status, 403);
    assert.equal(bad.headers.get('access-control-allow-origin'), null);
  });
});

test('any other web page is refused before the key is even looked at, and gets no wildcard ACAO', async () => {
  await withServer(async ({ base, key }) => {
    const res = await post(base, key, { Origin: 'https://evil.example' });
    assert.equal(res.status, 403);
    assert.equal(res.headers.get('access-control-allow-origin'), null);
    assert.equal((await res.json()).code, 'origin_forbidden');
  });
});

test('a refused cross-origin post never reaches the notification store', async () => {
  await withServer(async ({ base, key, store }) => {
    await post(base, key, { Origin: 'https://evil.example' });
    assert.equal(store.listRecentNotifications(50).items.length, 0);
  });
});

test('no ACAO header is emitted for a same-origin / no-Origin post', async () => {
  await withServer(async ({ base, key }) => {
    const res = await post(base, key);
    assert.equal(res.status, 200);
    assert.equal(res.headers.get('access-control-allow-origin'), null);
  });
});

test('a wrong key is still 401 for an allowed origin', async () => {
  await withServer(async ({ base }) => {
    const res = await post(base, 'hk_wrong', { Origin: 'null' });
    assert.equal(res.status, 401);
  });
});
