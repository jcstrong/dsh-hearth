// The management routes in sync mode, driven the way DSH's webServer drives them: the board the
// plugin boots is the formal Hearth's — apps, layout, theme, name, quiet hours, Bark devices —
// and writes through these routes land there; the loopback server serves the formal Hearth's
// assets for its apps and this plugin's own pages for its built-ins, under the formal theme.

import fs from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { apply } from '../index.js';
import { hasFormal, startFormal } from './_formal.js';

const LAYOUT = '/api/layouts/desktop-horizontal';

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

test('management routes in sync mode: the formal Hearth\'s board through the plugin\'s routes, split loopback', { timeout: 60000 }, async (t) => {
  if (!hasFormal()) return t.skip('no formal Hearth binary');
  const formal = await startFormal(t);

  const plugin = loadPlugin({ dataDir: path.join(formal.dir, 'plugin'), port: 0 });
  t.after(() => plugin.dispose());
  const P = '/_hearth/api';

  // Before connecting: everything is local, and the built-in is marked as this Host's own.
  const local = await plugin.call('GET', `${P}/boot`);
  assert.equal(local.json.remote.mode, 'local');
  assert.equal(local.json.remote.layout_mode, null);
  assert.ok(local.json.apps.some((a) => a.id === 'dsh-watch' && a.local_only));
  assert.equal((await plugin.call('PUT', `${P}/settings`, { name: 'Mine' })).json.name, 'Mine');
  const created = await plugin.call('POST', `${P}/apps`, {
    id: 'local-tool', name: 'Local Tool', size: 's',
    html: '<!doctype html><html><body><h1>tool</h1></body></html>',
    widget: { name: 'main', source: 'page', sizes: ['s'], html: '<!doctype html><html><head></head><body>card</body></html>' },
  });
  assert.equal(created.status, 200);

  // Connecting syncs: the app made here goes to the end of the formal board, the question about
  // the layout is open, and everything the board boots with is the formal Hearth's.
  const connected = await plugin.call('PUT', `${P}/connection`, { url: formal.base });
  assert.equal(connected.status, 200, connected.json.message);
  assert.deepEqual(connected.json.sync.pushed, ['local-tool']);
  assert.deepEqual(connected.json.sync.failed, []);
  assert.equal(connected.json.sync.keys.length, 1);
  assert.equal(connected.json.layout_mode, null, 'the layout question is open');

  const boot = await plugin.call('GET', `${P}/boot`);
  const ids = boot.json.apps.map((a) => a.id);
  assert.ok(ids.includes('local-tool') && ids.includes('system') && ids.includes('containers') && ids.includes('dsh-watch'));
  assert.equal(boot.json.apps.find((a) => a.id === 'local-tool').origin, 'formal');
  assert.ok(boot.json.apps.find((a) => a.id === 'dsh-watch').local_only);
  assert.equal(boot.json.remote.mode, 'remote');
  assert.equal(boot.json.remote.stale, false);
  assert.equal(boot.json.site.name, (await formal.api('GET', '/api/system/info')).json.display_name, "the formal host's name, not the plugin's 'Mine'");
  const board = (await formal.api('GET', LAYOUT)).json;
  assert.equal(board.items[board.items.length - 1].app_id, 'local-tool', 'at the end of the formal board');
  assert.equal(board.items[board.items.length - 1].size, 's', 'with the card size it was given here');
  assert.equal(boot.json.layout.version, board.version, 'the formal layout, by its version');
  assert.equal(boot.json.layout.items[boot.json.layout.items.length - 1].app_id, 'dsh-watch', 'with the built-in laid over its end');
  assert.equal((await plugin.call('GET', `${P}/connection`)).json.layout_mode, null);

  // Theme, name, quiet hours and Bark devices are the formal Hearth's, read and written.
  assert.equal((await plugin.call('PUT', `${P}/theme`, { mode: 'dark', radius: 16 })).json.params.radius, 16);
  assert.equal((await formal.api('GET', '/api/theme')).json.params.mode, 'dark');
  assert.equal((await plugin.call('GET', `${P}/theme`)).json.params.mode, 'dark');
  assert.equal((await plugin.call('PUT', `${P}/settings`, { name: 'Studio' })).json.name, 'Studio');
  assert.equal((await plugin.call('GET', `${P}/settings`)).json.name, 'Studio');
  assert.equal((await formal.api('GET', '/api/settings')).json.display_name, 'Studio');
  assert.deepEqual(
    (await plugin.call('PUT', `${P}/notify/dnd`, { enabled: false, windows: [{ start: '02:00', end: '06:00' }] })).json.windows,
    [{ start: '02:00', end: '06:00' }],
  );
  assert.equal((await formal.api('GET', '/api/notify/dnd')).json.enabled, false);
  assert.deepEqual((await plugin.call('GET', `${P}/notify/devices`)).json, []);
  assert.equal((await plugin.call('POST', `${P}/notify/devices`, { name: 'phone', key: 'phonekey123', server: 'http://127.0.0.1:9' })).json.name, 'phone');
  assert.equal((await plugin.call('GET', `${P}/notify/devices`)).json.length, 1);
  assert.equal((await plugin.call('DELETE', `${P}/notify/devices/phone`)).json.deleted, true);
  assert.deepEqual((await formal.api('GET', '/api/notify/devices')).json, []);

  // The layout is the formal board: saved there under its version, the built-in kept here.
  const before = (await plugin.call('GET', `${P}/layout`)).json;
  const toolItem = before.items.find((it) => it.app_id === 'local-tool');
  const saved = await plugin.call('PUT', `${P}/layout`, {
    base_version: before.version,
    items: [{ ...toolItem, size: 'xl' }, ...before.items.filter((it) => it !== toolItem)],
    hidden: [],
  });
  assert.equal(saved.status, 200, JSON.stringify(saved.json).slice(0, 300));
  assert.equal(saved.json.items.find((it) => it.app_id === 'local-tool').size, 'xl');
  assert.equal(saved.json.items[0].app_id, 'local-tool');
  assert.equal(saved.json.items[saved.json.items.length - 1].app_id, 'dsh-watch', 'the built-in stays at the end here');
  const formalBoard = (await formal.api('GET', LAYOUT)).json;
  assert.equal(formalBoard.items[0].app_id, 'local-tool');
  assert.equal(formalBoard.items[0].size, 'xl');
  assert.ok(!formalBoard.items.some((it) => it.app_id === 'dsh-watch'), 'and never reaches the formal board');
  const conflict = await plugin.call('PUT', `${P}/layout`, { base_version: 0, items: saved.json.items, hidden: [] });
  assert.equal(conflict.status, 409);
  assert.equal(conflict.json.code, 'layout_conflict', 'named for the board, which reloads on it');

  // Copying the formal board over is for an independent layout only.
  const following = await plugin.call('POST', `${P}/connection/import-layout`);
  assert.equal(following.status, 400);
  assert.equal(following.json.code, 'layout_follows_formal');
  assert.equal((await plugin.call('PUT', `${P}/connection/layout-mode`, { layout_mode: 'independent' })).json.layout_mode, 'independent');
  assert.equal((await plugin.call('POST', `${P}/connection/import-layout`)).status, 200);
  assert.equal((await plugin.call('PUT', `${P}/connection/layout-mode`, { layout_mode: 'sideways' })).status, 400);
  assert.equal((await plugin.call('PUT', `${P}/connection/layout-mode`, { layout_mode: 'follow' })).json.layout_mode, 'follow');

  // App details come from the formal archive, and say whether a formal key is held.
  const sys = await plugin.call('GET', `${P}/apps/system`);
  assert.equal(sys.json.origin, 'formal');
  assert.equal(sys.json.formal_key_held, false);
  const key = await plugin.call('POST', `${P}/apps/system/notify-key`);
  assert.ok(key.json.notify_key);
  assert.equal((await plugin.call('GET', `${P}/apps/system`)).json.formal_key_held, true);

  // Notifications are the formal center's, with the built-in's own alongside.
  const recent = await plugin.call('GET', `${P}/notifications/recent?limit=20`);
  assert.equal(recent.status, 200);
  assert.ok(Array.isArray(recent.json.items));

  // The loopback server: the formal Hearth's pages for its apps, this plugin's for its built-in —
  // the latter drawn with the formal theme set above.
  const loop = boot.json.local_base_url;
  assert.ok(loop, 'loopback listening');
  const proxied = await fetch(`${loop}/w/system/overview?size=s&device=desktop&mode=light`);
  assert.equal(proxied.status, 200);
  assert.match(await proxied.text(), /data-builtin="system"/);
  const own = await fetch(`${loop}/w/dsh-watch/main?size=m&device=desktop&mode=light`);
  assert.equal(own.status, 200);
  const ownHtml = await own.text();
  assert.match(ownHtml, /Agent 值守/);
  assert.match(ownHtml, /kit\.local\.css/, "the built-in keeps this plugin's sheet");
  const formalKit = await (await fetch(`${loop}/w/_kit/kit.css?mode=light`)).text();
  const localKit = await (await fetch(`${loop}/w/_kit/kit.local.css?mode=light`)).text();
  assert.match(formalKit, /--accent-soft/, 'the formal sheet for formal pages');
  assert.match(localKit, /--t1/, "this plugin's sheet for its own pages");
  assert.match(localKit, /--r:16px/, "the built-in's sheet follows the formal theme, not the plugin's");
  const ownPage = await fetch(`${loop}/apps/dsh-watch/`);
  assert.equal(ownPage.status, 200);

  // Disconnecting returns to the local registry and the plugin's own settings, as they were.
  const off = await plugin.call('DELETE', `${P}/connection`);
  assert.equal(off.json.mode, 'local');
  const after = await plugin.call('GET', `${P}/boot`);
  assert.deepEqual(after.json.apps.map((a) => a.id).sort(), ['dsh-watch', 'local-tool']);
  assert.equal(after.json.site.name, 'Mine');
  assert.equal(fs.existsSync(path.join(formal.dir, 'formal')), true, 'the formal Hearth keeps its own data');
});
