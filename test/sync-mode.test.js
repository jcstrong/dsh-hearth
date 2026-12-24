// Sync mode against a real formal Hearth binary: the first sync carries this plugin's apps to
// the end of the formal board with their cards, previews and data sources; from then on the
// formal Hearth holds the one set (layout, theme, name, quiet hours, Bark devices), changed from
// either side, and notifications go to the formal center under its keys.
// Skipped unless a formal Hearth binary is available (DSH_HEARTH_TEST_FORMAL, or ../../hearth/bin/hearth).

import path from 'node:path';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RemoteHearthAdapter } from '../lib/remote.js';
import { HearthStore } from '../lib/store.js';
import { hasFormal, startFormal } from './_formal.js';

const LOOPBACK = 'http://127.0.0.1:17720';
const LAYOUT = '/api/layouts/desktop-horizontal';

/** The plugin with a formal Hearth to connect to, and a few apps made here beforehand. */
async function setup(t, { seed = true } = {}) {
  const formal = await startFormal(t);
  const store = new HearthStore({ dataDir: path.join(formal.dir, 'plugin'), getBaseUrl: () => LOOPBACK });
  t.after(() => store.close());
  const events = [];
  const remote = new RemoteHearthAdapter({
    localStore: store,
    broadcast: (type, payload) => events.push([type, payload]),
    getLoopbackBaseUrl: () => LOOPBACK,
  });
  t.after(() => remote.dispose());
  if (seed) {
    // What a user made in the plugin before adopting the formal Hearth: a hosted page with a
    // widget, a card size and a data source, and a link.
    store.publishApp({
      id: 'local-tool',
      name: 'Local Tool',
      description: 'made in DSH',
      size: 'l',
      html: '<!doctype html><html><body><h1>tool</h1></body></html>',
      widget: { name: 'main', source: 'page', sizes: ['l'], html: '<!doctype html><html><head></head><body><div class="card">live</div></body></html>' },
      integrations: [{ name: 'github-api', base_url: 'https://api.github.com', note: 'issues', secret: 'ghp_secret_token_123' }],
    });
    store.addLinkApp({ name: 'Example', url: 'https://example.com/' });
    store.publishApp({ id: 'dsh-watch', name: 'Agent 值守', html: '<!doctype html><html><body>watch</body></html>' });
    store.setAppLocalOnly('dsh-watch', true);
  }
  return { formal, store, remote, events };
}

test('first sync: this plugin\'s apps go to the end of the formal board with their card size, cards, preview and data sources', { timeout: 60000 }, async (t) => {
  if (!hasFormal()) return t.skip('no formal Hearth binary');
  const { formal, store, remote } = await setup(t);

  const info = await remote.connect(formal.base);
  assert.equal(info.mode, 'remote');
  assert.deepEqual(info.sync.failed, []);
  assert.deepEqual(info.sync.pushed, ['local-tool', 'example']);
  assert.equal(info.sync.keys.length, 2, 'a formal notify key per pushed app, shown once');
  assert.equal(info.layout_mode, null, 'the layout question is open after the first sync');
  assert.ok(remote.followsFormalLayout(), 'and until it is answered the board follows the formal one');

  // The formal board: the apps made here take its end, in this plugin's order, with the card
  // size they have here — and the placement is saved there, not just derived.
  const board = (await formal.api('GET', LAYOUT)).json;
  assert.deepEqual(board.items.slice(-2).map((it) => it.app_id), ['local-tool', 'example']);
  assert.equal(board.items.find((it) => it.app_id === 'local-tool').size, 'l');
  assert.equal(board.items.find((it) => it.app_id === 'example').size, 'icon');
  assert.ok(board.version >= 1);

  // The formal archive: the widget as a Hearth-hosted page, a preview of the whole page, and the
  // data source with the secret it reads through — which stays write-only.
  const ctx = (await formal.api('GET', '/api/apps/local-tool/context')).json;
  const names = ctx.app.widgets.map((w) => w.name);
  assert.ok(names.includes('main') && names.includes('preview'), `widgets: ${names}`);
  assert.equal(ctx.app.widgets.find((w) => w.name === 'main').page.hosting, 'hearth');
  assert.ok(ctx.app.widgets.some((w) => Array.isArray(w.sizes) && w.sizes.length === 0), 'a hosted page with no preview of its own is previewed as a whole page');
  const source = ctx.integrations.find((x) => x.name === 'github-api');
  assert.equal(source?.url, 'https://api.github.com');
  assert.ok(source?.key_hint, 'the data source travels with its secret');
  assert.ok(!JSON.stringify(ctx).includes('ghp_secret_token_123'), 'which is never handed back');
  const page = await fetch(`${formal.base}/w/local-tool/main?size=l&device=desktop&mode=light`);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /live/);

  // Over here the pushed apps are the formal registry's now; the DSH-only built-in stays.
  const apps = await remote.listApps();
  assert.equal(apps.find((a) => a.id === 'local-tool').origin, 'formal');
  assert.equal(store.getApp('dsh-watch').origin, 'local');
  assert.ok(apps.find((a) => a.id === 'dsh-watch').local_only);
  assert.equal(store.getApp('local-tool').notify_configured, false, 'the plugin key is dropped');
  assert.ok(store.getFormalNotifyKey('local-tool')?.key, 'the formal key is kept host-side');

  // A reconnect pushes nothing more.
  assert.deepEqual((await remote.pushLocalApps()).pushed, []);

  // Notifications go to the formal center under the key it issued.
  const sent = await remote.sendFormalNotify('local-tool', { title: 'hello', body: 'from the plugin', level: 'info' });
  assert.ok(sent?.id, 'accepted by the formal center');
  const recent = await remote.listRecentNotifications(20);
  assert.ok(recent.items.some((n) => n.app_id === 'local-tool' && n.title === 'hello'));
  assert.ok(Number(recent.unread) >= 1);

  // An app the plugin holds no key for says so instead of failing silently.
  await assert.rejects(() => remote.sendFormalNotify('system', { title: 'x' }), (err) => err.code === 'formal_key_missing');
  assert.ok((await remote.rotateNotifyKey('system')).notify_key);
  assert.ok((await remote.sendFormalNotify('system', { title: 'now' }))?.id);

  // Deleting on either side is deleting once: the formal app goes, and so does the local copy.
  assert.equal(await remote.deleteApp('example'), true);
  assert.equal(store.getApp('example'), null);
  assert.ok(!(await remote.listApps()).some((a) => a.id === 'example'));
});

test('the board is the formal Hearth\'s: theme, name, quiet hours and Bark devices are its one set, changed from either side', { timeout: 60000 }, async (t) => {
  if (!hasFormal()) return t.skip('no formal Hearth binary');
  const { formal, store, remote, events } = await setup(t);
  // The plugin's own theme, name and Bark device, set before connecting.
  store.updateTheme({ mode: 'night', radius: 8 });
  store.updateSiteSettings({ name: 'Plugin Board' });
  store.addBarkDevice({ name: 'local-phone', key: 'localphonekey' });
  await remote.connect(formal.base);

  const host = (await formal.api('GET', '/api/system/info')).json;
  const boot = await remote.buildBootPayload();
  assert.equal(boot.site.name, host.display_name, "the formal home screen name, not the plugin's");
  assert.equal(boot.theme.params.mode, 'system');
  assert.equal(boot.theme.params.radius, 12);
  assert.ok(boot.theme.tokens?.night && boot.theme.palettes?.length, 'the whole formal theme');
  assert.equal(boot.dnd.enabled, true, "quiet hours are the formal Hearth's");
  assert.deepEqual(boot.bark_devices, [], "not the Bark device the plugin had");
  assert.equal(boot.remote.mode, 'remote');
  assert.equal(boot.remote.stale, false);

  // A write here lands there.
  const theme = await remote.updateTheme({ mode: 'dark', radius: 20 });
  assert.equal(theme.params.radius, 20);
  assert.equal(theme.version, 1);
  assert.equal((await formal.api('GET', '/api/theme')).json.params.mode, 'dark');
  await remote.updateSiteSettings({ name: 'Studio' });
  assert.equal((await formal.api('GET', '/api/settings')).json.display_name, 'Studio');
  assert.equal((await remote.getSiteSettings()).name, 'Studio');
  const dnd = await remote.setDnd({ enabled: true, windows: [{ start: '01:00', end: '07:00' }] });
  assert.equal(dnd.windows[0].start, '01:00');
  assert.equal((await formal.api('GET', '/api/notify/dnd')).json.windows[0].start, '01:00');
  await remote.addBarkDevice({ name: 'phone', key: 'phonekey123', server: 'http://127.0.0.1:9' });
  assert.deepEqual((await remote.listBarkDevices()).map((d) => d.name), ['phone']);
  assert.deepEqual((await formal.api('GET', '/api/notify/devices')).json.map((d) => d.name), ['phone']);
  // The formal center words a device test its own way; the board reads {device, ok, error}.
  const test = await remote.testBark('phone');
  assert.equal(test.length, 1);
  assert.equal(test[0].device, 'phone');
  assert.equal(test[0].ok, false, 'nothing listens at that address');
  assert.ok(test[0].error);
  await remote.removeBarkDevice('phone');
  assert.deepEqual((await formal.api('GET', '/api/notify/devices')).json, []);

  // A change there is the next read here.
  await formal.api('PUT', '/api/theme', { mode: 'night' });
  assert.equal((await remote.getTheme()).params.mode, 'night');
  await formal.api('PUT', '/api/settings', { display_name: 'Elsewhere' });
  assert.equal((await remote.getSiteSettings()).name, 'Elsewhere');
  await formal.api('PUT', '/api/theme', { scheme: 'celadon' });
  await new Promise((r) => setTimeout(r, 1500));
  assert.ok(events.some(([type]) => type === 'theme.changed'), 'and its events reach the board');

  // The layout while following: the formal board itself, with the DSH-only built-in laid over
  // its end.
  const layout = await remote.getLayout();
  assert.equal(layout.version, (await formal.api('GET', LAYOUT)).json.version, 'the formal version, for its conflict check');
  const ids = layout.items.map((it) => it.app_id);
  assert.ok(ids.includes('system') && ids.includes('local-tool'));
  assert.equal(ids[ids.length - 1], 'dsh-watch');

  // Saving writes the formal board as it is; the built-in stays here.
  const moved = await remote.saveLayout({
    base_version: layout.version,
    items: [...layout.items.filter((it) => it.app_id !== 'system'), { key: 'app:system', kind: 'app', app_id: 'system', size: 'icon' }],
    hidden: [],
  });
  assert.equal(moved.items[moved.items.length - 1].app_id, 'dsh-watch', 'the built-in is still at the end here');
  const board = (await formal.api('GET', LAYOUT)).json;
  assert.ok(!board.items.some((it) => it.app_id === 'dsh-watch'), 'and is never written to the formal board');
  assert.equal(board.items[board.items.length - 1].app_id, 'system', 'the rest is, exactly as arranged here');
  assert.equal(board.items[board.items.length - 1].size, 'icon');
  assert.equal(board.version, moved.version);

  // A second block keyed the way this plugin once keyed it gets a key the formal Hearth accepts.
  const again = await remote.saveLayout({
    base_version: moved.version,
    items: [...moved.items, { key: 'app:system#2', kind: 'app', app_id: 'system', size: 's' }],
    hidden: [],
  });
  const extra = again.items.find((it) => it.app_id === 'system' && it.size === 's');
  assert.match(extra.key, /^app:system#[a-z0-9]{8}$/);
  assert.ok((await formal.api('GET', LAYOUT)).json.items.some((it) => it.key === extra.key));

  // The built-in's visibility is kept here, with the size it was last given.
  const without = await remote.saveLayout({ base_version: again.version, items: again.items.filter((it) => it.app_id !== 'dsh-watch'), hidden: [] });
  assert.ok(without.hidden.includes('dsh-watch'));
  assert.ok((await remote.getLayout()).hidden.includes('dsh-watch'));
  assert.ok(!(await formal.api('GET', LAYOUT)).json.hidden.includes('dsh-watch'));

  // On a board of pinned blocks the built-in is pinned after the formal board's right edge.
  let cursor = 0;
  const pinnedItems = without.items.map((it) => {
    const item = { ...it, x: cursor, y: 0 };
    cursor += ({ icon: 1, s: 2, m: 4, l: 4, xl: 6 })[it.size] || 1;
    return item;
  });
  const shown = await remote.saveLayout({
    base_version: without.version,
    items: [...pinnedItems, { key: 'app:dsh-watch', kind: 'app', app_id: 'dsh-watch', size: 'icon' }],
    hidden: [],
  });
  const watch = shown.items.find((it) => it.app_id === 'dsh-watch');
  assert.deepEqual({ x: watch.x, y: watch.y }, { x: cursor, y: 0 }, 'after everything, in the first row');
  assert.ok(!(await formal.api('GET', LAYOUT)).json.items.some((it) => it.app_id === 'dsh-watch'), 'still never on the formal board');

  // A save based on a board the formal Hearth has moved on from is refused there, by name.
  await assert.rejects(
    () => remote.saveLayout({ base_version: 0, items: [], hidden: [] }),
    (err) => err.status === 409 && err.code === 'layout_conflict',
  );
  assert.ok((await formal.api('GET', LAYOUT)).json.items.length > 0, 'nothing was written');

  // What the plugin had of its own is untouched by all this: it is what a disconnect returns to.
  assert.equal(store.getSiteSettings().name, 'Plugin Board');
  assert.equal(store.getTheme().params.mode, 'night');
  assert.equal(store.getTheme().params.radius, 8);
});

test('layout modes: an independent layout starts as a copy of the formal board; the answer survives a disconnect', { timeout: 60000 }, async (t) => {
  if (!hasFormal()) return t.skip('no formal Hearth binary');
  const { formal, store, remote } = await setup(t);
  await remote.connect(formal.base);
  const formalBoard = async () => (await formal.api('GET', LAYOUT)).json;

  // Undecided, the board is the formal one and there is nothing to copy.
  await assert.rejects(() => remote.importFormalLayout(), (err) => err.code === 'layout_follows_formal');
  await assert.rejects(() => remote.setLayoutMode('sideways'), (err) => err.code === 'invalid_layout_mode');
  const followed = await remote.getLayout();

  const chosen = await remote.setLayoutMode('independent');
  assert.equal(chosen.layout_mode, 'independent');
  assert.equal(remote.followsFormalLayout(), false);
  const boot = await remote.buildBootPayload();
  assert.equal(boot.remote.layout_mode, 'independent');
  assert.deepEqual(boot.layout.items.map((it) => it.app_id), followed.items.map((it) => it.app_id), 'a copy of the formal board, built-in included');

  // An independent layout is this panel's: arranging it here leaves the formal board alone.
  const tool = boot.layout.items.find((it) => it.app_id === 'local-tool');
  const own = await remote.saveLayout({ items: [tool, ...boot.layout.items.filter((it) => it !== tool)], hidden: [] });
  assert.equal(own.items[0].app_id, 'local-tool');
  assert.notEqual((await formalBoard()).items[0].app_id, 'local-tool');

  // Everything else is still the formal Hearth's one set.
  assert.equal(boot.site.name, (await formal.api('GET', '/api/system/info')).json.display_name);
  assert.equal(boot.theme.params.mode, 'system');
  await remote.updateTheme({ mode: 'dark' });
  assert.equal((await formal.api('GET', '/api/theme')).json.params.mode, 'dark');

  // An independent layout can start over from the formal board again.
  await formal.api('POST', `${LAYOUT}/ops`, { op: 'place', app_id: 'system', size: 's' });
  const copied = await remote.importFormalLayout();
  assert.equal(copied.items[0].app_id, (await formalBoard()).items[0].app_id);

  // Following again shows the formal board as it is.
  await remote.setLayoutMode('follow');
  assert.equal((await remote.getLayout()).items.map((it) => it.app_id).join(','), `${(await formalBoard()).items.map((it) => it.app_id).join(',')},dsh-watch`);

  // Disconnecting returns to the plugin's own theme, name and layout; the answer is remembered.
  const local = remote.disconnect();
  assert.equal(local.mode, 'local');
  assert.equal(local.layout_mode, 'follow');
  const after = store.buildBootPayload();
  assert.equal(after.site.name, 'Hearth');
  assert.equal(after.theme.params.mode, 'system');
  assert.deepEqual(after.apps.map((a) => a.id).sort(), ['dsh-watch', 'example', 'local-tool'], 'what was pushed stays here too');
  assert.deepEqual(after.layout.items.map((it) => it.app_id), ['local-tool', 'example', 'dsh-watch']);
  assert.equal((await remote.connect(formal.base)).layout_mode, 'follow', 'the question is asked once');
});

test('offline: the last copy of the formal Hearth is shown, and nothing is saved anywhere', { timeout: 60000 }, async (t) => {
  if (!hasFormal()) return t.skip('no formal Hearth binary');
  const { formal, remote } = await setup(t);
  await remote.connect(formal.base);
  const online = await remote.buildBootPayload();
  assert.equal(online.remote.stale, false);

  await formal.stop();

  const offline = await remote.buildBootPayload();
  assert.equal(offline.remote.stale, true);
  assert.equal(offline.site.name, online.site.name);
  assert.equal(offline.theme.version, online.theme.version);
  assert.deepEqual(offline.layout.items.map((it) => it.key), online.layout.items.map((it) => it.key));
  assert.deepEqual(offline.apps.map((a) => a.id), online.apps.map((a) => a.id));
  assert.equal(remote.stale, true);
  await assert.rejects(
    () => remote.saveLayout({ base_version: offline.layout.version, items: offline.layout.items, hidden: [] }),
    (err) => err.code === 'remote_unreachable',
  );
  await assert.rejects(() => remote.updateTheme({ mode: 'dark' }), (err) => err.code === 'remote_unreachable');
  await assert.rejects(() => remote.setDnd({ enabled: false, windows: [] }), (err) => err.code === 'remote_unreachable');
});
