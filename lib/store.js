// SQLite WAL persistence under $DSH_HOME/hearth/ (zero native addons, Node 24 built-in node:sqlite)
// Physical separation of integration secrets (app_integration_secrets) & Bark device keys (bark_devices).

import { createHash, randomBytes } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DEFAULT_HEARTH_ICON_URL, deliverBarkAll, parseBarkInput } from './bark.js';
import { buildThemeResponse, DEFAULT_THEME_PARAMS, GRID_DESKTOP_HORIZONTAL, monogramStyle, normalizeThemeParams } from './uikit.js';

export const VALID_SIZES = ['icon', 's', 'm', 'l', 'xl'];
export const VALID_WIDGET_SIZES = ['s', 'm', 'l', 'xl'];

export function maskSecret(raw) {
  if (!raw || typeof raw !== 'string') return '';
  if (raw.length <= 8) return '****';
  return `${raw.slice(0, 3)}…${raw.slice(-4)}`;
}

export function sha256(str) {
  return createHash('sha256').update(str).digest('hex');
}

export function isInDndWindow(dnd, now = new Date()) {
  if (!dnd || !dnd.enabled || !Array.isArray(dnd.windows) || dnd.windows.length === 0) return false;
  const cur = now.getHours() * 60 + now.getMinutes();
  for (const w of dnd.windows) {
    const [sh, sm] = String(w.start || '').split(':').map(Number);
    const [eh, em] = String(w.end || '').split(':').map(Number);
    if (!Number.isFinite(sh) || !Number.isFinite(sm) || !Number.isFinite(eh) || !Number.isFinite(em)) continue;
    const s = sh * 60 + sm;
    const e = eh * 60 + em;
    if (s === e) return true;
    if (s < e) {
      if (cur >= s && cur < e) return true;
    } else if (cur >= s || cur < e) {
      return true;
    }
  }
  return false;
}

export class HearthStore {
  constructor({ dataDir, onEvent, getBaseUrl }) {
    this.dataDir = dataDir || path.join(process.env.DSH_HOME || path.join(os.homedir(), '.dsh'), 'hearth');
    this.appsRoot = path.join(this.dataDir, 'apps');
    this.widgetsRoot = path.join(this.dataDir, 'widgets');
    this.onEvent = onEvent || (() => {});
    this.getBaseUrl = getBaseUrl || (() => '');

    fs.mkdirSync(this.appsRoot, { recursive: true, mode: 0o700 });
    fs.mkdirSync(this.widgetsRoot, { recursive: true, mode: 0o700 });

    this.dbPath = path.join(this.dataDir, 'hearth.db');
    this.db = new DatabaseSync(this.dbPath);
    try { fs.chmodSync(this.dbPath, 0o600); } catch {}

    this.db.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA busy_timeout = 5000;

      CREATE TABLE IF NOT EXISTS apps (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT DEFAULT '',
        workdir TEXT DEFAULT '',
        kind TEXT NOT NULL DEFAULT 'static',
        size TEXT NOT NULL DEFAULT 'm',
        position INTEGER NOT NULL DEFAULT 0,
        widgets_json TEXT NOT NULL DEFAULT '[]',
        integrations_json TEXT NOT NULL DEFAULT '[]',
        preview_url TEXT DEFAULT '',
        notify_key_hash TEXT DEFAULT '',
        notify_key_hint TEXT DEFAULT '',
        notify_note TEXT DEFAULT '',
        muted_until INTEGER DEFAULT NULL,
        created_at INTEGER NOT NULL,
        updated_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS app_integration_secrets (
        app_id TEXT NOT NULL,
        integration_name TEXT NOT NULL,
        secret_value TEXT NOT NULL,
        key_hint TEXT NOT NULL,
        updated_at INTEGER NOT NULL,
        PRIMARY KEY (app_id, integration_name)
      );

      CREATE TABLE IF NOT EXISTS bark_devices (
        name TEXT PRIMARY KEY,
        server TEXT NOT NULL,
        device_key TEXT NOT NULL,
        key_hint TEXT NOT NULL,
        created_at INTEGER NOT NULL
      );

      CREATE TABLE IF NOT EXISTS notifications (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        app_id TEXT NOT NULL,
        title TEXT NOT NULL,
        body TEXT DEFAULT '',
        level TEXT NOT NULL DEFAULT 'info',
        dedupe_key TEXT DEFAULT '',
        url TEXT DEFAULT '',
        suppressed_dnd INTEGER NOT NULL DEFAULT 0,
        suppressed_muted INTEGER NOT NULL DEFAULT 0,
        bark_json TEXT DEFAULT '[]',
        created_at INTEGER NOT NULL,
        read_at INTEGER DEFAULT NULL,
        session_id TEXT DEFAULT '',
        category TEXT DEFAULT ''
      );
      CREATE INDEX IF NOT EXISTS idx_notifications_dedupe ON notifications(app_id, dedupe_key, created_at);

      CREATE TABLE IF NOT EXISTS settings (
        key TEXT PRIMARY KEY,
        value TEXT NOT NULL
      );

      -- The notify key a formal Hearth issued for an app (sync mode), kept host-side only.
      CREATE TABLE IF NOT EXISTS formal_notify_keys (
        app_id TEXT PRIMARY KEY,
        key TEXT NOT NULL,
        key_hint TEXT NOT NULL,
        updated_at INTEGER NOT NULL
      );
    `);

    // Safe additive column migration for existing hearth.db files
    const cols = this.db.prepare('PRAGMA table_info(apps)').all().map((c) => c.name);
    if (!cols.includes('external_url')) {
      this.db.exec("ALTER TABLE apps ADD COLUMN external_url TEXT DEFAULT ''");
    }
    if (!cols.includes('icon_url')) {
      this.db.exec("ALTER TABLE apps ADD COLUMN icon_url TEXT DEFAULT ''");
    }
    // Sync mode (connected to a formal Hearth): `origin` says who owns an app's definition —
    // 'formal' rows mirror the formal registry, 'local' rows were made here and are pushed to it on
    // the first sync. `local_only` rows never leave this DSH Host (the built-in Agent Watch).
    if (!cols.includes('origin')) {
      this.db.exec("ALTER TABLE apps ADD COLUMN origin TEXT DEFAULT 'local'");
    }
    if (!cols.includes('local_only')) {
      this.db.exec("ALTER TABLE apps ADD COLUMN local_only INTEGER DEFAULT 0");
    }

    // Per-notification read state + DSH session link (additive; older hearth.db files upgrade in place)
    const notifCols = this.db.prepare('PRAGMA table_info(notifications)').all().map((c) => c.name);
    if (!notifCols.includes('read_at')) {
      this.db.exec('ALTER TABLE notifications ADD COLUMN read_at INTEGER DEFAULT NULL');
    }
    if (!notifCols.includes('session_id')) {
      this.db.exec("ALTER TABLE notifications ADD COLUMN session_id TEXT DEFAULT ''");
    }
    if (!notifCols.includes('category')) {
      this.db.exec("ALTER TABLE notifications ADD COLUMN category TEXT DEFAULT ''");
    }

    // Until this version the default row count was a fixed 4, so a theme saved then carries
    // band_rows: 4 only because it was the default. It moves once to Hearth's default (adaptive:
    // 6 rows on a normal screen); a 4 chosen after that is the user's and stays.
    if (!this.getSetting('theme.band_rows_migrated', false)) {
      const theme = this.getSetting('theme.params', null);
      if (theme && typeof theme === 'object' && theme.band_rows === 4) {
        this.setSetting('theme.params', { ...theme, band_rows: DEFAULT_THEME_PARAMS.band_rows });
        this.setSetting('theme.version', Number(this.getSetting('theme.version', 1)) + 1);
        // Said once on the board, so the change is not mistaken for a lost setting.
        this.setSetting('theme.band_rows_notice', true);
      }
      this.setSetting('theme.band_rows_migrated', true);
    }
  }

  close() {
    try { this.db.close(); } catch {}
  }

  // ---- Sync mode bookkeeping ----
  markAppOrigin(id, origin) {
    this.db.prepare('UPDATE apps SET origin = ? WHERE id = ?').run(origin === 'formal' ? 'formal' : 'local', id);
  }

  setAppLocalOnly(id, flag) {
    this.db.prepare('UPDATE apps SET local_only = ? WHERE id = ?').run(flag ? 1 : 0, id);
  }

  /** Apps that take part in the merge with a formal Hearth: everything but the DSH-only built-ins. */
  listSyncApps() {
    return this.listApps().filter((a) => !a.local_only);
  }

  listLocalOnlyApps() {
    return this.listApps().filter((a) => a.local_only);
  }

  /**
   * The notify key a formal Hearth issued for an app. It is learned once — when this plugin
   * creates the app there or rotates its key — and is read by the notification path alone.
   */
  setFormalNotifyKey(appId, key) {
    this.db.prepare(`
      INSERT INTO formal_notify_keys(app_id, key, key_hint, updated_at) VALUES(?, ?, ?, ?)
      ON CONFLICT(app_id) DO UPDATE SET key = excluded.key, key_hint = excluded.key_hint, updated_at = excluded.updated_at
    `).run(appId, String(key || ''), maskSecret(key), Date.now());
  }

  getFormalNotifyKey(appId) {
    const row = this.db.prepare('SELECT key, key_hint FROM formal_notify_keys WHERE app_id = ?').get(appId);
    return row ? { key: row.key, key_hint: row.key_hint } : null;
  }

  clearLocalNotifyKey(appId) {
    this.db.prepare("UPDATE apps SET notify_key_hash = '', notify_key_hint = '' WHERE id = ?").run(appId);
  }

  getSetting(key, fallback) {
    const row = this.db.prepare('SELECT value FROM settings WHERE key = ?').get(key);
    if (!row) return fallback;
    try { return JSON.parse(row.value); } catch { return fallback; }
  }

  setSetting(key, value) {
    this.db.prepare('INSERT INTO settings(key, value) VALUES(?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value')
      .run(key, JSON.stringify(value));
  }

  // ---- Theme & Site Settings ----
  getSiteSettings() {
    return {
      name: String(this.getSetting('site.name', 'Hearth')),
    };
  }

  updateSiteSettings(patch = {}) {
    if (typeof patch.name === 'string') {
      const trimmed = patch.name.trim().slice(0, 48) || 'Hearth';
      this.setSetting('site.name', trimmed);
      this.onEvent('settings.changed', { name: trimmed });
    }
    return this.getSiteSettings();
  }

  getTheme() {
    const params = this.getSetting('theme.params', DEFAULT_THEME_PARAMS);
    const version = Number(this.getSetting('theme.version', 1));
    return buildThemeResponse(params, version);
  }

  updateTheme(patch = {}) {
    const cur = this.getSetting('theme.params', DEFAULT_THEME_PARAMS);
    const next = normalizeThemeParams({ ...cur, ...patch });
    const ver = Number(this.getSetting('theme.version', 1)) + 1;
    this.setSetting('theme.params', next);
    this.setSetting('theme.version', ver);
    // Whoever picks a row count has seen the setting; the upgrade notice is no longer needed.
    if (patch.band_rows !== undefined) this.setSetting('theme.band_rows_notice', false);
    const out = buildThemeResponse(next, ver);
    this.onEvent('theme.changed', { version: ver });
    return out;
  }

  // ---- Apps ----
  getIntegrationsSafe(appId, rawList) {
    const rows = this.db.prepare('SELECT integration_name, key_hint FROM app_integration_secrets WHERE app_id = ?').all(appId);
    const hints = new Map(rows.map((r) => [r.integration_name, r.key_hint]));
    return (Array.isArray(rawList) ? rawList : []).map((it) => {
      const { secret, api_key, token, ...rest } = it || {};
      const keyHint = hints.get(rest.name) || '';
      return {
        name: String(rest.name || ''),
        kind: String(rest.kind || 'api'),
        base_url: String(rest.base_url || ''),
        auth_header: String(rest.auth_header || 'Authorization'),
        auth_prefix: rest.auth_prefix !== undefined ? String(rest.auth_prefix) : 'Bearer ',
        note: String(rest.note || ''),
        key_set: Boolean(keyHint),
        key_hint: keyHint,
      };
    });
  }

  hydrateApp(row) {
    const widgets = JSON.parse(row.widgets_json || '[]');
    const integrations = this.getIntegrationsSafe(row.id, JSON.parse(row.integrations_json || '[]'));
    const base = this.getBaseUrl();
    const kind = row.kind || 'static';
    const hostedUrl = base ? `${base}/apps/${encodeURIComponent(row.id)}/` : '';
    const externalUrl = String(row.external_url || '').trim();
    const iconUrl = String(row.icon_url || '').trim();
    const url = kind === 'link' ? externalUrl : hostedUrl;
    return {
      id: row.id,
      name: row.name,
      description: row.description || '',
      workdir: row.workdir || '',
      kind,
      origin: row.origin === 'formal' ? 'formal' : 'local',
      local_only: Boolean(row.local_only),
      size: VALID_SIZES.includes(row.size) ? row.size : 'm',
      position: row.position,
      url,
      local_url: url,
      external_url: externalUrl,
      ...(iconUrl ? { icon_url: iconUrl } : {}),
      widgets,
      integrations,
      preview_url: row.preview_url || '',
      notify_note: row.notify_note || '',
      notify_configured: Boolean(row.notify_key_hash),
      notify_key_hint: row.notify_key_hint || '',
      muted_until: row.muted_until ?? null,
      glyph: monogramStyle(row.id),
      created_at: row.created_at,
      updated_at: row.updated_at,
    };
  }

  // ---- 2D Horizontal Layout (items with optional x/y + spacers + hidden apps) ----
  getLayout(appsInput, themeInput) {
    const apps = appsInput || this.listApps();
    const theme = themeInput || this.getTheme();
    const appMap = new Map(apps.map((a) => [a.id, a]));
    const saved = this.getSetting('layout.desktop-horizontal', null);
    const items = [];
    const seenKeys = new Set();
    const placedAppIds = new Set();
    const hiddenSet = new Set(Array.isArray(saved?.hidden) ? saved.hidden.filter((id) => appMap.has(id)) : []);

    if (saved && Array.isArray(saved.items)) {
      for (const raw of saved.items) {
        if (!raw || typeof raw !== 'object') continue;
        const kind = raw.kind === 'spacer' ? 'spacer' : 'app';
        const size = VALID_SIZES.includes(raw.size) ? raw.size : 's';
        if (kind === 'spacer') {
          const key = String(raw.key || '').trim();
          if (!key || seenKeys.has(key)) continue;
          seenKeys.add(key);
          const sp = { key, kind: 'spacer', size: size === 's' ? 's' : 'icon' };
          if (Number.isInteger(raw.x) && raw.x >= 0 && Number.isInteger(raw.y) && raw.y >= 0) {
            sp.x = raw.x;
            sp.y = raw.y;
          }
          items.push(sp);
        } else {
          const appId = String(raw.app_id || '').trim();
          if (!appId || !appMap.has(appId)) continue;
          const key = String(raw.key || `app:${appId}`).trim();
          if (seenKeys.has(key)) continue;
          seenKeys.add(key);
          placedAppIds.add(appId);
          hiddenSet.delete(appId);
          const it = { key, kind: 'app', app_id: appId, size };
          if (Number.isInteger(raw.x) && raw.x >= 0 && Number.isInteger(raw.y) && raw.y >= 0) {
            it.x = raw.x;
            it.y = raw.y;
          }
          items.push(it);
        }
      }
    }

    // Reconcile any newly added apps that are neither placed nor explicitly hidden
    for (const a of apps) {
      if (!placedAppIds.has(a.id) && !hiddenSet.has(a.id)) {
        const key = seenKeys.has(`app:${a.id}`) ? `app:${a.id}#${Date.now()}` : `app:${a.id}`;
        seenKeys.add(key);
        items.push({ key, kind: 'app', app_id: a.id, size: a.size });
      }
    }

    return {
      id: 'desktop-horizontal',
      flow: 'horizontal',
      // As Hearth's opGrid: a fixed 4-8 is kept, anything else is the default 6-row grid.
      grid: { cols: GRID_DESKTOP_HORIZONTAL.cols, band_rows: theme.params.band_rows || GRID_DESKTOP_HORIZONTAL.band_rows },
      items,
      hidden: [...hiddenSet],
    };
  }

  saveLayout(input = {}, appsInput) {
    // The layout is this plugin's own, even while connected: it may place apps that live only on
    // the formal Hearth, so the caller passes the merged app list.
    const apps = appsInput || this.listApps();
    const appMap = new Map(apps.map((a) => [a.id, a]));
    const rawItems = Array.isArray(input.items) ? input.items : [];
    const items = [];
    const seenKeys = new Set();
    const placedAppIds = new Set();

    for (const raw of rawItems) {
      if (!raw || typeof raw !== 'object') continue;
      const kind = raw.kind === 'spacer' ? 'spacer' : 'app';
      const size = VALID_SIZES.includes(raw.size) ? raw.size : 's';
      if (kind === 'spacer') {
        const key = String(raw.key || '').trim();
        if (!key || seenKeys.has(key)) continue;
        seenKeys.add(key);
        const sp = { key, kind: 'spacer', size: size === 's' ? 's' : 'icon' };
        if (Number.isInteger(raw.x) && raw.x >= 0 && Number.isInteger(raw.y) && raw.y >= 0) {
          sp.x = raw.x;
          sp.y = raw.y;
        }
        items.push(sp);
      } else {
        const appId = String(raw.app_id || '').trim();
        if (!appId || !appMap.has(appId)) continue;
        const key = String(raw.key || `app:${appId}`).trim();
        if (seenKeys.has(key)) continue;
        seenKeys.add(key);
        placedAppIds.add(appId);
        const it = { key, kind: 'app', app_id: appId, size };
        if (Number.isInteger(raw.x) && raw.x >= 0 && Number.isInteger(raw.y) && raw.y >= 0) {
          it.x = raw.x;
          it.y = raw.y;
        }
        items.push(it);
      }
    }

    // Any existing app not on the board becomes hidden (recoverable from Add App drawer!)
    const hidden = apps.filter((a) => !placedAppIds.has(a.id)).map((a) => a.id);
    this.setSetting('layout.desktop-horizontal', { items, hidden });

    // Keep first-instance size synced back to apps.size
    const synced = new Set();
    for (const it of items) {
      if (it.kind === 'app' && !synced.has(it.app_id)) {
        synced.add(it.app_id);
        this.db.prepare('UPDATE apps SET size = ? WHERE id = ?').run(it.size, it.app_id);
      }
    }

    // The layout as it now stands over the apps it was saved for (the caller may have passed the
    // shared registry while connected, which holds more than this plugin's own rows).
    const nextLayout = this.getLayout(apps, this.getTheme());
    this.onEvent('layout.changed', { id: 'desktop-horizontal' });
    return nextLayout;
  }

  syncAppSizeInLayout(appId, size) {
    const saved = this.getSetting('layout.desktop-horizontal', null);
    if (!saved || !Array.isArray(saved.items)) return;
    let changed = false;
    for (const it of saved.items) {
      if (it && it.kind === 'app' && it.app_id === appId && it.size !== size) {
        it.size = size;
        changed = true;
      }
    }
    if (changed) this.setSetting('layout.desktop-horizontal', saved);
  }

  addLinkApp(input = {}) {
    const now = Date.now();
    const rawUrl = String(input.url || '').trim();
    if (!rawUrl) {
      throw Object.assign(new Error('请填写网页地址（URL）'), { status: 400, code: 'invalid_argument' });
    }
    let normalizedUrl = rawUrl;
    if (!/^https?:\/\//i.test(normalizedUrl)) {
      normalizedUrl = `http://${normalizedUrl}`;
    }
    try {
      const parsed = new URL(normalizedUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        throw new Error('仅支持 http:// 或 https:// 地址');
      }
      normalizedUrl = parsed.href;
    } catch {
      throw Object.assign(new Error('网页地址格式无效，请输入 http:// 或 https:// 开头的网址'), { status: 400, code: 'invalid_argument' });
    }

    const name = String(input.name || '').trim().slice(0, 80) || new URL(normalizedUrl).hostname;
    const baseSlug = String(input.id || name)
      .toLowerCase()
      .replace(/[^a-z0-9_-]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'link';
    let id = baseSlug;
    let suffix = 2;
    while (this.db.prepare('SELECT 1 FROM apps WHERE id = ?').get(id)) {
      id = `${baseSlug}-${suffix++}`;
    }
    const size = VALID_SIZES.includes(input.size) ? input.size : 'icon';
    const description = String(input.description || '').trim();
    const workdir = String(input.workdir || '').trim();
    const iconUrl = String(input.icon_url || '').trim();
    const notifyKeyOnce = `hk_${randomBytes(18).toString('hex')}`;
    const notifyKeyHash = sha256(notifyKeyOnce);
    const notifyKeyHint = maskSecret(notifyKeyOnce);
    const posRow = this.db.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS p FROM apps').get();

    this.db.prepare(`
      INSERT INTO apps(id, name, description, workdir, kind, external_url, icon_url, size, position, widgets_json, integrations_json, preview_url, notify_key_hash, notify_key_hint, notify_note, created_at, updated_at)
      VALUES(?, ?, ?, ?, 'link', ?, ?, ?, ?, '[]', '[]', '', ?, ?, '', ?, ?)
    `).run(
      id, name, description, workdir, normalizedUrl, iconUrl, size, Number(posRow?.p || 0),
      notifyKeyHash, notifyKeyHint, now, now,
    );

    const app = this.getApp(id);
    this.onEvent('apps.changed', { id });
    return { app, notify_key: notifyKeyOnce };
  }

  listApps() {
    return this.db.prepare('SELECT * FROM apps ORDER BY position ASC, created_at ASC').all().map((r) => this.hydrateApp(r));
  }

  getApp(id) {
    const row = this.db.prepare('SELECT * FROM apps WHERE id = ?').get(id);
    return row ? this.hydrateApp(row) : null;
  }

  writeStaticFiles(appId, files, fallbackHtml, appName, description) {
    const dir = path.join(this.appsRoot, appId);
    fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
    let wroteAny = false;
    if (files && typeof files === 'object') {
      for (const [relRaw, content] of Object.entries(files)) {
        if (typeof content !== 'string') continue;
        const rel = String(relRaw).replace(/^\/+/, '');
        if (!rel || rel.includes('..')) continue;
        const full = path.resolve(dir, rel);
        if (!full.startsWith(dir + path.sep)) continue;
        fs.mkdirSync(path.dirname(full), { recursive: true });
        fs.writeFileSync(full, content, 'utf8');
        wroteAny = true;
      }
    }
    if (typeof fallbackHtml === 'string' && fallbackHtml.trim()) {
      fs.writeFileSync(path.join(dir, 'index.html'), fallbackHtml, 'utf8');
      wroteAny = true;
    }
    if (!wroteAny && !fs.existsSync(path.join(dir, 'index.html'))) {
      const safeName = String(appName || appId).replace(/</g, '&lt;');
      const safeDesc = String(description || '由 DSH Hearth 托管的本机网页').replace(/</g, '&lt;');
      fs.writeFileSync(
        path.join(dir, 'index.html'),
        `<!doctype html><html><head><meta charset="utf-8"><title>${safeName}</title><style>body{font-family:-apple-system,system-ui,sans-serif;max-width:680px;margin:48px auto;padding:0 24px;color:#1a1916;background:#f5f4f0}h1{font-size:24px;margin-bottom:8px}p{color:#5c5a52;line-height:1.6}</style></head><body><h1>${safeName}</h1><p>${safeDesc}</p></body></html>`,
        'utf8',
      );
    }
  }

  publishApp(input = {}) {
    const now = Date.now();
    let id;
    if (input.id && String(input.id).trim()) {
      id = String(input.id).trim().replace(/[^a-zA-Z0-9_-]/g, '-').replace(/^-+|-+$/g, '').slice(0, 64) || `app-${now}`;
    } else {
      const slug = String(input.name || '')
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, '-')
        .replace(/^-+|-+$/g, '')
        .slice(0, 48);
      let candidate = slug || `app-${now}`;
      let suffix = 2;
      while (this.db.prepare('SELECT 1 FROM apps WHERE id = ?').get(candidate)) {
        candidate = `${slug || 'app'}-${suffix++}`;
      }
      id = candidate;
    }
    const existing = this.db.prepare('SELECT * FROM apps WHERE id = ?').get(id);
    const name = String(input.name || existing?.name || id).trim().slice(0, 80);
    const description = input.description !== undefined ? String(input.description) : (existing?.description || '');
    const workdir = input.workdir !== undefined ? String(input.workdir) : (existing?.workdir || '');
    const iconUrl = input.icon_url !== undefined ? String(input.icon_url).trim() : (existing?.icon_url || '');
    const size = VALID_SIZES.includes(input.size) ? input.size : (existing?.size || 'm');

    this.writeStaticFiles(id, input.files, input.html, name, description);

    let notifyKeyOnce = null;
    let notifyKeyHash = existing?.notify_key_hash || '';
    let notifyKeyHint = existing?.notify_key_hint || '';
    if (!notifyKeyHash) {
      notifyKeyOnce = `hk_${randomBytes(18).toString('hex')}`;
      notifyKeyHash = sha256(notifyKeyOnce);
      notifyKeyHint = maskSecret(notifyKeyOnce);
    }

    if (existing) {
      this.db.prepare(`
        UPDATE apps SET name=?, description=?, workdir=?, icon_url=?, size=?, preview_url=?, notify_note=?, updated_at=?
        WHERE id=?
      `).run(
        name,
        description,
        workdir,
        iconUrl,
        size,
        input.preview_url !== undefined ? String(input.preview_url) : existing.preview_url,
        input.notify_note !== undefined ? String(input.notify_note) : existing.notify_note,
        now,
        id,
      );
    } else {
      const posRow = this.db.prepare('SELECT COALESCE(MAX(position), -1) + 1 AS p FROM apps').get();
      this.db.prepare(`
        INSERT INTO apps(id, name, description, workdir, kind, icon_url, size, position, widgets_json, integrations_json, preview_url, notify_key_hash, notify_key_hint, notify_note, created_at, updated_at)
        VALUES(?, ?, ?, ?, 'static', ?, ?, ?, '[]', '[]', ?, ?, ?, ?, ?, ?)
      `).run(
        id,
        name,
        description,
        workdir,
        iconUrl,
        size,
        Number(posRow?.p || 0),
        String(input.preview_url || ''),
        notifyKeyHash,
        notifyKeyHint,
        String(input.notify_note || ''),
        now,
        now,
      );
    }

    if (input.widget) {
      this.upsertWidget(id, input.widget, { silent: true });
    }
    if (Array.isArray(input.integrations)) {
      for (const it of input.integrations) {
        if (it && it.name) this.upsertIntegration(id, it, { silent: true });
      }
    }

    const app = this.getApp(id);
    this.onEvent('apps.changed', { id });
    return { app, ...(notifyKeyOnce ? { notify_key: notifyKeyOnce } : {}) };
  }

  updateAppMeta(id, patch = {}) {
    const existing = this.db.prepare('SELECT * FROM apps WHERE id = ?').get(id);
    if (!existing) throw Object.assign(new Error(`App not found: ${id}`), { status: 404, code: 'app_not_found' });
    const name = patch.name !== undefined ? String(patch.name).trim().slice(0, 80) || existing.name : existing.name;
    const description = patch.description !== undefined ? String(patch.description) : existing.description;
    const workdir = patch.workdir !== undefined ? String(patch.workdir) : existing.workdir;
    const size = VALID_SIZES.includes(patch.size) ? patch.size : existing.size;
    const notifyNote = patch.notify_note !== undefined ? String(patch.notify_note) : existing.notify_note;
    const previewUrl = patch.preview_url !== undefined ? String(patch.preview_url) : existing.preview_url;
    const externalUrl = patch.external_url !== undefined ? String(patch.external_url).trim() : (existing.external_url || '');
    const iconUrl = patch.icon_url !== undefined ? String(patch.icon_url).trim() : (existing.icon_url || '');

    this.db.prepare(`
      UPDATE apps SET name=?, description=?, workdir=?, external_url=?, icon_url=?, size=?, notify_note=?, preview_url=?, updated_at=? WHERE id=?
    `).run(name, description, workdir, externalUrl, iconUrl, size, notifyNote, previewUrl, Date.now(), id);

    if (patch.size && VALID_SIZES.includes(patch.size)) {
      this.syncAppSizeInLayout(id, patch.size);
    }

    const app = this.getApp(id);
    this.onEvent('apps.changed', { id });
    return app;
  }

  deleteApp(id) {
    const existing = this.db.prepare('SELECT id FROM apps WHERE id = ?').get(id);
    if (!existing) return false;
    this.db.prepare('DELETE FROM apps WHERE id = ?').run(id);
    this.db.prepare('DELETE FROM app_integration_secrets WHERE app_id = ?').run(id);
    this.db.prepare('DELETE FROM formal_notify_keys WHERE app_id = ?').run(id);
    this.db.prepare('DELETE FROM notifications WHERE app_id = ?').run(id);
    const saved = this.getSetting('layout.desktop-horizontal', null);
    if (saved && Array.isArray(saved.items)) {
      saved.items = saved.items.filter((it) => !(it.kind === 'app' && it.app_id === id));
      saved.hidden = Array.isArray(saved.hidden) ? saved.hidden.filter((h) => h !== id) : [];
      this.setSetting('layout.desktop-horizontal', saved);
    }
    try { fs.rmSync(path.join(this.appsRoot, id), { recursive: true, force: true }); } catch {}
    try { fs.rmSync(path.join(this.widgetsRoot, id), { recursive: true, force: true }); } catch {}
    if (id === 'dsh-watch') {
      this.setSetting('builtin.dsh-watch.deleted', true);
    }
    this.onEvent('apps.changed', { id, deleted: true });
    this.onEvent('notifications.changed', { unread: this.getUnreadCount() });
    return true;
  }

  rotateNotifyKey(id) {
    const existing = this.db.prepare('SELECT id FROM apps WHERE id = ?').get(id);
    if (!existing) throw Object.assign(new Error(`App not found: ${id}`), { status: 404, code: 'app_not_found' });
    const notifyKey = `hk_${randomBytes(18).toString('hex')}`;
    const hash = sha256(notifyKey);
    const hint = maskSecret(notifyKey);
    this.db.prepare('UPDATE apps SET notify_key_hash = ?, notify_key_hint = ?, updated_at = ? WHERE id = ?')
      .run(hash, hint, Date.now(), id);
    this.onEvent('apps.changed', { id });
    return { notify_key: notifyKey, key_hint: hint };
  }

  muteApp(id, untilMs) {
    const existing = this.db.prepare('SELECT id FROM apps WHERE id = ?').get(id);
    if (!existing) throw Object.assign(new Error(`App not found: ${id}`), { status: 404, code: 'app_not_found' });
    const val = untilMs === null || untilMs === undefined ? null : Number(untilMs);
    this.db.prepare('UPDATE apps SET muted_until = ?, updated_at = ? WHERE id = ?').run(val, Date.now(), id);
    const app = this.getApp(id);
    this.onEvent('apps.changed', { id });
    return app;
  }

  // ---- Widgets (template & page, all 4 widget sizes s/m/l/xl + as_preview) ----
  upsertWidget(appId, input = {}, opts = {}) {
    const row = this.db.prepare('SELECT size, widgets_json FROM apps WHERE id = ?').get(appId);
    if (!row) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const wName = String(input.name || (input.as_preview ? 'preview' : 'main')).replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 48) || 'main';
    const wSource = input.source === 'template' ? 'template' : 'page';
    const asPreview = Boolean(input.as_preview);
    const sizes = asPreview
      ? []
      : (Array.isArray(input.sizes) ? input.sizes.filter((s) => VALID_WIDGET_SIZES.includes(s)) : []);
    if (!asPreview && sizes.length === 0) {
      sizes.push(VALID_WIDGET_SIZES.includes(row.size) ? row.size : 'm');
    }

    if (wSource === 'page' && typeof input.html === 'string') {
      const wDir = path.join(this.widgetsRoot, appId);
      fs.mkdirSync(wDir, { recursive: true, mode: 0o700 });
      fs.writeFileSync(path.join(wDir, `${wName}.html`), input.html, 'utf8');
    }

    const widgets = JSON.parse(row.widgets_json || '[]').filter((w) => w.name !== wName);
    widgets.push({
      name: wName,
      source: wSource,
      sizes,
      as_preview: asPreview,
      refresh: Math.max(0, Number(input.refresh || 0)),
      ...(wSource === 'template' ? { template_data: input.template_data || {} } : {}),
    });

    const placeSize = VALID_SIZES.includes(input.place_size) ? input.place_size : null;
    if (placeSize) {
      this.db.prepare('UPDATE apps SET widgets_json = ?, size = ?, updated_at = ? WHERE id = ?')
        .run(JSON.stringify(widgets), placeSize, Date.now(), appId);
      this.syncAppSizeInLayout(appId, placeSize);
    } else {
      this.db.prepare('UPDATE apps SET widgets_json = ?, updated_at = ? WHERE id = ?')
        .run(JSON.stringify(widgets), Date.now(), appId);
    }

    const app = this.getApp(appId);
    if (!opts.silent) this.onEvent('apps.changed', { id: appId });
    return app;
  }

  removeWidget(appId, wName) {
    const row = this.db.prepare('SELECT widgets_json FROM apps WHERE id = ?').get(appId);
    if (!row) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const widgets = JSON.parse(row.widgets_json || '[]').filter((w) => w.name !== wName);
    this.db.prepare('UPDATE apps SET widgets_json = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(widgets), Date.now(), appId);
    try { fs.unlinkSync(path.join(this.widgetsRoot, appId, `${wName}.html`)); } catch {}
    const app = this.getApp(appId);
    this.onEvent('apps.changed', { id: appId });
    return app;
  }

  // ---- Data Sources & Write-Only Secrets ----
  upsertIntegration(appId, input = {}, opts = {}) {
    const row = this.db.prepare('SELECT integrations_json FROM apps WHERE id = ?').get(appId);
    if (!row) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const name = String(input.name || '').trim().replace(/[^a-zA-Z0-9_-]/g, '-').slice(0, 64);
    if (!name) throw Object.assign(new Error('Integration name is required'), { status: 400, code: 'invalid_argument' });
    const list = JSON.parse(row.integrations_json || '[]').filter((x) => x.name !== name);
    list.push({
      name,
      kind: String(input.kind || 'api'),
      base_url: String(input.base_url || '').trim(),
      auth_header: String(input.auth_header || 'Authorization').trim() || 'Authorization',
      auth_prefix: input.auth_prefix !== undefined ? String(input.auth_prefix) : 'Bearer ',
      note: String(input.note || '').trim(),
    });
    this.db.prepare('UPDATE apps SET integrations_json = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(list), Date.now(), appId);

    if (typeof input.secret === 'string' && input.secret.trim().length > 0) {
      const secretVal = input.secret.trim();
      const hint = maskSecret(secretVal);
      this.db.prepare(`
        INSERT INTO app_integration_secrets(app_id, integration_name, secret_value, key_hint, updated_at)
        VALUES(?, ?, ?, ?, ?)
        ON CONFLICT(app_id, integration_name) DO UPDATE SET
          secret_value = excluded.secret_value,
          key_hint = excluded.key_hint,
          updated_at = excluded.updated_at
      `).run(appId, name, secretVal, hint, Date.now());
    }
    if (!opts.silent) this.onEvent('apps.changed', { id: appId });
    return this.getIntegrationsSafe(appId, list).find((x) => x.name === name);
  }

  deleteIntegration(appId, name) {
    const row = this.db.prepare('SELECT integrations_json FROM apps WHERE id = ?').get(appId);
    if (!row) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const list = JSON.parse(row.integrations_json || '[]').filter((x) => x.name !== name);
    this.db.prepare('UPDATE apps SET integrations_json = ?, updated_at = ? WHERE id = ?')
      .run(JSON.stringify(list), Date.now(), appId);
    this.db.prepare('DELETE FROM app_integration_secrets WHERE app_id = ? AND integration_name = ?').run(appId, name);
    this.onEvent('apps.changed', { id: appId });
    return true;
  }

  // Host-internal ONLY: used exclusively by the read-only integration proxy!
  resolveIntegrationForProxy(appId, name) {
    const row = this.db.prepare('SELECT integrations_json FROM apps WHERE id = ?').get(appId);
    if (!row) return null;
    const decl = JSON.parse(row.integrations_json || '[]').find((x) => x.name === name);
    if (!decl) return null;
    const sec = this.db.prepare('SELECT secret_value FROM app_integration_secrets WHERE app_id = ? AND integration_name = ?').get(appId, name);
    return { decl, secretValue: sec?.secret_value || '' };
  }

  // Host-internal ONLY: every data source of an app with the secret it holds, for the one-time
  // sync that carries an app of this plugin over to a formal Hearth.
  listIntegrationsWithSecrets(appId) {
    const row = this.db.prepare('SELECT integrations_json FROM apps WHERE id = ?').get(appId);
    if (!row) return [];
    const secrets = new Map(this.db.prepare('SELECT integration_name, secret_value FROM app_integration_secrets WHERE app_id = ?').all(appId)
      .map((r) => [r.integration_name, r.secret_value]));
    let list = [];
    try { list = JSON.parse(row.integrations_json || '[]'); } catch {}
    return (Array.isArray(list) ? list : []).map((decl) => ({ ...decl, secret: secrets.get(decl.name) || '' }));
  }

  // ---- Bark Devices (key write-only in UI/API, only key_hint returned) ----
  listBarkDevicesSafe() {
    return this.db.prepare('SELECT name, server, key_hint, created_at FROM bark_devices ORDER BY created_at ASC').all();
  }

  listBarkDevicesInternal() {
    return this.db.prepare('SELECT name, server, device_key AS key FROM bark_devices ORDER BY created_at ASC').all();
  }

  addBarkDevice(input = {}) {
    const name = String(input.name || '').trim().slice(0, 48);
    const parsed = parseBarkInput(input.key, input.server);
    const key = parsed.key;
    const server = parsed.server;
    if (!name) throw Object.assign(new Error('Bark device name is required'), { status: 400, code: 'invalid_argument' });
    if (!key) throw Object.assign(new Error('Bark device key is required'), { status: 400, code: 'invalid_argument' });
    const hint = maskSecret(key);
    const now = Date.now();
    this.db.prepare(`
      INSERT INTO bark_devices(name, server, device_key, key_hint, created_at)
      VALUES(?, ?, ?, ?, ?)
      ON CONFLICT(name) DO UPDATE SET
        server = excluded.server,
        device_key = excluded.device_key,
        key_hint = excluded.key_hint
    `).run(name, server, key, hint, now);
    this.onEvent('notifications.changed', { bark_changed: true, unread: this.getUnreadCount() });
    return { name, server, key_hint: hint, created_at: now };
  }

  removeBarkDevice(name) {
    this.db.prepare('DELETE FROM bark_devices WHERE name = ?').run(name);
    this.onEvent('notifications.changed', { bark_changed: true, unread: this.getUnreadCount() });
    return true;
  }

  async testBark(deviceName) {
    const all = this.listBarkDevicesInternal();
    const targets = deviceName ? all.filter((d) => d.name === deviceName) : all;
    if (targets.length === 0) return [];
    return deliverBarkAll(targets, {
      title: 'DSH Hearth 测试推送',
      body: 'Bark 通道连接正常，来自本机 DSH Hearth 插件。',
      level: 'active',
      group: 'Hearth',
      icon: DEFAULT_HEARTH_ICON_URL,
    });
  }

  // ---- DND & Notifications ----
  getDnd() {
    return this.getSetting('notify.dnd', { enabled: false, windows: [{ start: '00:30', end: '07:30' }] });
  }

  setDnd(input = {}) {
    const enabled = Boolean(input.enabled);
    const windows = (Array.isArray(input.windows) ? input.windows : [])
      .slice(0, 12)
      .filter((w) => w && /^\d{2}:\d{2}$/.test(String(w.start)) && /^\d{2}:\d{2}$/.test(String(w.end)))
      .map((w) => ({ start: String(w.start), end: String(w.end) }));
    const next = { enabled, windows };
    this.setSetting('notify.dnd', next);
    this.onEvent('notifications.changed', { dnd: next, unread: this.getUnreadCount() });
    return next;
  }

  getUnreadCount() {
    const seenUpTo = Number(this.getSetting('notifications.seen_up_to', 0));
    const row = this.db.prepare('SELECT COUNT(*) AS c FROM notifications WHERE id > ? AND read_at IS NULL').get(seenUpTo);
    return Number(row?.c || 0);
  }

  listRecentNotifications(limit = 50) {
    const cap = Math.max(1, Math.min(200, Number(limit || 50)));
    const seenUpTo = Number(this.getSetting('notifications.seen_up_to', 0));
    const rows = this.db.prepare('SELECT * FROM notifications ORDER BY id DESC LIMIT ?').all(cap);
    const appNames = new Map(this.db.prepare('SELECT id, name FROM apps').all().map((r) => [r.id, r.name]));
    return {
      items: rows.map((r) => ({
        id: r.id,
        app_id: r.app_id,
        app_name: appNames.get(r.app_id) || r.app_id,
        title: r.title,
        body: r.body,
        level: r.level,
        dedupe_key: r.dedupe_key,
        url: r.url,
        suppressed_dnd: Boolean(r.suppressed_dnd),
        suppressed_muted: Boolean(r.suppressed_muted),
        bark: (() => { try { return JSON.parse(r.bark_json || '[]'); } catch { return []; } })(),
        session_id: r.session_id || '',
        category: r.category || '',
        read_at: r.read_at ?? null,
        unread: r.id > seenUpTo && r.read_at == null,
        created_at: r.created_at,
      })),
      unread: this.getUnreadCount(),
      seen_up_to: seenUpTo,
    };
  }

  markNotificationsSeen(upToId) {
    const maxRow = this.db.prepare('SELECT COALESCE(MAX(id), 0) AS m FROM notifications').get();
    const cur = Number(this.getSetting('notifications.seen_up_to', 0));
    const target = Math.max(cur, Number(upToId || maxRow?.m || 0));
    this.setSetting('notifications.seen_up_to', target);
    const unread = this.getUnreadCount();
    this.onEvent('notifications.changed', { seen_up_to: target, unread });
    return { seen_up_to: target, unread };
  }

  // Mark specific unread notifications as read without moving the global watermark, so other
  // apps' unread items keep their badge. Used by Agent Watch to retire a wait that is over.
  markNotificationsRead({ ids, appId, sessionId, categories } = {}) {
    const seenUpTo = Number(this.getSetting('notifications.seen_up_to', 0));
    const clauses = ['read_at IS NULL', 'id > ?'];
    const params = [seenUpTo];
    const idList = (Array.isArray(ids) ? ids : []).map(Number).filter(Number.isInteger);
    const catList = (Array.isArray(categories) ? categories : []).map(String);
    if (idList.length > 0) {
      clauses.push(`id IN (${idList.map(() => '?').join(',')})`);
      params.push(...idList);
    }
    if (appId) {
      clauses.push('app_id = ?');
      params.push(String(appId));
    }
    if (sessionId) {
      clauses.push('session_id = ?');
      params.push(String(sessionId));
    }
    if (catList.length > 0) {
      clauses.push(`category IN (${catList.map(() => '?').join(',')})`);
      params.push(...catList);
    }
    const info = this.db.prepare(`UPDATE notifications SET read_at = ? WHERE ${clauses.join(' AND ')}`)
      .run(Date.now(), ...params);
    const updated = Number(info?.changes || 0);
    const unread = this.getUnreadCount();
    if (updated > 0) this.onEvent('notifications.changed', { unread, auto_read: updated });
    return { updated, unread };
  }

  findAppByNotifyKey(token) {
    if (!token) return null;
    const row = this.db.prepare('SELECT id FROM apps WHERE notify_key_hash = ?').get(sha256(token));
    return row ? row.id : null;
  }

  async sendNotification({ appId, title, body = '', level = 'info', dedupeKey = '', dedupeWindowSec = 86400, url = '', icon = '', category = '', sessionId = '' }) {
    const appRow = this.db.prepare('SELECT * FROM apps WHERE id = ?').get(appId);
    if (!appRow) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });

    const now = Date.now();
    const devices = this.listBarkDevicesInternal();
    if (dedupeKey) {
      const winSec = Math.max(60, Math.min(7 * 86400, Number(dedupeWindowSec || 86400)));
      const since = now - winSec * 1000;
      const priors = this.db.prepare(
        'SELECT id, suppressed_dnd, suppressed_muted, bark_json FROM notifications WHERE app_id = ? AND dedupe_key = ? AND created_at >= ? ORDER BY id DESC',
      ).all(appId, dedupeKey, since);
      const occupied = priors.find((r) => {
        if (r.suppressed_dnd || r.suppressed_muted) return false;
        if (devices.length === 0) return true;
        try {
          const arr = JSON.parse(r.bark_json || '[]');
          return Array.isArray(arr) && arr.some((b) => b && b.ok === true);
        } catch {
          return false;
        }
      });
      if (occupied) {
        return {
          id: occupied.id,
          app_id: appId,
          deduplicated: true,
          suppressed_dnd: false,
          suppressed_muted: false,
          bark: [],
          unread: this.getUnreadCount(),
        };
      }
    }

    const muted = Boolean(appRow.muted_until && Number(appRow.muted_until) > now);
    const dndSuppressed = !muted && isInDndWindow(this.getDnd(), new Date(now));

    let barkResults = [];
    if (!muted && !dndSuppressed && devices.length > 0) {
      barkResults = await deliverBarkAll(devices, {
        title: String(title || appRow.name),
        body: String(body || ''),
        level,
        url: url ? String(url) : '',
        group: appRow.name,
        icon: String(icon || appRow.icon_url || DEFAULT_HEARTH_ICON_URL),
      });
    }

    const info = this.db.prepare(`
      INSERT INTO notifications(app_id, title, body, level, dedupe_key, url, suppressed_dnd, suppressed_muted, bark_json, created_at, session_id, category)
      VALUES(?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      appId,
      String(title || appRow.name),
      String(body || ''),
      String(level || 'info'),
      String(dedupeKey || ''),
      String(url || ''),
      dndSuppressed ? 1 : 0,
      muted ? 1 : 0,
      JSON.stringify(barkResults),
      now,
      String(sessionId || ''),
      String(category || ''),
    );

    // Retain latest 500 notifications
    this.db.prepare(`
      DELETE FROM notifications WHERE id NOT IN (SELECT id FROM notifications ORDER BY id DESC LIMIT 500)
    `).run();

    const unread = this.getUnreadCount();
    const result = {
      id: Number(info.lastInsertRowid),
      app_id: appId,
      app_name: appRow.name,
      title: String(title || appRow.name),
      body: String(body || ''),
      level: String(level || 'info'),
      dedupe_key: String(dedupeKey || ''),
      deduplicated: false,
      category: String(category || ''),
      session_id: String(sessionId || ''),
      suppressed_dnd: dndSuppressed,
      suppressed_muted: muted,
      bark: barkResults,
      unread,
      created_at: now,
    };
    this.onEvent('notifications.changed', result);
    return result;
  }

  buildBootPayload(overrides = {}) {
    const apps = overrides.apps || this.listApps();
    const theme = this.getTheme();
    return {
      site: this.getSiteSettings(),
      apps,
      layout: this.getLayout(apps, theme),
      theme,
      ...(this.getSetting('theme.band_rows_notice', false) ? { theme_notice: 'band_rows' } : {}),
      unread: overrides.unread ?? this.getUnreadCount(),
      dnd: this.getDnd(),
      bark_devices: this.listBarkDevicesSafe(),
      local_base_url: this.getBaseUrl(),
    };
  }
}
