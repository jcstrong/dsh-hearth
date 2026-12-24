// hearth_widget_set's dry run against a real formal Hearth binary: the page is
// linted and installed temporarily, the reply carries the lint warnings, and
// nothing is written until the real write. Skipped unless a formal Hearth
// binary is available (DSH_HEARTH_TEST_FORMAL, or ../../hearth/bin/hearth).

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

const pageWith = (color) => `<!doctype html><html data-size="m"><head><style>.a{color:${color}}</style></head><body><div class="w"><main><div class="a">x</div></main></div></body></html>`;

test('widget write: dry run lints without writing, the real write applies', { timeout: 60000 }, async (t) => {
  if (!fs.existsSync(FORMAL)) return t.skip('no formal Hearth binary');

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-write-'));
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
  const remote = new RemoteHearthAdapter({ localStore: store, broadcast: () => {}, getLoopbackBaseUrl: () => 'http://127.0.0.1:17720' });
  t.after(() => remote.dispose());
  await remote.connect(base);
  const { app } = await remote.addLinkApp({ name: 'Example', url: 'https://example.com/' });

  // A page with a hardcoded colour: the dry run says so and writes nothing.
  const dry = await remote.writeWidget(app.id, { name: 'status-m', source: 'page', sizes: ['m'], html: pageWith('#ff0000'), dry_run: true });
  assert.equal(dry.status, 'dry_run');
  assert.ok(dry.warnings.some((w) => /lint/.test(w) && /hardcoded_color/.test(w)), `lint warning surfaced: ${JSON.stringify(dry.warnings)}`);
  assert.equal(dry.change_id, '', 'a dry run records no change');
  assert.equal((await remote.getApp(app.id)).widgets.some((w) => w.name === 'status-m'), false, 'a dry run writes nothing');

  // The clean page applies, and the warnings list is empty.
  const clean = pageWith('var(--t1)');
  const applied = await remote.writeWidget(app.id, { name: 'status-m', source: 'page', sizes: ['m'], html: clean });
  assert.equal(applied.status, 'applied');
  assert.ok(applied.change_id, 'the real write records a change');
  assert.deepEqual(applied.warnings, []);
  assert.equal(applied.app.widgets.find((w) => w.name === 'status-m')?.source, 'page');
  assert.ok((await fetch(`${base}/w/${app.id}/status-m?size=m&device=desktop&mode=light`)).ok, 'the page is hosted');

  // The plain upsertWidget still hands back the app alone.
  const again = await remote.upsertWidget(app.id, { name: 'status-m', source: 'page', sizes: ['m'], html: clean });
  assert.ok(Array.isArray(again.widgets));
});
