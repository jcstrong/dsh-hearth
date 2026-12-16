// The management routes in sync mode, driven the way DSH's webServer drives them: apps come from
// the shared registry, while layout and settings stay this plugin's; the loopback server serves
// the formal Hearth's assets for its apps and this plugin's own pages for its built-ins.

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { apply } from '../index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const FORMAL = process.env.DSH_HEARTH_TEST_FORMAL || path.resolve(here, '../../../hearth/bin/hearth');

const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.listen(0, '127.0.0.1', () => {
    const { port } = srv.address();
    srv.close(() => resolve(port));
  });
  srv.on('error', reject);
});

const waitFor = async (url, ms = 15000) => {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`formal Hearth did not come up at ${url}`);
};

/** The plugin applied with just the Host services these routes touch. */
function loadPlugin(config) {
  let handler = null;
  const disposers = [];
  const ctx = {
    logger: { warn() {}, info() {}, error() {} },
    effect(fn) {
      const dispose = fn();
      const d = typeof dispose === 'function' ? dispose : () => {};
      disposers.push(d);
      return d;
    },
    // connection / tools / skills are DSH services a bare harness does not have.
    inject() {},
    webServer: {
      register(opts) {
        handler = opts.handler;
        return () => {};
      },
    },
  };
  apply(ctx, config);
  assert.ok(handler, 'routes registered');
  const call = async (method, url, body) => {
    const req = Readable.from(body === undefined ? [] : [Buffer.from(JSON.stringify(body))]);
    req.method = method;
    req.url = url;
    req.headers = body === undefined ? {} : { 'content-type': 'application/json' };
    const res = {
      status: 0,
      headers: {},
      body: '',
      writeHead(status, headers) { this.status = status; this.headers = headers; },
      end(chunk) { this.body = chunk ? String(chunk) : ''; },
    };
    await handler(req, res);
    let json;
    try { json = JSON.parse(res.body); } catch { json = res.body; }
    return { status: res.status, json };
  };
  return {
    call,
    dispose() {
      for (const d of disposers.reverse()) d();
    },
  };
}

test('management routes in sync mode: shared apps, own layout and settings, split loopback', { timeout: 60000 }, async (t) => {
  if (!fs.existsSync(FORMAL)) return t.skip('no formal Hearth binary');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-routes-'));
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(FORMAL, ['serve', '--data-dir', path.join(dir, 'formal'), '--listen', `127.0.0.1:${port}`], { cwd: dir, stdio: 'ignore' });
  t.after(() => {
    child.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  await waitFor(`${base}/healthz`);

  const plugin = loadPlugin({ dataDir: path.join(dir, 'plugin'), port: 0 });
  t.after(() => plugin.dispose());
  const P = '/_hearth/api';

  // Before connecting: everything is local, and the built-in is marked as this Host's own.
  const local = await plugin.call('GET', `${P}/boot`);
  assert.equal(local.json.remote.mode, 'local');
  assert.ok(local.json.apps.some((a) => a.id === 'dsh-watch' && a.local_only));
  const created = await plugin.call('POST', `${P}/apps`, {
    id: 'local-tool', name: 'Local Tool', html: '<!doctype html><html><body><h1>tool</h1></body></html>',
    widget: { name: 'main', source: 'page', sizes: ['m'], html: '<!doctype html><html><head></head><body>card</body></html>' },
  });
  assert.equal(created.status, 200);

  // Connecting merges: the app made here goes up, the formal apps come down, the built-in stays.
  const connected = await plugin.call('PUT', `${P}/connection`, { url: `127.0.0.1:${port}` });
  assert.equal(connected.status, 200, connected.json.message);
  assert.deepEqual(connected.json.sync.pushed, ['local-tool']);
  assert.equal(connected.json.sync.keys.length, 1);

  const boot = await plugin.call('GET', `${P}/boot`);
  const ids = boot.json.apps.map((a) => a.id);
  assert.ok(ids.includes('local-tool') && ids.includes('system') && ids.includes('containers') && ids.includes('dsh-watch'));
  assert.equal(boot.json.apps.find((a) => a.id === 'local-tool').origin, 'formal');
  assert.ok(boot.json.apps.find((a) => a.id === 'dsh-watch').local_only);
  assert.equal(boot.json.remote.mode, 'remote');
  assert.equal(boot.json.site.name, 'Hearth', "the plugin's own site name, not the formal host's");

  // Settings and layout are the plugin's own while connected.
  assert.equal((await plugin.call('PUT', `${P}/settings`, { name: 'Mine' })).json.name, 'Mine');
  assert.equal((await plugin.call('GET', `${P}/settings`)).json.name, 'Mine');
  assert.ok((await plugin.call('GET', `${P}/theme`)).json.tokens);
  const before = (await plugin.call('GET', `${P}/layout`)).json;
  assert.equal(before.items.filter((it) => it.kind === 'app').length, ids.length, 'every shared app is placed locally');
  const toolItem = before.items.find((it) => it.app_id === 'local-tool');
  const saved = await plugin.call('PUT', `${P}/layout`, { items: [{ ...toolItem, size: 'xl' }, ...before.items.filter((it) => it !== toolItem)], hidden: [] });
  assert.equal(saved.json.items.find((it) => it.app_id === 'local-tool').size, 'xl');
  const copied = await plugin.call('POST', `${P}/connection/import-layout`);
  assert.equal(copied.status, 200, JSON.stringify(copied.json).slice(0, 300));

  // App details come from the formal archive, and say whether a formal key is held.
  const sys = await plugin.call('GET', `${P}/apps/system`);
  assert.equal(sys.json.origin, 'formal');
  assert.equal(sys.json.formal_key_held, false);
  const key = await plugin.call('POST', `${P}/apps/system/notify-key`);
  assert.ok(key.json.notify_key);
  assert.equal((await plugin.call('GET', `${P}/apps/system`)).json.formal_key_held, true);
  assert.equal(copied.status, 200, JSON.stringify(copied.json).slice(0, 200));

  // Notifications are the formal center's, with the built-in's own alongside.
  const recent = await plugin.call('GET', `${P}/notifications/recent?limit=20`);
  assert.equal(recent.status, 200);
  assert.ok(Array.isArray(recent.json.items));

  // The loopback server: the formal Hearth's pages for its apps, this plugin's for its built-in.
  const loop = boot.json.local_base_url;
  assert.ok(loop, 'loopback listening');
  const proxied = await fetch(`${loop}/w/system/overview?size=s&device=desktop&mode=light`);
  assert.equal(proxied.status, 200);
  assert.match(await proxied.text(), /data-builtin="system"/);
  const own = await fetch(`${loop}/w/dsh-watch/main?size=m&device=desktop&mode=light`);
  assert.equal(own.status, 200);
  const ownHtml = await own.text();
  assert.match(ownHtml, /Agent 值守/);
  assert.match(ownHtml, /kit\.local\.css/, "the built-in keeps this plugin's theme sheet");
  const formalKit = await (await fetch(`${loop}/w/_kit/kit.css?mode=light`)).text();
  const localKit = await (await fetch(`${loop}/w/_kit/kit.local.css?mode=light`)).text();
  assert.match(formalKit, /--accent-soft/, 'the formal sheet for formal pages');
  assert.match(localKit, /--t1/, "this plugin's sheet for its own pages");
  const ownPage = await fetch(`${loop}/apps/dsh-watch/`);
  assert.equal(ownPage.status, 200);

  // Disconnecting returns to the local registry; what was pushed stays here.
  const off = await plugin.call('DELETE', `${P}/connection`);
  assert.equal(off.json.mode, 'local');
  const after = await plugin.call('GET', `${P}/boot`);
  assert.deepEqual(after.json.apps.map((a) => a.id).sort(), ['dsh-watch', 'local-tool']);
});
