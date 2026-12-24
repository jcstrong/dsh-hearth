// A real formal Hearth binary on a free loopback port, for the sync mode tests.
// Skipped by the callers unless a binary is available (DSH_HEARTH_TEST_FORMAL, or ../../hearth/bin/hearth).

import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const FORMAL = process.env.DSH_HEARTH_TEST_FORMAL || path.resolve(here, '../../../hearth/bin/hearth');
export const hasFormal = () => fs.existsSync(FORMAL);

export const freePort = () => new Promise((resolve, reject) => {
  const srv = net.createServer();
  srv.listen(0, '127.0.0.1', () => {
    const { port } = srv.address();
    srv.close(() => resolve(port));
  });
  srv.on('error', reject);
});

export const waitFor = async (url, ms = 15000) => {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`formal Hearth did not come up at ${url}`);
};

/** Waits until nothing answers on the formal Hearth's port any more. */
export const waitGone = async (url, ms = 10000) => {
  const until = Date.now() + ms;
  while (Date.now() < until) {
    try {
      await fetch(url);
    } catch {
      return;
    }
    await new Promise((r) => setTimeout(r, 100));
  }
  throw new Error(`formal Hearth still answers at ${url}`);
};

/**
 * A formal Hearth of this test's own, on a free loopback port and with its own data directory.
 * `api` speaks to it the way a client does and answers {status, json}; `t.after` stops it.
 */
export async function startFormal(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-formal-'));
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
  const api = async (method, sub, body) => {
    const res = await fetch(`${base}${sub}`, {
      method,
      headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const text = await res.text();
    let json;
    try { json = JSON.parse(text); } catch { json = text; }
    return { status: res.status, json };
  };
  const stop = async () => {
    child.kill();
    await waitGone(`${base}/healthz`);
  };
  return { base, port, dir, child, api, stop };
}
