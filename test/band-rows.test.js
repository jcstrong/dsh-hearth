// The board's row strategy follows Hearth's: band_rows is a preference, 0 = adaptive (the default),
// 4–8 = fixed. Adaptive resolves on the screen (6 rows, 4 on a short one, 8 when saved cards sit that
// low); here only what the Host decides is pinned: the default, the validation and the layout grid.
// Run: node --test test/band-rows.test.js
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { DEFAULT_THEME_PARAMS, GRID_DESKTOP_HORIZONTAL, normalizeThemeParams } from '../lib/uikit.js';
import { HearthStore } from '../lib/store.js';

function withDataDir(fn) {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-hearth-rows-'));
  try {
    return fn(dataDir);
  } finally {
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
}

test('theme: band_rows is adaptive by default, 0 or a fixed 4–8 is kept, anything else is the default', () => {
  assert.equal(DEFAULT_THEME_PARAMS.band_rows, 0, 'the default is adaptive, not a fixed count');
  assert.equal(normalizeThemeParams({}).band_rows, 0);
  assert.equal(normalizeThemeParams({ band_rows: 0 }).band_rows, 0);
  for (const n of [4, 5, 6, 7, 8]) {
    assert.equal(normalizeThemeParams({ band_rows: n }).band_rows, n, `fixed ${n} rows is kept`);
  }
  for (const bad of [1, 3, 9, 12, -4, 2.5, 'x', NaN, null, undefined]) {
    assert.equal(normalizeThemeParams({ band_rows: bad }).band_rows, 0, `${String(bad)} falls back to adaptive`);
  }
  // The grid a layout reports, twin of Hearth's GridDesktopHorizontal.
  assert.deepEqual({ ...GRID_DESKTOP_HORIZONTAL }, { cols: 12, band_rows: 6 });
});

test('layout grid: a fixed row count is kept, adaptive reports the 6-row default', () => {
  withDataDir((dataDir) => {
    const store = new HearthStore({ dataDir });
    try {
      assert.deepEqual(store.getLayout().grid, { cols: 12, band_rows: 6 });
      store.updateTheme({ band_rows: 5 });
      assert.deepEqual(store.getLayout().grid, { cols: 12, band_rows: 5 });
      store.updateTheme({ band_rows: 8 });
      assert.deepEqual(store.getLayout().grid, { cols: 12, band_rows: 8 });
      store.updateTheme({ band_rows: 0 });
      assert.equal(store.getTheme().params.band_rows, 0, 'the preference itself stays adaptive');
      assert.deepEqual(store.getLayout().grid, { cols: 12, band_rows: 6 }, 'only the screen can resolve 4 / 6 / 8');
    } finally {
      store.close();
    }
  });
});

test('a theme saved under the old fixed-4 default moves once to adaptive; a 4 chosen later stays', () => {
  withDataDir((dataDir) => {
    // A database as the previous version left it: no migration flag, and the default written out as 4.
    const legacy = new HearthStore({ dataDir });
    legacy.db.prepare("DELETE FROM settings WHERE key = 'theme.band_rows_migrated'").run();
    legacy.setSetting('theme.params', { ...DEFAULT_THEME_PARAMS, band_rows: 4, radius: 28, gap: 20 });
    legacy.setSetting('theme.version', 7);
    legacy.close();

    const upgraded = new HearthStore({ dataDir });
    try {
      const theme = upgraded.getTheme();
      assert.equal(theme.params.band_rows, 0, 'the never-chosen default follows Hearth now');
      assert.equal(theme.version, 8, 'a changed theme is a new theme version');
      assert.equal(theme.params.radius, 28, 'what the user did choose is untouched');
      assert.equal(theme.params.gap, 20);
      assert.equal(upgraded.getSetting('theme.band_rows_migrated', false), true);
      // The board is told once, so the smaller cards are not taken for a lost setting.
      assert.equal(upgraded.buildBootPayload().theme_notice, 'band_rows');
    } finally {
      upgraded.close();
    }

    const chosen = new HearthStore({ dataDir });
    try {
      chosen.updateTheme({ band_rows: 4 });
      assert.equal(chosen.buildBootPayload().theme_notice, undefined, 'whoever picks a row count has seen the setting');
    } finally {
      chosen.close();
    }
    const again = new HearthStore({ dataDir });
    try {
      assert.equal(again.getTheme().params.band_rows, 4, "a 4 picked after the migration is the user's");
      assert.equal(again.buildBootPayload().theme_notice, undefined);
    } finally {
      again.close();
    }
  });
});

test('a fresh database and a theme on another row count are left alone by the migration', () => {
  withDataDir((dataDir) => {
    const store = new HearthStore({ dataDir });
    let version = 1;
    try {
      assert.equal(store.getSetting('theme.params', null), null, 'nothing is written for a theme nobody changed');
      assert.equal(store.getSetting('theme.version', 1), 1);
      assert.equal(store.buildBootPayload().theme_notice, undefined, 'nothing changed, nothing to say');
      store.updateTheme({ band_rows: 6 });
      version = store.getSetting('theme.version', 1);
    } finally {
      store.close();
    }
    const reopened = new HearthStore({ dataDir });
    try {
      assert.equal(reopened.getTheme().params.band_rows, 6);
      assert.equal(reopened.getSetting('theme.version', 1), version, 'no rewrite, no version bump');
    } finally {
      reopened.close();
    }
  });
});
