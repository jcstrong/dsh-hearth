// Formal Hearth HTTP + SSE adapter — "sync mode".
// Once connected, the formal Hearth holds the one set of everything: the app registry, the theme,
// the home screen name, quiet hours, the Bark devices and — unless the user chooses an independent
// layout for this panel — the board layout. Every read and write of those goes there; this plugin
// keeps only the last copy of each, for when the formal Hearth cannot be reached (then the board
// shows that copy and saves are refused, so no second set ever grows here).
// What stays this plugin's own is DSH-specific and exists nowhere else: the built-in Agent Watch
// (its card is laid over the formal board, at the end), the connection record, the formal notify
// keys hearth_notify sends under, and the independent layout when the user chose it.

import fs from 'node:fs';
import path from 'node:path';
import { randomBytes } from 'node:crypto';
import { monogramStyle } from './uikit.js';
import { renderTemplateHtml } from './template.js';

const FORMAL_LAYOUT = '/api/layouts/desktop-horizontal';
const FORMAL_SIZES = ['icon', 's', 'm', 'l', 'xl'];
/** How many columns a block of each size takes on a formal board (Hearth internal/uikit/sizes.go). */
const COLS_OF_SIZE = { icon: 1, s: 2, m: 4, l: 4, xl: 6 };
/** One widget page travels inline in a JSON body the formal server caps at 256KB. */
const MAX_INLINE_HTML = 240 * 1024;
/** How this panel's board relates to the formal one: the same board, or this panel's own arrangement. */
export const LAYOUT_MODES = ['follow', 'independent'];

/** The key of one block of an app on a formal board: "app:<id>" or "app:<id>#<8 of a-z0-9>". */
const formalAppKeyRe = (appId) => new RegExp(`^app:${appId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(#[a-z0-9]{8})?$`);
const FORMAL_SPACER_KEY = /^spacer:[A-Za-z0-9_-]{1,16}$/;

export function normalizeRemoteUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  let candidate = s;
  if (!/^https?:\/\//i.test(candidate)) candidate = `http://${candidate}`;
  const u = new URL(candidate);
  if (u.protocol !== 'http:' && u.protocol !== 'https:') {
    throw Object.assign(new Error('仅支持 http:// 或 https:// 地址'), { status: 400, code: 'invalid_url' });
  }
  return `${u.origin}${u.pathname.replace(/\/+$/, '')}`;
}

function resolveRemoteOpenUrl(app, remoteBaseUrl) {
  const remote = new URL(remoteBaseUrl);
  const secure = remote.protocol === 'https:';
  const host = remote.hostname.includes(':') ? `[${remote.hostname}]` : remote.hostname;
  if (app.kind === 'builtin') {
    return `${remoteBaseUrl}/apps/${encodeURIComponent(app.id)}/`;
  }
  if (secure && app.remote_url) return app.remote_url;
  if (!secure && app.lan_port) {
    let suffix = '/';
    if (app.url) {
      try {
        const u = new URL(app.url);
        suffix = `${u.pathname}${u.search}${u.hash}` || '/';
      } catch {}
    }
    return `http://${host}:${app.lan_port}${suffix}`;
  }
  return app.remote_url || app.url || app.local_url || '';
}

function parseFormalError(status, text) {
  let parsed = null;
  try { parsed = JSON.parse(text); } catch {}
  const errObj = (parsed && typeof parsed === 'object' && parsed.error && typeof parsed.error === 'object')
    ? parsed.error
    : parsed;
  const code = errObj?.code || `http_${status}`;
  const message = errObj?.message || text.trim().slice(0, 200) || `Formal Hearth HTTP ${status}`;
  const fix_hint = errObj?.fix_hint;
  return Object.assign(new Error(message), { status, code, fix_hint });
}

/** The formal UI service wraps every write as {status, change_id, result, warnings}; plain answers pass through. */
const unwrap = (res) => (res && typeof res === 'object' && 'result' in res && typeof res.status === 'string' ? res.result : res);
/** The formal center grades a notification the way Bark does; this plugin's names map onto that. */
const FORMAL_LEVELS = {
  passive: 'passive', active: 'active', timesensitive: 'timeSensitive', critical: 'critical',
  info: 'active', warn: 'timeSensitive', warning: 'timeSensitive', error: 'critical',
};

const pinned = (raw) => (Number.isInteger(raw?.x) && Number.isInteger(raw?.y) && raw.x >= 0 && raw.y >= 0 && raw.x <= 200 && raw.y <= 200
  ? { x: raw.x, y: raw.y }
  : {});

export class RemoteHearthAdapter {
  constructor({ localStore, broadcast, getLoopbackBaseUrl }) {
    this.localStore = localStore;
    this.broadcast = broadcast || (() => {});
    this.getLoopbackBaseUrl = getLoopbackBaseUrl || (() => '');
    this.sseAbort = null;
    this.sseReconnectTimer = null;
    this.disposed = false;
    this.stale = false;
    this.contexts = new Map();

    // Auto-start SSE relay if persisted state is already connected
    if (this.isConnected()) {
      this.startSseRelay();
    }
  }

  // ---- Connection ----

  getConnection() {
    const saved = this.localStore.getSetting('remote.connection', { mode: 'local', url: '' });
    const base = saved && saved.mode === 'remote' && saved.url
      ? {
        mode: 'remote',
        url: String(saved.url),
        host_name: String(saved.host_name || ''),
        version: String(saved.version || ''),
        connected_at: Number(saved.connected_at || 0),
      }
      : { mode: 'local', url: '', host_name: '', version: '', connected_at: 0 };
    // null until the user answers the question asked after the first sync.
    return { ...base, layout_mode: this.getLayoutMode() };
  }

  isConnected() {
    return this.getConnection().mode === 'remote';
  }

  getRemoteUrl() {
    return this.getConnection().url;
  }

  getLayoutMode() {
    const saved = this.localStore.getSetting('remote.layout_mode', null);
    return LAYOUT_MODES.includes(saved) ? saved : null;
  }

  /** The mode the board runs with: until the user chooses, the board follows the formal one. */
  effectiveLayoutMode() {
    return this.getLayoutMode() || 'follow';
  }

  followsFormalLayout() {
    return this.effectiveLayoutMode() === 'follow';
  }

  /**
   * Records the user's answer: the same board as the formal Hearth, or an independent arrangement
   * for this panel. An independent layout starts as a copy of the formal board at this moment;
   * from then on the two do not affect each other.
   */
  async setLayoutMode(mode) {
    if (!LAYOUT_MODES.includes(mode)) {
      throw Object.assign(new Error('layout_mode 只能是 follow（与正式版一致）或 independent（独立布局）'), { status: 400, code: 'invalid_layout_mode' });
    }
    if (!this.isConnected()) {
      throw Object.assign(new Error('未连接正式版'), { status: 400, code: 'not_connected' });
    }
    if (mode === 'independent') {
      // The board is independent from here on; the copy is its starting point. Should the copy
      // fail, the previous answer stands again.
      const previous = this.getLayoutMode();
      this.localStore.setSetting('remote.layout_mode', mode);
      try {
        await this.importFormalLayout();
      } catch (err) {
        this.localStore.setSetting('remote.layout_mode', previous);
        throw err;
      }
    } else {
      this.localStore.setSetting('remote.layout_mode', mode);
    }
    this.broadcast('layout.changed', { id: 'desktop-horizontal', layout_mode: mode });
    return this.getConnection();
  }

  async remoteFetch(method, subPath, body, { baseUrlOverride, timeoutMs = 8000, headers = {} } = {}) {
    const base = baseUrlOverride || this.getRemoteUrl();
    if (!base) throw Object.assign(new Error('Not connected to formal Hearth'), { status: 400, code: 'not_connected' });
    const target = `${base}${subPath.startsWith('/') ? subPath : `/${subPath}`}`;
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), timeoutMs);
    try {
      const resp = await fetch(target, {
        method,
        // Intentionally NO Origin / Sec-Fetch-Site headers so formal Hearth's guard.go allows Host-side writes
        headers: {
          ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
          Accept: 'application/json',
          ...headers,
        },
        body: body !== undefined ? JSON.stringify(body) : undefined,
        signal: ac.signal,
      });
      const text = await resp.text();
      if (!resp.ok) throw parseFormalError(resp.status, text);
      if (!text) return undefined;
      try { return JSON.parse(text); } catch { return text; }
    } catch (err) {
      if (err?.name === 'AbortError') {
        throw Object.assign(new Error(`连接正式版 Hearth 超时（${Math.round(timeoutMs / 1000)}s）`), { status: 504, code: 'remote_timeout' });
      }
      if (err?.status) throw err;
      throw Object.assign(new Error(`无法连接正式版 Hearth：${err?.message || err}`), { status: 502, code: 'remote_unreachable' });
    } finally {
      clearTimeout(timer);
    }
  }

  async probeRemote(rawUrl) {
    const url = normalizeRemoteUrl(rawUrl);
    if (!url) throw Object.assign(new Error('请填写正式版 Hearth 地址'), { status: 400, code: 'invalid_url' });
    const [ver, sys] = await Promise.all([
      this.remoteFetch('GET', '/api/version', undefined, { baseUrlOverride: url, timeoutMs: 5000 }).catch(() => null),
      this.remoteFetch('GET', '/api/system/info', undefined, { baseUrlOverride: url, timeoutMs: 5000 }).catch(() => null),
    ]);
    // Verify at least /healthz or /api/ui/apps responds so we know it's a real Hearth server
    if (!ver && !sys) {
      await this.remoteFetch('GET', '/api/ui/apps', undefined, { baseUrlOverride: url, timeoutMs: 5000 });
    }
    return {
      url,
      version: String(ver?.version || ver?.Version || ''),
      host_name: String(sys?.hostname || sys?.host || new URL(url).hostname),
    };
  }

  async connect(rawUrl) {
    const info = await this.probeRemote(rawUrl);
    const next = {
      mode: 'remote',
      url: info.url,
      host_name: info.host_name,
      version: info.version,
      connected_at: Date.now(),
    };
    this.localStore.setSetting('remote.connection', next);
    this.startSseRelay();
    // The sync: whatever was made in this plugin goes to the formal Hearth first, so both sides
    // start from the same set of apps. Idempotent — a reconnect only pushes what is still local.
    const sync = await this.pushLocalApps();
    this.broadcast('apps.changed', { mode: 'remote', sync });
    this.broadcast('notifications.changed', { mode: 'remote' });
    return { ...this.getConnection(), sync };
  }

  disconnect() {
    this.stopSseRelay();
    const next = { mode: 'local', url: '', host_name: '', version: '', connected_at: 0 };
    this.localStore.setSetting('remote.connection', next);
    this.stale = false;
    this.broadcast('apps.changed', { mode: 'local' });
    this.broadcast('notifications.changed', { mode: 'local' });
    return this.getConnection();
  }

  // ---- Upstream SSE Relay (Real-Time Bidirectional Sync) ----
  startSseRelay() {
    this.stopSseRelay();
    if (this.disposed || !this.isConnected()) return;
    let attempt = 0;

    const connectLoop = async () => {
      if (this.disposed || !this.isConnected()) return;
      const base = this.getRemoteUrl();
      if (!base) return;
      const ac = new AbortController();
      this.sseAbort = ac;
      try {
        const resp = await fetch(`${base}/api/events`, {
          headers: { Accept: 'text/event-stream' },
          signal: ac.signal,
        });
        if (!resp.ok || !resp.body) throw new Error(`SSE HTTP ${resp.status}`);
        attempt = 0;
        const reader = resp.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';
        let eventName = 'message';
        let dataLines = [];

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split(/\r?\n/);
          buffer = lines.pop() || '';
          for (const line of lines) {
            if (line === '') {
              if (dataLines.length > 0) {
                const rawData = dataLines.join('\n');
                let payload = {};
                try { payload = JSON.parse(rawData); } catch { payload = { raw: rawData }; }
                if (eventName !== 'ping') {
                  this.broadcast(eventName, payload);
                }
              }
              eventName = 'message';
              dataLines = [];
            } else if (line.startsWith('event:')) {
              eventName = line.slice(6).trim() || 'message';
            } else if (line.startsWith('data:')) {
              dataLines.push(line.slice(5).trim());
            }
          }
        }
      } catch {
        // Reconnect with bounded backoff unless aborted intentionally
      }
      if (!this.disposed && this.isConnected() && !ac.signal.aborted) {
        const delay = Math.min(15000, 1000 * (2 ** Math.min(attempt, 4)));
        attempt++;
        this.sseReconnectTimer = setTimeout(() => { void connectLoop(); }, delay);
      }
    };

    void connectLoop();
  }

  stopSseRelay() {
    if (this.sseReconnectTimer) {
      clearTimeout(this.sseReconnectTimer);
      this.sseReconnectTimer = null;
    }
    if (this.sseAbort) {
      try { this.sseAbort.abort(); } catch {}
      this.sseAbort = null;
    }
  }

  dispose() {
    this.disposed = true;
    this.stopSseRelay();
  }

  // ---- Reading the formal Hearth, with a last copy for when it cannot be reached ----

  cacheValue(key, value) {
    this.localStore.setSetting(`remote.cache.${key}`, { value, at: Date.now() });
  }

  cachedValue(key) {
    const cached = this.localStore.getSetting(`remote.cache.${key}`, null);
    return cached && typeof cached === 'object' && 'value' in cached ? cached.value : undefined;
  }

  /**
   * Reads one part of the formal Hearth. When it cannot be reached the last copy read is handed
   * back instead and `state.stale` is set, so the board can say so and refuse to save.
   */
  async cachedRead(key, fetcher, state) {
    try {
      const value = await fetcher();
      this.cacheValue(key, value);
      return value;
    } catch (err) {
      const cached = this.cachedValue(key);
      if (cached === undefined) throw err;
      state.stale = true;
      return cached;
    }
  }

  /**
   * The formal app list and board, or the last copy of them when the formal Hearth cannot be
   * reached (which sets `state.stale`).
   */
  async fetchFormalApps(state = { stale: false }) {
    const cached = this.localStore.getSetting('remote.apps_cache', null);
    try {
      const [apps, rawLayout] = await Promise.all([
        this.remoteFetch('GET', '/api/ui/apps'),
        this.remoteFetch('GET', FORMAL_LAYOUT).catch(() => null),
      ]);
      const out = { apps: Array.isArray(apps) ? apps : [], layout: rawLayout || cached?.layout || null };
      this.localStore.setSetting('remote.apps_cache', { ...out, at: Date.now() });
      return out;
    } catch (err) {
      if (!cached || !Array.isArray(cached.apps)) throw err;
      state.stale = true;
      return { apps: cached.apps, layout: cached.layout || null, stale: true };
    }
  }

  /** Where each app sits on the formal board, as the default size and order over here. */
  static placementsOf(rawLayout) {
    const sizeByApp = new Map();
    (Array.isArray(rawLayout?.items) ? rawLayout.items : []).forEach((it, idx) => {
      if (it && it.kind !== 'spacer' && it.app_id && !sizeByApp.has(it.app_id)) {
        sizeByApp.set(String(it.app_id), { size: FORMAL_SIZES.includes(it.size) ? it.size : 'icon', position: idx });
      }
    });
    return sizeByApp;
  }

  /**
   * A formal app in this plugin's shape, keeping everything the board needs to draw it exactly as
   * the formal Hearth does: the whole widget declaration (embed crop, page hosting, template), the
   * icon meta, the preview settings and the addresses.
   */
  mapApp(raw, placed) {
    const remoteBase = this.getRemoteUrl();
    const openUrl = resolveRemoteOpenUrl(raw, remoteBase);
    const id = String(raw.id);
    const widgets = (Array.isArray(raw.widgets) ? raw.widgets : []).map((w) => {
      const sizes = Array.isArray(w.sizes) ? w.sizes : [];
      const src = w.source === 'embed' || w.source === 'template' ? w.source : 'page';
      const decl = {
        name: String(w.name || 'main'),
        source: src,
        sizes,
        as_preview: src === 'page' && sizes.length === 0,
        refresh: Number(w.refresh || 0),
      };
      if (src === 'embed') decl.embed = w.embed || {};
      if (src === 'template') decl.template_data = w.template || {};
      if (src !== 'embed') decl.page = { hosting: w.page?.hosting || 'app', version: Number(w.page?.version || 0), entry: w.page?.entry || 'index.html' };
      return decl;
    });
    const icon = raw.icon && typeof raw.icon === 'object' ? raw.icon : null;
    const g = icon?.glyph;
    const mutedUntil = typeof raw.muted_until === 'number' ? raw.muted_until : null;
    const iconSrc = icon?.type === 'image' && icon.src ? icon.src : '';
    return {
      id,
      name: String(raw.name || id),
      description: String(raw.description || ''),
      workdir: String(raw.workdir || ''),
      kind: String(raw.kind || 'service'),
      source: String(raw.source || ''),
      origin: 'formal',
      local_only: false,
      size: placed?.size || 'm',
      position: placed?.position ?? 0,
      url: openUrl,
      local_url: openUrl,
      // The formal Hearth's own addresses, which its embed and open rules rewrite from.
      formal: {
        local_url: String(raw.local_url || ''),
        remote_url: String(raw.remote_url || ''),
        alt_urls: Array.isArray(raw.alt_urls) ? raw.alt_urls : [],
        lan_port: Number(raw.lan_port || 0),
        url: String(raw.url || ''),
        kind: String(raw.kind || 'service'),
        health: String(raw.health || 'unknown'),
      },
      icon,
      ...(raw.kind === 'link' ? { external_url: String(raw.url || '') } : {}),
      ...(iconSrc ? { icon_url: iconSrc.startsWith('/') ? `${remoteBase}${iconSrc}` : iconSrc } : {}),
      widgets,
      integrations: [],
      preview_url: String(raw.preview_url || ''),
      preview_orientation: String(raw.preview_orientation || 'auto'),
      notify_note: String(raw.notify_note || ''),
      notify_configured: true,
      notify_key_hint: '',
      muted_until: mutedUntil,
      glyph: g?.light && g?.dark
        ? { bgLight: g.light.bg, fgLight: g.light.fg, bgDark: g.dark.bg, fgDark: g.dark.fg }
        : monogramStyle(id),
      created_at: 0,
      updated_at: 0,
    };
  }

  mapApps(rawApps, rawLayout) {
    const sizeByApp = RemoteHearthAdapter.placementsOf(rawLayout);
    return (Array.isArray(rawApps) ? rawApps : []).map((raw, idx) => {
      const mapped = this.mapApp(raw, sizeByApp.get(String(raw.id)));
      if (!sizeByApp.has(mapped.id)) mapped.position = (rawLayout?.items?.length || 0) + idx;
      return mapped;
    });
  }

  /** The shared registry with the DSH-only built-ins after it, from one read of the formal Hearth. */
  boardApps(fetched) {
    return [...this.mapApps(fetched.apps, fetched.layout), ...this.localStore.listLocalOnlyApps()];
  }

  /** The apps on the board while connected: the shared registry plus the DSH-only built-ins. */
  async listApps(state = { stale: false }) {
    return this.boardApps(await this.fetchFormalApps(state));
  }

  /** One app; a DSH-only built-in as it is stored here, else the formal app with its full archive. */
  async getApp(id) {
    const own = this.localStore.getApp(id);
    if (own?.local_only) return own;
    const ctx = await this.remoteFetch('GET', `/api/apps/${encodeURIComponent(id)}/context`).catch(() => null);
    const raw = ctx?.app;
    if (!raw) {
      const all = await this.listApps();
      return all.find((a) => a.id === id) || null;
    }
    this.contexts.set(id, ctx);
    const app = this.mapApp(raw, null);
    app.workdir = String(ctx.workdir || raw.workdir || '');
    app.integrations = (Array.isArray(ctx.integrations) ? ctx.integrations : []).map((it) => ({
      name: String(it.name || ''),
      kind: String(it.kind || 'api'),
      base_url: String(it.url || ''),
      auth_header: String(it.auth_name || 'Authorization'),
      auth_prefix: it.auth_kind === 'query' ? '' : 'Bearer ',
      note: String(it.note || ''),
      key_set: Boolean(it.key_hint),
      key_hint: String(it.key_hint || ''),
    }));
    app.notify_key_hint = String(ctx.notify?.key_hint || '');
    return app;
  }

  // ---- Theme, home screen name, quiet hours, Bark devices: the formal Hearth's ----

  getTheme(state = { stale: false }) {
    return this.cachedRead('theme', () => this.remoteFetch('GET', '/api/theme'), state);
  }

  async updateTheme(patch = {}) {
    const theme = unwrap(await this.remoteFetch('PUT', '/api/theme', patch));
    this.cacheValue('theme', theme);
    return theme;
  }

  /** The theme the board runs with right now, for the pages this plugin itself serves (sync). */
  getActiveTheme() {
    return this.isConnected() ? (this.cachedValue('theme') ?? null) : null;
  }

  /** The formal home screen name; unset there, the formal Hearth shows its host name. */
  async getSiteSettings(state = { stale: false }) {
    const raw = await this.cachedRead('settings', () => this.remoteFetch('GET', '/api/settings'), state);
    return { name: String(raw?.display_name || raw?.hostname || 'Hearth') };
  }

  async updateSiteSettings(patch = {}) {
    if (typeof patch.name !== 'string') return this.getSiteSettings();
    // The formal Hearth caps the name at 40 characters.
    const name = patch.name.trim().slice(0, 40);
    const raw = unwrap(await this.remoteFetch('PUT', '/api/settings', { display_name: name }));
    this.cacheValue('settings', raw);
    return { name: String(raw?.display_name || raw?.hostname || 'Hearth') };
  }

  getDnd(state = { stale: false }) {
    return this.cachedRead('dnd', () => this.remoteFetch('GET', '/api/notify/dnd'), state);
  }

  async setDnd(input = {}) {
    const out = await this.remoteFetch('PUT', '/api/notify/dnd', {
      enabled: Boolean(input.enabled),
      windows: Array.isArray(input.windows) ? input.windows : [],
    });
    this.cacheValue('dnd', out);
    return out;
  }

  async listBarkDevices(state = { stale: false }) {
    const list = await this.cachedRead('bark_devices', () => this.remoteFetch('GET', '/api/notify/devices'), state);
    return Array.isArray(list) ? list : [];
  }

  async addBarkDevice(input = {}) {
    return this.remoteFetch('POST', '/api/notify/devices', {
      name: String(input.name || ''),
      key: String(input.key || ''),
      server: String(input.server || ''),
    });
  }

  async removeBarkDevice(name) {
    await this.remoteFetch('DELETE', `/api/notify/devices/${encodeURIComponent(name)}`);
    return { deleted: true };
  }

  /** The formal center answers a device test as {device, status, error}; the board reads {device, ok, error}. */
  async testBark(deviceName) {
    const sub = deviceName ? `/api/notify/devices/${encodeURIComponent(deviceName)}/test` : '/api/notify/devices/test';
    const out = await this.remoteFetch('POST', sub, {});
    return (Array.isArray(out) ? out : [out]).filter(Boolean).map((d) => ({
      device: String(d.device || deviceName || ''),
      ok: d.status === 'ok' || d.ok === true,
      error: d.error || '',
    }));
  }

  // ---- The board layout ----

  /**
   * Everything the board boots with while connected: the shared registry, the layout in the
   * chosen mode, the formal theme, name, quiet hours and Bark devices, and the unread count of
   * both notification centers.
   */
  async buildBootPayload() {
    const state = { stale: false };
    const fetched = await this.fetchFormalApps(state);
    const apps = this.boardApps(fetched);
    const [theme, site, dnd, barkDevices] = await Promise.all([
      this.getTheme(state),
      this.getSiteSettings(state),
      this.getDnd(state),
      this.listBarkDevices(state),
    ]);
    const layout = this.boardLayout(fetched, apps, theme);
    const recent = await this.remoteFetch('GET', '/api/notifications/recent?limit=50').catch(() => null);
    this.stale = state.stale;
    return {
      site,
      apps,
      layout,
      theme,
      unread: Number(recent?.unread || 0) + this.localStore.getUnreadCount(),
      dnd,
      bark_devices: barkDevices,
      local_base_url: this.localStore.getBaseUrl(),
      remote: { ...this.getConnection(), stale: state.stale, sync_report: this.localStore.getSetting('remote.sync_report', null) },
    };
  }

  /** The layout for one read of the formal Hearth: the formal board with the built-ins over it, or this panel's own. */
  boardLayout(fetched, apps, theme) {
    if (!this.followsFormalLayout()) {
      return this.localStore.getLayout(apps, theme || this.localStore.getTheme());
    }
    if (!fetched.layout) {
      throw Object.assign(new Error('无法读取正式版布局'), { status: 502, code: 'remote_unreachable' });
    }
    return this.mergeOverlay(fetched.layout, apps);
  }

  async getLayout() {
    const state = { stale: false };
    const fetched = await this.fetchFormalApps(state);
    const theme = await this.getTheme(state);
    this.stale = state.stale;
    return this.boardLayout(fetched, this.boardApps(fetched), theme);
  }

  /** How the DSH-only built-ins sit on this panel's board while it follows the formal one. */
  getLocalOverlay() {
    const saved = this.localStore.getSetting('remote.local_overlay', null);
    const items = {};
    for (const [id, size] of Object.entries(saved?.items || {})) {
      if (FORMAL_SIZES.includes(size)) items[id] = size;
    }
    const hidden = Array.isArray(saved?.hidden) ? saved.hidden.filter((id) => typeof id === 'string') : [];
    return { items, hidden };
  }

  /**
   * The formal board as this panel draws it. The formal Hearth drops every item whose app it does
   * not know, so the DSH-only built-ins cannot live in its layout: they are laid over it here, at
   * the end, with the size and visibility they were last given on this panel.
   */
  mergeOverlay(formalLayout, apps) {
    const overlay = this.getLocalOverlay();
    const own = apps.filter((a) => a.local_only);
    const ownIds = new Set(own.map((a) => a.id));
    const items = (Array.isArray(formalLayout?.items) ? formalLayout.items : [])
      .filter((it) => it && it.key && !(it.kind === 'app' && ownIds.has(String(it.app_id))))
      .map((it) => this.normalizeItem(it));
    const hidden = (Array.isArray(formalLayout?.hidden) ? formalLayout.hidden : [])
      .map(String)
      .filter((id) => !ownIds.has(id));
    // A board of pinned blocks stays exactly where it is: the built-in is pinned after its right
    // edge, in the first row. A board left to flow takes the built-in as its last flowing block.
    const pinnedBoard = items.some((it) => it.x !== undefined);
    const rightEdge = items.reduce((far, it) => Math.max(far, (it.x ?? 0) + (COLS_OF_SIZE[it.size] || 1)), 0);
    for (const a of own) {
      if (overlay.hidden.includes(a.id)) hidden.push(a.id);
      else {
        const size = overlay.items[a.id] || (FORMAL_SIZES.includes(a.size) ? a.size : 'icon');
        items.push({ key: `app:${a.id}`, kind: 'app', app_id: a.id, size, ...(pinnedBoard ? { x: rightEdge, y: 0 } : {}) });
      }
    }
    const grid = formalLayout?.grid && typeof formalLayout.grid === 'object' ? formalLayout.grid : {};
    return {
      id: 'desktop-horizontal',
      flow: 'horizontal',
      version: Number(formalLayout?.version || 0),
      grid: { cols: Number(grid.cols) || 12, band_rows: Number(grid.band_rows) || 6 },
      items,
      hidden,
    };
  }

  /** One layout item with just the fields the board and the formal Hearth share. */
  normalizeItem(raw) {
    const kind = raw.kind === 'spacer' ? 'spacer' : 'app';
    const size = FORMAL_SIZES.includes(raw.size) ? raw.size : 'icon';
    if (kind === 'spacer') return { key: String(raw.key), kind, size: size === 's' ? 's' : 'icon', ...pinned(raw) };
    const appId = String(raw.app_id || '');
    return appId ? { key: String(raw.key), kind, app_id: appId, size, ...pinned(raw) } : null;
  }

  /**
   * Saves the board. Following the formal Hearth, the built-ins' size and visibility stay here
   * and everything else is written to the formal board as it is — so every screen that shows it
   * changes with this one. A save based on a board the formal Hearth has moved on from is refused
   * there (409 layout_conflict) and the board reloads.
   */
  async saveLayout(input = {}, state = { stale: false }) {
    const fetched = await this.fetchFormalApps(state);
    const apps = this.boardApps(fetched);
    if (!this.followsFormalLayout()) {
      return this.localStore.saveLayout(input, apps);
    }
    if (state.stale) {
      throw Object.assign(new Error('正式版当前不可达，布局没有保存；恢复后可再试'), { status: 502, code: 'remote_unreachable' });
    }
    const items = Array.isArray(input.items) ? input.items : [];
    const hidden = Array.isArray(input.hidden) ? input.hidden.map(String) : [];
    const ownIds = new Set(apps.filter((a) => a.local_only).map((a) => a.id));
    const overlay = { items: {}, hidden: [] };
    for (const a of apps.filter((x) => x.local_only)) {
      const it = items.find((x) => x && x.kind === 'app' && x.app_id === a.id);
      if (it) overlay.items[a.id] = FORMAL_SIZES.includes(it.size) ? it.size : 'icon';
      else overlay.hidden.push(a.id);
    }
    const saved = unwrap(await this.remoteFetch('PUT', FORMAL_LAYOUT, {
      base_version: Number(input.base_version) || 0,
      items: this.toFormalItems(items.filter((it) => it && !(it.kind === 'app' && ownIds.has(String(it.app_id))))),
      hidden: hidden.filter((id) => !ownIds.has(id)),
    }));
    this.localStore.setSetting('remote.local_overlay', overlay);
    const cached = this.localStore.getSetting('remote.apps_cache', null);
    if (cached) this.localStore.setSetting('remote.apps_cache', { ...cached, layout: saved, at: Date.now() });
    return this.mergeOverlay(saved, apps);
  }

  /**
   * The board's items as the formal Hearth accepts them: unique keys, a spacer keyed
   * "spacer:<chars>", a block keyed "app:<id>" or "app:<id>#<8 of a-z0-9>" (a second block of an
   * app gets a fresh conforming key), and pinned coordinates only where both are set.
   */
  toFormalItems(items) {
    const out = [];
    const seen = new Set();
    const untaken = (base) => {
      let key = base;
      while (seen.has(key)) key = `${base}-${randomBytes(3).toString('hex')}`;
      return key;
    };
    for (const raw of items) {
      if (!raw || typeof raw !== 'object') continue;
      if (raw.kind === 'spacer') {
        let key = String(raw.key || '').trim();
        if (!FORMAL_SPACER_KEY.test(key) || seen.has(key)) key = untaken(`spacer:${randomBytes(4).toString('hex')}`);
        seen.add(key);
        out.push({ key, kind: 'spacer', size: raw.size === 's' ? 's' : 'icon', ...pinned(raw) });
        continue;
      }
      const appId = String(raw.app_id || '').trim();
      if (!appId) continue;
      let key = String(raw.key || '').trim();
      if (!formalAppKeyRe(appId).test(key) || seen.has(key)) key = this.freshInstanceKey(appId, seen);
      seen.add(key);
      out.push({ key, kind: 'app', app_id: appId, size: FORMAL_SIZES.includes(raw.size) ? raw.size : 'icon', ...pinned(raw) });
    }
    return out;
  }

  /** "app:<id>" while no item uses it, else "app:<id>#" plus 8 of a-z0-9 that no item uses. */
  freshInstanceKey(appId, seen) {
    if (!seen.has(`app:${appId}`)) return `app:${appId}`;
    for (;;) {
      const key = `app:${appId}#${randomBytes(4).toString('hex')}`;
      if (!seen.has(key)) return key;
    }
  }

  /**
   * Copies the formal board over this plugin's own, once; from then on the two are independent.
   * The starting point of an independent layout, and of a fresh start any time after that; a
   * board that follows the formal one has nothing to copy.
   */
  async importFormalLayout() {
    if (this.followsFormalLayout()) {
      throw Object.assign(new Error('布局与正式版一致，无需复制；改用独立布局后可以正式版布局为起点'), { status: 400, code: 'layout_follows_formal' });
    }
    const state = { stale: false };
    const { apps, layout } = await this.fetchFormalApps(state);
    if (!layout) {
      throw Object.assign(new Error('无法读取正式版布局'), { status: 502, code: 'remote_unreachable' });
    }
    const merged = this.boardApps({ apps, layout });
    const known = new Set(merged.map((a) => a.id));
    const imported = (Array.isArray(layout.items) ? layout.items : [])
      .filter((it) => it && (it.kind === 'spacer' ? FORMAL_SPACER_KEY.test(String(it.key)) : known.has(String(it.app_id))))
      .map((it) => this.normalizeItem(it))
      .filter(Boolean);
    // The DSH-only built-ins are not on the formal board; they stay on this one, after the rest,
    // each with the size and visibility it has on this panel right now.
    const placed = new Set(imported.filter((it) => it.kind === 'app').map((it) => it.app_id));
    const current = this.localStore.getLayout(merged);
    for (const a of this.localStore.listLocalOnlyApps()) {
      if (placed.has(a.id)) continue;
      const it = current.items.find((x) => x.kind === 'app' && x.app_id === a.id);
      if (it) imported.push({ key: it.key, kind: 'app', app_id: a.id, size: it.size });
    }
    return this.localStore.saveLayout(
      { items: imported, hidden: (Array.isArray(layout.hidden) ? layout.hidden : []).filter((h) => known.has(String(h))) },
      merged,
    );
  }

  // ---- The first sync: this plugin's apps go to the formal Hearth, at the end of its board ----

  async pushLocalApps() {
    const report = { pushed: [], kept: [], failed: [], keys: [] };
    let formal;
    try {
      formal = await this.fetchFormalApps();
    } catch (err) {
      report.failed.push({ id: '*', reason: err?.message || String(err) });
      return report;
    }
    if (formal.stale) {
      report.failed.push({ id: '*', reason: '正式版当前不可达，本机应用尚未上传' });
      return report;
    }
    const remoteIds = new Set(formal.apps.map((a) => String(a.id)));
    for (const app of this.localStore.listSyncApps()) {
      if (app.origin === 'formal') continue;
      if (remoteIds.has(app.id)) {
        // Both sides made an app with this id: the formal one stands, as the shared registry's.
        this.localStore.markAppOrigin(app.id, 'formal');
        report.kept.push(app.id);
        continue;
      }
      try {
        const out = await this.pushApp(app);
        this.localStore.markAppOrigin(app.id, 'formal');
        report.pushed.push(app.id);
        if (out.notify_key) report.keys.push({ id: app.id, name: app.name, notify_key: out.notify_key });
        for (const note of out.notes) report.failed.push({ id: app.id, reason: note });
      } catch (err) {
        report.failed.push({ id: app.id, reason: err?.message || String(err) });
      }
    }
    // Kept for the settings page, which shows what happened and the keys — once.
    if (report.pushed.length > 0 || report.failed.length > 0) {
      this.localStore.setSetting('remote.sync_report', { ...report, at: Date.now() });
    }
    return report;
  }

  /**
   * An integration of this plugin as the formal Hearth declares one: the same data source, with
   * the secret it holds, so the cards keep reading through the formal Hearth's proxy.
   */
  toFormalIntegration(decl) {
    const name = String(decl.name || '').trim().slice(0, 40);
    const note = String(decl.note || '').trim().slice(0, 200);
    const kind = String(decl.kind || 'api');
    if (kind === 'cli' || kind === 'local') {
      return { name, kind, target: String(decl.base_url || '').trim().slice(0, 500), note };
    }
    const out = { name, kind: 'api', url: String(decl.base_url || '').trim(), note };
    const header = String(decl.auth_header || 'Authorization').trim() || 'Authorization';
    const prefix = decl.auth_prefix !== undefined ? String(decl.auth_prefix) : 'Bearer ';
    if (decl.secret) {
      if (prefix === '') {
        out.auth_kind = 'query';
        out.auth_name = header;
      } else if (header.toLowerCase() === 'authorization' && prefix === 'Bearer ') {
        out.auth_kind = 'bearer';
      } else {
        out.auth_kind = 'header';
        out.auth_name = header;
      }
      out.key = String(decl.secret);
    }
    return out;
  }

  async pushIntegrations(formalId, localId) {
    const list = this.localStore.listIntegrationsWithSecrets(localId).map((d) => this.toFormalIntegration(d));
    if (list.length === 0) return;
    await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(formalId)}/meta`, { integrations: list });
  }

  /**
   * Publishes an app of this plugin on the formal Hearth over HTTP, with everything that was
   * configured for it here. A link goes as a link; a page this plugin hosts goes as a link to its
   * local address with its pages as Hearth-hosted widgets, so the formal board can draw its cards
   * and preview everywhere. A template card, which the formal Hearth only knows as a live-data
   * template, is sent as the page it renders to. Its data sources go with their secrets, the
   * formal notify key replaces the local one, and the app takes its place at the end of the
   * formal board with the card size it has here.
   */
  async pushApp(app, { place = true } = {}) {
    const loopback = this.getLoopbackBaseUrl();
    const isLink = app.kind === 'link';
    const url = isLink ? String(app.external_url || '') : `${loopback}/apps/${encodeURIComponent(app.id)}/`;
    if (!url) throw Object.assign(new Error('应用没有可打开的地址'), { code: 'no_url' });
    const hostedNote = '由 DSH Hearth 插件托管，仅在运行 DSH 的电脑上可打开';
    const description = isLink ? app.description : [app.description, hostedNote].filter(Boolean).join(' · ');
    const res = await this.remoteFetch('POST', '/api/apps/link', {
      name: app.name,
      url,
      description,
      ...(app.icon_url ? { icon: app.icon_url } : {}),
    });
    const created = unwrap(res);
    const id = String(created?.id || app.id);
    const notes = [];

    const meta = {};
    if (app.notify_note) meta.notify_note = String(app.notify_note);
    if (/^(https?:\/\/|\/w\/)/.test(app.preview_url || '')) meta.preview_url = app.preview_url;
    if (Object.keys(meta).length > 0) {
      await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(id)}/meta`, meta).catch(() => {});
    }

    const widgets = [];
    for (const w of app.widgets || []) {
      if (w.as_preview) continue;
      try {
        widgets.push({ name: w.name, ...(await this.pushWidget(id, app, w)) });
      } catch (err) {
        const reason = err?.message || String(err);
        widgets.push({ name: w.name, skipped: reason });
        notes.push(`组件「${w.name}」未上传：${reason}`);
      }
    }
    // A page this plugin hosts with no preview of its own is previewed as its whole page; a link
    // has no page to preview.
    if (app.kind !== 'link' && !(app.widgets || []).some((w) => w.as_preview)) {
      try {
        widgets.push({ name: 'preview', ...(await this.pushWidget(id, app, { name: 'preview', source: 'page', as_preview: true })) });
      } catch (err) {
        const reason = err?.message || String(err);
        widgets.push({ name: 'preview', skipped: reason });
        notes.push(`预览页未上传：${reason}`);
      }
    }

    // The data sources, with the secrets the cards read through the formal Hearth's proxy.
    try {
      await this.pushIntegrations(id, app.id);
    } catch (err) {
      notes.push(`数据源未上传：${err?.message || String(err)}`);
    }

    // Its place on the formal board: the end, with the card size it has here.
    if (place) {
      try {
        await this.remoteFetch('POST', `${FORMAL_LAYOUT}/ops`, { op: 'place', app_id: id, size: app.size || 'icon' });
      } catch (err) {
        notes.push(`未排入正式版主屏：${err?.message || String(err)}`);
      }
    }

    let notifyKey = '';
    try {
      const key = unwrap(await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-key`, {}));
      notifyKey = String(key?.notify_key || '');
      if (notifyKey) this.localStore.setFormalNotifyKey(app.id, notifyKey);
      this.localStore.clearLocalNotifyKey(app.id);
    } catch {}

    return { id, notify_key: notifyKey, widgets, notes };
  }

  async pushWidget(formalId, app, widget) {
    let html = '';
    if (widget.source === 'template') {
      html = renderTemplateHtml(app, widget, 'm', '/w/_kit/kit.css?mode=light');
    } else {
      const file = path.join(this.localStore.widgetsRoot, app.id, `${widget.name}.html`);
      html = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
      if (!html && widget.as_preview) {
        const index = path.join(this.localStore.appsRoot, app.id, 'index.html');
        html = fs.existsSync(index) ? fs.readFileSync(index, 'utf8') : '';
      }
    }
    if (!html) throw new Error('组件页面文件不存在');
    if (html.length > MAX_INLINE_HTML) throw new Error('页面超过 256KB，正式版接口无法接收');
    const body = {
      source: 'page',
      hosting: 'hearth',
      sizes: widget.as_preview ? [] : (Array.isArray(widget.sizes) ? widget.sizes : ['m']),
      refresh: Number(widget.refresh || 0),
      html,
      ...(widget.as_preview ? { as_preview: true } : {}),
    };
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(formalId)}/widgets/${encodeURIComponent(widget.name)}`, body);
    const saved = unwrap(res);
    return { ok: true, version: Number(saved?.widgets?.find((w) => w.name === widget.name)?.page?.version || 0) || undefined };
  }

  // ---- Apps on the shared registry ----

  /** A page built for this plugin while connected: hosted here, then pushed to the formal Hearth. */
  async publishAndPush(input = {}) {
    const local = this.localStore.publishApp(input);
    const pushed = await this.pushApp(local.app);
    return { app: { ...local.app, origin: 'formal' }, pushed, ...(pushed.notify_key ? { notify_key: pushed.notify_key } : {}) };
  }

  async addLinkApp(input = {}) {
    const res = await this.remoteFetch('POST', '/api/apps/link', {
      name: String(input.name || '').trim(),
      url: String(input.url || '').trim(),
      description: String(input.description || ''),
      workdir: String(input.workdir || ''),
    });
    const app = this.mapApp(unwrap(res), null);
    if (input.size && input.size !== 'icon') {
      await this.remoteFetch('POST', `${FORMAL_LAYOUT}/ops`, {
        op: 'place',
        app_id: app.id,
        size: input.size,
      }).catch(() => {});
    }
    return { app };
  }

  async updateAppMeta(id, patch = {}) {
    const metaPatch = {};
    if (patch.name !== undefined) metaPatch.name = patch.name;
    if (patch.description !== undefined) metaPatch.description = patch.description;
    if (patch.notify_note !== undefined) metaPatch.notify_note = patch.notify_note;
    if (patch.preview_url !== undefined) metaPatch.preview_url = patch.preview_url;
    if (patch.external_url !== undefined) metaPatch.url = patch.external_url;

    let res = null;
    if (Object.keys(metaPatch).length > 0) {
      res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(id)}/meta`, metaPatch);
    }
    if (patch.size && FORMAL_SIZES.includes(patch.size)) {
      await this.remoteFetch('POST', `${FORMAL_LAYOUT}/ops`, {
        op: 'place',
        app_id: id,
        size: patch.size,
      }).catch(() => {});
    }
    return res ? this.mapApp(unwrap(res), null) : (await this.getApp(id));
  }

  async deleteApp(id) {
    await this.remoteFetch('DELETE', `/api/apps/${encodeURIComponent(id)}`);
    // An app this plugin pushed still has its local row and files; they go with it.
    if (this.localStore.getApp(id)) this.localStore.deleteApp(id);
    return true;
  }

  async muteApp(id, until) {
    const res = await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/mute`, { until: until ?? null });
    return this.mapApp(unwrap(res), null);
  }

  /** Rotates the app's key on the formal Hearth and keeps the new one host-side for hearth_notify. */
  async rotateNotifyKey(id) {
    const res = unwrap(await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-key`, {}));
    const notifyKey = String(res?.notify_key || '');
    if (notifyKey) this.localStore.setFormalNotifyKey(id, notifyKey);
    return { notify_key: notifyKey, key_hint: String(res?.key_hint || '') };
  }

  async testAppNotify(id) {
    return this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-test`, {});
  }

  /**
   * Sends a notification to the formal Hearth's center for an app, with the key this plugin holds
   * for it. The formal server never hands out a key it already issued, so an app it has not
   * learned a key for needs one rotation first (the app's page in settings).
   */
  async sendFormalNotify(appId, payload = {}) {
    const held = this.localStore.getFormalNotifyKey(appId);
    if (!held?.key) {
      throw Object.assign(new Error(`插件尚未持有「${appId}」在正式版的通知密钥`), {
        status: 412,
        code: 'formal_key_missing',
        fix_hint: '在 Hearth 设置 › 该应用 › 轮换正式版通知密钥（旧密钥随即作废），之后再发送。',
      });
    }
    return this.remoteFetch('POST', '/api/notify', {
      ...payload,
      level: FORMAL_LEVELS[String(payload.level || '').toLowerCase()] || 'active',
    }, { headers: { Authorization: `Bearer ${held.key}` } });
  }

  async upsertWidget(appId, input = {}) {
    return (await this.writeWidget(appId, input)).app;
  }

  /**
   * Writes one widget on the formal Hearth and hands back the whole write:
   * the app as it stands, and what the formal side said about the write — its
   * status (applied or dry_run), the change id, the preview address and the
   * lint warnings a page upload is checked with. With `dry_run` the page is
   * linted and installed temporarily and nothing is written.
   */
  async writeWidget(appId, input = {}) {
    const wName = String(input.name || (input.as_preview ? 'preview' : 'main'));
    const isTemplate = input.source === 'template' && !input.html;
    // A template without a live data source is this plugin's kind of card; the formal Hearth only
    // hosts it as a page, so it is sent as the page it renders to.
    const html = isTemplate
      ? renderTemplateHtml({ id: appId, name: appId }, { template_data: input.template_data || {} }, 'm', '/w/_kit/kit.css?mode=light')
      : String(input.html || '');
    const body = {
      source: isTemplate && input.template_data?.data_url ? 'template' : 'page',
      sizes: input.as_preview ? [] : (Array.isArray(input.sizes) ? input.sizes : ['m']),
      refresh: Number(input.refresh || 0),
      ...(isTemplate && input.template_data?.data_url
        ? { template: input.template_data }
        : { hosting: 'hearth', html }),
      ...(input.place_size ? { place_size: input.place_size, place_layout: 'desktop-horizontal' } : {}),
      ...(input.as_preview ? { as_preview: true } : {}),
      ...(input.dry_run ? { dry_run: true } : {}),
    };
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/widgets/${encodeURIComponent(wName)}`, body);
    const out = unwrap(res);
    const wrote = res && typeof res === 'object' && typeof res.status === 'string' ? res : {};
    return {
      app: this.mapApp(out, null),
      status: wrote.status || 'applied',
      change_id: wrote.change_id || '',
      preview_url: wrote.preview_url || '',
      warnings: Array.isArray(wrote.warnings) ? wrote.warnings.slice() : [],
    };
  }

  async removeWidget(appId, wName) {
    const res = await this.remoteFetch('DELETE', `/api/apps/${encodeURIComponent(appId)}/widgets/${encodeURIComponent(wName)}`);
    return this.mapApp(unwrap(res), null);
  }

  async upsertIntegration(appId, input = {}) {
    const app = await this.getApp(appId);
    if (!app) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const name = String(input.name || '').trim();
    const nextList = this.declaredIntegrations(appId).filter((x) => x.name !== name);
    nextList.push({
      name,
      kind: String(input.kind || 'api'),
      url: String(input.base_url || ''),
      note: String(input.note || ''),
      ...(input.secret ? { auth_kind: 'bearer', key: String(input.secret) } : {}),
    });
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/meta`, { integrations: nextList });
    const mapped = this.mapApp(unwrap(res), null);
    return mapped.integrations.find((x) => x.name === name) || { name, key_set: Boolean(input.secret), key_hint: '' };
  }

  async deleteIntegration(appId, name) {
    const app = await this.getApp(appId);
    if (!app) return false;
    const nextList = this.declaredIntegrations(appId).filter((x) => x.name !== name);
    await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/meta`, { integrations: nextList });
    return true;
  }

  /**
   * The app's integrations as a meta write takes them back: every declaration field but the
   * read-only key hint, so a secret already held for one keeps guarding the same declaration.
   */
  declaredIntegrations(appId) {
    const ctx = this.contexts.get(appId);
    return (Array.isArray(ctx?.integrations) ? ctx.integrations : []).map(({ key_hint, key, clear_key, ...decl }) => ({ ...decl }));
  }

  // ---- Notifications: the formal center, plus the DSH-only built-ins' own ----

  async listRecentNotifications(limit = 50) {
    const raw = await this.remoteFetch('GET', `/api/notifications/recent?limit=${limit}`).catch(() => null);
    const seenUpTo = Number(raw?.seen_up_to || 0);
    const items = (Array.isArray(raw?.items) ? raw.items : []).map((n) => ({
      id: Number(n.id),
      app_id: String(n.app_id || ''),
      app_name: String(n.app_name || n.app_id || ''),
      title: String(n.title || ''),
      body: String(n.body || ''),
      level: String(n.level || 'info'),
      dedupe_key: String(n.dedupe_key || ''),
      url: String(n.url || ''),
      suppressed_dnd: Boolean(n.suppressed_dnd),
      suppressed_muted: Boolean(n.suppressed_muted),
      bark: Array.isArray(n.deliveries)
        ? n.deliveries.filter((d) => d.outlet === 'bark').map((d) => ({ device: d.target || 'Bark', ok: d.status === 'sent', error: d.error }))
        : (Array.isArray(n.bark) ? n.bark : []),
      unread: Number(n.id) > seenUpTo,
      created_at: typeof n.created_at === 'number' ? n.created_at : (Date.parse(n.created_at) || Date.now()),
      origin: 'formal',
    }));
    const ownIds = new Set(this.localStore.listLocalOnlyApps().map((a) => a.id));
    const own = this.localStore.listRecentNotifications(limit).items
      .filter((n) => ownIds.has(n.app_id))
      // The two centers number their rows independently: the local ones go negative so the
      // board's "seen up to" watermark, taken over the merged list, stays the formal one's.
      .map((n) => ({ ...n, id: -Math.abs(Number(n.id) || 0), origin: 'local' }));
    return {
      items: [...own, ...items].sort((a, b) => b.created_at - a.created_at).slice(0, limit),
      unread: Number(raw?.unread || 0) + own.filter((n) => n.unread).length,
      seen_up_to: seenUpTo,
    };
  }

  async markNotificationsSeen(upToId) {
    const out = await this.remoteFetch('POST', '/api/notifications/seen', { up_to_id: Math.max(0, Number(upToId) || 0) }).catch(() => null);
    for (const a of this.localStore.listLocalOnlyApps()) {
      this.localStore.markNotificationsRead({ app_id: a.id });
    }
    return out || { seen_up_to: upToId || 0 };
  }

  // Proxy raw HTTP requests from the local loopback server to the formal Hearth (for /w/*, /icon, /proxy/*, /apps/*, /api/notify)
  async proxyLoopbackRequest(req, res, pathname, search) {
    const base = this.getRemoteUrl();
    const target = `${base}${pathname}${search || ''}`;
    const headers = {};
    for (const h of ['accept', 'content-type', 'authorization', 'if-none-match']) {
      if (req.headers[h]) headers[h] = req.headers[h];
    }
    // Only a sandboxed widget frame (Origin "null") and this server's own pages may read a proxied
    // answer; any other site would be reading the formal proxy with the user's secrets injected.
    const origin = req.headers.origin;
    const selfOrigin = req.headers.host ? `${req.socket.encrypted ? 'https' : 'http'}://${req.headers.host}` : '';
    const cors = origin === 'null' || (origin && origin === selfOrigin)
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type', Vary: 'Origin' }
      : { Vary: 'Origin' };
    if (req.method === 'OPTIONS') {
      res.writeHead(204, cors);
      res.end();
      return;
    }

    let bodyBuf = undefined;
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      const chunks = [];
      for await (const c of req) chunks.push(c);
      bodyBuf = Buffer.concat(chunks);
    }

    const upstream = await fetch(target, {
      method: req.method,
      headers,
      body: bodyBuf,
    });
    const outBuf = Buffer.from(await upstream.arrayBuffer());
    const outHeaders = {
      'Content-Type': upstream.headers.get('content-type') || 'application/octet-stream',
      'Cache-Control': upstream.headers.get('cache-control') || 'no-store',
      ...cors,
    };
    if (upstream.headers.get('x-hearth-key-state')) {
      outHeaders['X-Hearth-Key-State'] = upstream.headers.get('x-hearth-key-state');
    }
    res.writeHead(upstream.status, outHeaders);
    res.end(req.method === 'HEAD' ? undefined : outBuf);
  }
}
