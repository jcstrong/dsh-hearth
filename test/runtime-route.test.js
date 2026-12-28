// The board's runtime surface on DSH's own web server: the `/_hearth/r` route that forwards to the
// loopback server, and the relay route the signed-in page uses for a sandboxed widget frame.
// Driven the way DSH's webServer drives them (the registered handlers, called directly); DSH's own
// admission is not repeated here, only what the plugin asks of it (auth: 'required') and does itself.
// Run: node --test test/runtime-route.test.js

import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apply } from '../index.js';
import { isRuntimePath } from '../lib/runtime.js';

const WIDGET = `<!doctype html>
<html><head><base href="/w/rt-demo/main/"><link rel="stylesheet" href="/w/_kit/kit.css?mode=light&amp;v=1"><script src="/w/_kit/kit.js?v=1"></script>
<style>.x{background:url(/w/rt-demo/main/dot.png)}</style></head>
<body><img src="/api/apps/rt-demo/icon" alt=""><a href="/w/rt-demo/other">o</a><img src="https://ext.example/i.png">
<script>fetch('/api/apps/rt-demo/integrations/up/proxy/echo').then(r => r.json());</script></body></html>`;

/** The plugin applied with just the Host services these routes touch; every registered route is kept by path. */
function loadPlugin(config) {
  const routes = new Map();
  const disposers = [];
  const ctx = {
    logger: { warn() {}, info() {}, error() {} },
    effect(fn) {
      const dispose = fn();
      const d = typeof dispose === 'function' ? dispose : () => {};
      disposers.push(d);
      return d;
    },
    inject() {},
    webServer: {
      register(opts) {
        routes.set(opts.path, opts);
        return () => {};
      },
    },
  };
  apply(ctx, config);
  return {
    routes,
    async call(routePath, method, url, { headers = {}, body } = {}) {
      const req = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))]);
      req.method = method;
      req.url = url;
      req.headers = { ...(body === undefined ? {} : { 'content-type': 'application/json' }), ...headers };
      const chunks = [];
      const res = {
        status: 0,
        headers: {},
        writeHead(status, h) { this.status = status; this.headers = h || {}; },
        end(chunk) { if (chunk) chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk))); },
      };
      await routes.get(routePath).handler(req, res);
      return { status: res.status, headers: res.headers, body: Buffer.concat(chunks), text: Buffer.concat(chunks).toString('utf8') };
    },
    dispose() {
      for (const d of disposers.reverse()) d();
    },
  };
}

async function withPlugin(t, fn) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-runtime-'));
  const plugin = loadPlugin({ dataDir, port: 0 });
  t.after(() => {
    plugin.dispose();
    fs.rmSync(dataDir, { recursive: true, force: true });
  });
  // The loopback listens on an OS-assigned port once the plugin is applied; boot names it.
  let base = '';
  for (let i = 0; i < 100 && !base; i++) {
    const boot = await plugin.call('/_hearth', 'GET', '/_hearth/api/boot');
    base = JSON.parse(boot.text).local_base_url;
    if (!base) await new Promise((r) => setTimeout(r, 20));
  }
  assert.ok(base, 'loopback listening');
  return fn({ plugin, base, dataDir });
}

test('isRuntimePath: the loopback surface, and nothing else', () => {
  for (const p of ['/w/a/b', '/w/_kit/kit.css', '/w/a/b/c/d.png', '/apps/x/index.html', '/api/apps/x/icon', '/api/apps/x/integrations/y/proxy', '/api/apps/x/integrations/y/proxy/deep/path']) {
    assert.equal(isRuntimePath(p), true, p);
  }
  for (const p of ['/api/notify', '/api/boot', '/api/apps/x/widgets/y', '/api/apps/x/integrations/y', '/_hearth/api/boot', '/w/../apps', '/w//x', '/w/a\\b', '', undefined, '/w/../../etc/passwd']) {
    assert.equal(isRuntimePath(p), false, String(p));
  }
});

test('the runtime route is a required-auth prefix on DSH\'s webServer, read-only, under the loopback\'s path rules', async (t) => {
  await withPlugin(t, async ({ plugin, base }) => {
    const route = plugin.routes.get('/_hearth/r');
    assert.ok(route, 'registered');
    assert.equal(route.kind, 'prefix');
    assert.equal(route.auth, 'required', 'admitted by DSH\'s own credential policy, like the management routes');
    assert.ok(plugin.routes.get('/_hearth'), 'the management route stays registered beside it');
    assert.equal(JSON.parse((await plugin.call('/_hearth', 'GET', '/_hearth/api/boot')).text).runtime_base, '/_hearth/r');
    assert.match(base, /^http:\/\/127\.0\.0\.1:\d+$/);

    const on = (method, url, headers) => plugin.call('/_hearth/r', method, url, { headers });
    assert.equal((await on('GET', '/_hearth/r/api/notify')).status, 404, 'the notification intake keeps its loopback address');
    assert.equal((await on('GET', '/_hearth/r/api/boot')).status, 404);
    assert.equal((await on('GET', '/_hearth/r/w/a/../../etc/passwd')).status, 404);
    assert.equal((await on('POST', '/_hearth/r/w/rt-demo/main', { body: {} })).status, 405);
    assert.deepEqual((await on('POST', '/_hearth/r/w/rt-demo/main', { body: {} })).headers.Allow, 'GET, HEAD');
    // What the loopback refuses, the route passes through as the loopback's own answer.
    assert.equal((await on('GET', '/_hearth/r/w/nobody/nowhere')).status, 404);
  });
});

test('a widget page served same-origin is made self-contained', async (t) => {
  await withPlugin(t, async ({ plugin, base }) => {
    await plugin.call('/_hearth', 'POST', '/_hearth/api/apps', { body: { id: 'rt-demo', name: 'RT Demo', html: '<h1>d</h1>' } });
    await plugin.call('/_hearth', 'PUT', '/_hearth/api/apps/rt-demo/widgets/main', { body: { source: 'page', sizes: ['m'], html: WIDGET } });

    const page = await plugin.call('/_hearth/r', 'GET', '/_hearth/r/w/rt-demo/main?size=m&device=desktop&mode=light&v=1');
    assert.equal(page.status, 200);
    assert.match(page.headers['content-type'], /text\/html/);
    const html = page.text;
    // The relay script goes in first, inside <head>, before anything the page runs.
    assert.match(html, /^<!doctype html>\s*<html><head>\s*<script>\/\* DSH Hearth: a sandboxed page's reads[\s\S]*?\}\)\(\);<\/script>/);
    assert.ok(html.includes(`var RT = "/_hearth/r", LOOP = "${base}"`), 'the shim knows the runtime prefix and the loopback address a page may still name');
    // The page's own addresses stay under the runtime prefix.
    assert.ok(html.includes('<base href="/_hearth/r/w/rt-demo/main/">'));
    assert.ok(html.includes('<a href="/_hearth/r/w/rt-demo/other">'));
    // The kit sheet is inlined (served by the loopback under the plugin's theme); a kit script the
    // loopback does not have keeps its own address, under the prefix.
    assert.ok(html.includes('<style data-hearth-inline="/w/_kit/kit.css?mode=light&amp;v=1">'), 'kit stylesheet inlined');
    assert.ok(html.includes('--t1'), 'the inlined sheet is the kit');
    assert.ok(!/<link\b[^>]*kit\.css/.test(html), 'no stylesheet request left for the browser to make');
    assert.ok(html.includes('<script src="/_hearth/r/w/_kit/kit.js?v=1"></script>'));
    // A picture of the page's own is carried into the sheet; one the loopback does not have keeps its address.
    assert.ok(/url\("data:image\/png;base64,|url\("\/_hearth\/r\/w\/rt-demo\/main\/dot\.png"\)/.test(html), 'a style picture either carried or kept under the prefix');
    // A static image of the proxy or an icon is read through the relay, not requested cross-site.
    assert.ok(html.includes('<img data-hearth-src="/_hearth/r/api/apps/rt-demo/icon" alt="">'));
    assert.ok(html.includes('<img src="https://ext.example/i.png">'), 'an outside address is left alone');
    // The widget's own reads of its proxy are its business: the relay script carries them.
    assert.ok(html.includes("fetch('/api/apps/rt-demo/integrations/up/proxy/echo')"));
    assert.ok(html.includes("'hearth-runtime:fetch'") && html.includes("Object.defineProperty(HTMLImageElement.prototype, 'src'"));
    // The page still serves from the loopback untouched, for a browser on this machine.
    const raw = await (await fetch(`${base}/w/rt-demo/main?size=m`)).text();
    assert.ok(raw.includes('<base href="/w/rt-demo/main/">') && raw.includes('<img src="/api/apps/rt-demo/icon" alt="">'));
    assert.match(raw, /<link rel="stylesheet" href="\/w\/_kit\/kit\.css\?mode=light&(?:amp;)?v=\d+">/);
    assert.ok(!raw.includes('hearth-runtime:fetch'));
  });
});

test('the relay route reads the runtime surface for a widget frame: its proxy with the secret injected, nothing else', async (t) => {
  const upstream = http.createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
    res.end(JSON.stringify({ path: req.url, auth: req.headers.authorization || '', accept: req.headers.accept || '' }));
  });
  await new Promise((r) => upstream.listen(0, '127.0.0.1', r));
  t.after(() => upstream.close());
  const upBase = `http://127.0.0.1:${upstream.address().port}`;

  await withPlugin(t, async ({ plugin, base }) => {
    await plugin.call('/_hearth', 'POST', '/_hearth/api/apps', { body: { id: 'rt-demo', name: 'RT Demo', html: '<h1>d</h1>' } });
    await plugin.call('/_hearth', 'POST', '/_hearth/api/apps/rt-demo/integrations', { body: { name: 'up', base_url: `${upBase}/`, secret: 'test-secret' } });

    const read = (p, headers, method = 'GET') => plugin.call('/_hearth', method, `/_hearth/api/runtime?p=${encodeURIComponent(p)}`, { headers });
    const ok = await read('/api/apps/rt-demo/integrations/up/proxy/echo?x=1', { accept: 'application/json' });
    assert.equal(ok.status, 200);
    assert.equal(ok.headers['Cache-Control'], 'no-store');
    // The loopback proxy speaks to the upstream with its own Accept; the secret is its business.
    assert.deepEqual(JSON.parse(ok.text), { path: '/echo?x=1', auth: 'Bearer test-secret', accept: 'application/json, text/plain, */*' });

    const head = await read('/api/apps/rt-demo/integrations/up/proxy/echo', {}, 'HEAD');
    assert.equal(head.status, 200);
    assert.equal(head.body.length, 0, 'HEAD carries no body');

    for (const p of ['/api/notify', '/api/boot', 'https://evil.example/', '//evil.example/x', '/api/apps/rt-demo/integrations/up', '/w/../api/notify']) {
      const bad = await read(p, {});
      assert.equal(bad.status, 400, p);
      assert.equal(JSON.parse(bad.text).code, 'bad_path');
    }
    // The relay is for reads: a write through the route is not a route at all.
    assert.equal((await plugin.call('/_hearth', 'POST', '/_hearth/api/runtime?p=%2Fw%2Fx', { body: {} })).status, 404);
    // And the same proxy still answers on the loopback itself, as before.
    const direct = await fetch(`${base}/api/apps/rt-demo/integrations/up/proxy/echo`);
    assert.equal((await direct.json()).auth, 'Bearer test-secret');
  });
});

test('hosted pages and icons pass through the runtime route as the loopback answers them', async (t) => {
  await withPlugin(t, async ({ plugin }) => {
    await plugin.call('/_hearth', 'POST', '/_hearth/api/apps', { body: { id: 'rt-demo', name: 'RT Demo', html: '<h1>d</h1>' } });
    const page = await plugin.call('/_hearth/r', 'GET', '/_hearth/r/apps/rt-demo/');
    assert.equal(page.status, 200);
    assert.equal(page.text, '<h1>d</h1>', 'a hosted page is not a widget page: nothing is rewritten');
    const kit = await plugin.call('/_hearth/r', 'GET', '/_hearth/r/w/_kit/kit.css?mode=dark');
    assert.equal(kit.status, 200);
    assert.match(kit.headers['content-type'], /text\/css/);
    assert.ok(!kit.headers['Access-Control-Allow-Origin'], 'no CORS grant: the DSH page is same-origin with the route');
    const head = await plugin.call('/_hearth/r', 'HEAD', '/_hearth/r/w/_kit/kit.css?mode=dark');
    assert.equal(head.status, 200);
    assert.equal(head.body.length, 0);
  });
});
