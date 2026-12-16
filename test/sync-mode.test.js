// Sync mode against a real formal Hearth binary: the first sync pushes this plugin's apps there,
// the board then reads the shared registry under the plugin's own layout and settings, and
// notifications go to the formal center under its keys.
// Skipped unless a formal Hearth binary is available (DSH_HEARTH_TEST_FORMAL, or ../../hearth/bin/hearth).

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import { RemoteHearthAdapter } from '../lib/remote.js';
import { HearthStore } from '../lib/store.js';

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

test('sync mode: push on first connect, shared registry, own layout, formal notifications', { timeout: 60000 }, async (t) => {
  if (!fs.existsSync(FORMAL)) return t.skip('no formal Hearth binary');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-sync-'));
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const child = spawn(FORMAL, ['serve', '--data-dir', path.join(dir, 'formal'), '--listen', `127.0.0.1:${port}`], {
    cwd: dir,
    stdio: 'ignore',
  });
  t.after(() => {
    child.kill();
    fs.rmSync(dir, { recursive: true, force: true });
  });
  await waitFor(`${base}/healthz`);

  const store = new HearthStore({ dataDir: path.join(dir, 'plugin'), getBaseUrl: () => 'http://127.0.0.1:17720' });
  t.after(() => store.close());
  const events = [];
  const remote = new RemoteHearthAdapter({ localStore: store, broadcast: (type, payload) => events.push([type, payload]), getLoopbackBaseUrl: () => 'http://127.0.0.1:17720' });
  t.after(() => remote.dispose());

  // What a user made in the plugin before adopting the formal Hearth.
  store.publishApp({
    id: 'local-tool',
    name: 'Local Tool',
    description: 'made in DSH',
    html: '<!doctype html><html><body><h1>tool</h1></body></html>',
    widget: { name: 'main', source: 'page', sizes: ['m'], html: '<!doctype html><html><head></head><body><div class="card">live</div></body></html>' },
  });
  const link = store.addLinkApp({ name: 'Example', url: 'https://example.com/' }).app;
  store.publishApp({ id: 'dsh-watch', name: 'Agent 值守', html: '<!doctype html><html><body>watch</body></html>' });
  store.setAppLocalOnly('dsh-watch', true);
  store.updateSiteSettings({ name: 'Plugin Board' });

  // First sync: every non-built-in app goes up; the DSH-only one stays.
  const info = await remote.connect(`127.0.0.1:${port}`);
  assert.equal(info.mode, 'remote');
  assert.deepEqual(info.sync.failed, []);
  assert.deepEqual(info.sync.pushed.sort(), ['local-tool', link.id].sort());
  assert.equal(info.sync.keys.length, 2, 'a formal notify key per pushed app, shown once');
  assert.equal(store.getApp('local-tool').origin, 'formal');
  assert.equal(store.getApp('local-tool').notify_configured, false, 'the plugin key is dropped');
  assert.ok(store.getFormalNotifyKey('local-tool')?.key, 'the formal key is kept host-side');
  assert.equal(store.getApp('dsh-watch').origin, 'local');

  // A reconnect pushes nothing more.
  const again = await remote.pushLocalApps();
  assert.deepEqual(again.pushed, []);

  // The board: the shared registry plus the built-in, each app drawn with its whole declaration.
  const apps = await remote.listApps();
  const ids = apps.map((a) => a.id);
  assert.ok(ids.includes('local-tool') && ids.includes(link.id) && ids.includes('dsh-watch') && ids.includes('system'));
  const pushed = apps.find((a) => a.id === 'local-tool');
  assert.equal(pushed.origin, 'formal');
  assert.equal(pushed.widgets.find((w) => w.name === 'main').page.hosting, 'hearth');
  assert.ok(pushed.widgets.some((w) => w.as_preview), 'a hosted page with no preview of its own is previewed as a whole page');
  assert.ok(apps.find((a) => a.id === 'dsh-watch').local_only);

  // The boot payload keeps the plugin's own layout and settings.
  const boot = await remote.buildBootPayload();
  assert.equal(boot.site.name, 'Plugin Board');
  assert.equal(boot.layout.items.filter((it) => it.kind === 'app').length, apps.length, 'the local layout places every shared app');
  assert.ok(boot.theme?.tokens, 'the plugin theme');

  // The formal board can be copied over once.
  const copied = await remote.importFormalLayout();
  assert.ok(copied.items.some((it) => it.app_id === 'local-tool'));

  // Notifications go to the formal center under the key it issued.
  const sent = await remote.sendFormalNotify('local-tool', { title: 'hello', body: 'from the plugin', level: 'info' });
  assert.ok(sent?.id, 'accepted by the formal center');
  const recent = await remote.listRecentNotifications(20);
  assert.ok(recent.items.some((n) => n.app_id === 'local-tool' && n.title === 'hello'));
  assert.ok(Number(recent.unread) >= 1);

  // An app the plugin holds no key for says so instead of failing silently.
  await assert.rejects(() => remote.sendFormalNotify('system', { title: 'x' }), (err) => err.code === 'formal_key_missing');
  const rotated = await remote.rotateNotifyKey('system');
  assert.ok(rotated.notify_key);
  assert.ok((await remote.sendFormalNotify('system', { title: 'now' }))?.id);

  // A template card of this plugin is hosted on the formal Hearth as the page it renders to.
  const withTpl = await remote.upsertWidget('local-tool', {
    name: 'stats',
    source: 'template',
    sizes: ['s'],
    template_data: { label: 'Disk', metric: '68%', status: 'ok', progress: 68 },
  });
  const tpl = withTpl.widgets.find((w) => w.name === 'stats');
  assert.equal(tpl.source, 'page');
  assert.equal(tpl.page.hosting, 'hearth');
  const page = await fetch(`${base}/w/local-tool/stats?size=s&device=desktop&mode=light`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /68%/);

  // Deleting on either side is deleting once: the formal app goes, and so does the local copy.
  assert.equal(await remote.deleteApp(link.id), true);
  assert.equal(store.getApp(link.id), null);
  assert.ok(!(await remote.listApps()).some((a) => a.id === link.id));

  // SSE events of the formal Hearth are relayed to the board.
  await remote.remoteFetch('PUT', '/api/theme', { mode: 'dark' }).catch(() => {});
  const until = Date.now() + 8000;
  while (Date.now() < until && !events.some(([type]) => type === 'theme.changed' || type === 'change.recorded')) {
    await new Promise((r) => setTimeout(r, 200));
  }
  assert.ok(events.some(([type]) => type === 'theme.changed' || type === 'change.recorded'), 'formal events relayed');
});
