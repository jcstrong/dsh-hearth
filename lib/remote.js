// Formal Hearth HTTP + SSE adapter — "sync mode".
// Once connected, the formal Hearth's app registry is the one both sides share: apps made here are
// pushed to it on the first sync and every later app read or write goes to it, so the two never
// drift. What stays this plugin's own is the board layout and every setting (theme, name, DND,
// Bark devices), and the DSH-only built-ins (Agent Watch). Notifications go to the formal Hearth
// under the keys it issued.

import fs from 'node:fs';
import path from 'node:path';
import { monogramStyle } from './uikit.js';
import { renderTemplateHtml } from './template.js';

const FORMAL_LAYOUT = '/api/layouts/desktop-horizontal';
const FORMAL_SIZES = ['icon', 's', 'm', 'l', 'xl'];
/** One widget page travels inline in a JSON body the formal server caps at 256KB. */
const MAX_INLINE_HTML = 240 * 1024;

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

const unwrap = (res) => res?.result ?? res;
/** The formal center grades a notification the way Bark does; this plugin's names map onto that. */
const FORMAL_LEVELS = {
  passive: 'passive', active: 'active', timesensitive: 'timeSensitive', critical: 'critical',
  info: 'active', warn: 'timeSensitive', warning: 'timeSensitive', error: 'critical',
};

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

  getConnection() {
    const saved = this.localStore.getSetting('remote.connection', { mode: 'local', url: '' });
    if (saved && saved.mode === 'remote' && saved.url) {
      return {
        mode: 'remote',
        url: String(saved.url),
        host_name: String(saved.host_name || ''),
        version: String(saved.version || ''),
        connected_at: Number(saved.connected_at || 0),
      };
    }
    return { mode: 'local', url: '', host_name: '', version: '', connected_at: 0 };
  }

  isConnected() {
    return this.getConnection().mode === 'remote';
  }

  getRemoteUrl() {
    return this.getConnection().url;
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
    // The merge: whatever was made in this plugin goes to the formal Hearth first, so both sides
    // start from the same set of apps. Idempotent — a reconnect only pushes what is still local.
    const sync = await this.pushLocalApps();
    this.broadcast('apps.changed', { mode: 'remote', sync });
    this.broadcast('notifications.changed', { mode: 'remote' });
    return { ...next, sync };
  }

  disconnect() {
    this.stopSseRelay();
    const next = { mode: 'local', url: '', host_name: '', version: '', connected_at: 0 };
    this.localStore.setSetting('remote.connection', next);
    this.broadcast('apps.changed', { mode: 'local' });
    this.broadcast('notifications.changed', { mode: 'local' });
    return next;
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

  // ---- Reading the shared registry ----

  /**
   * The formal app list and board, or the last copy of them when the formal Hearth cannot be
   * reached (`stale: true`). Positions are read only to give an app a sensible default size; the
   * board itself is this plugin's own.
   */
  async fetchFormalApps() {
    try {
      const [apps, rawLayout] = await Promise.all([
        this.remoteFetch('GET', '/api/ui/apps'),
        this.remoteFetch('GET', FORMAL_LAYOUT).catch(() => null),
      ]);
      const out = { apps: Array.isArray(apps) ? apps : [], layout: rawLayout || null };
      this.localStore.setSetting('remote.apps_cache', { ...out, at: Date.now() });
      this.stale = false;
      return out;
    } catch (err) {
      const cached = this.localStore.getSetting('remote.apps_cache', null);
      if (!cached || !Array.isArray(cached.apps)) throw err;
      this.stale = true;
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

  /** The apps on the board while connected: the shared registry plus the DSH-only built-ins. */
  async listApps() {
    const { apps, layout } = await this.fetchFormalApps();
    return [...this.mapApps(apps, layout), ...this.localStore.listLocalOnlyApps()];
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

  /**
   * Everything the board boots with while connected: apps from the shared registry, the plugin's
   * own layout over them, the plugin's own settings, and the unread count of both notification
   * centers.
   */
  async buildBootPayload() {
    const apps = await this.listApps();
    const recent = await this.remoteFetch('GET', '/api/notifications/recent?limit=50').catch(() => null);
    const payload = this.localStore.buildBootPayload({
      apps,
      unread: Number(recent?.unread || 0) + this.localStore.getUnreadCount(),
    });
    return {
      ...payload,
      remote: { ...this.getConnection(), stale: this.stale, sync_report: this.localStore.getSetting('remote.sync_report', null) },
    };
  }

  /** Copies the formal board over this plugin's, once; from then on the two are independent. */
  async importFormalLayout() {
    const { apps, layout, stale } = await this.fetchFormalApps();
    if (stale || !layout) {
      throw Object.assign(new Error('无法读取正式版布局'), { status: 502, code: 'remote_unreachable' });
    }
    const merged = [...this.mapApps(apps, layout), ...this.localStore.listLocalOnlyApps()];
    const known = new Set(merged.map((a) => a.id));
    const imported = (Array.isArray(layout.items) ? layout.items : [])
      .filter((it) => it && (it.kind === 'spacer' ? Boolean(it.key) : known.has(String(it.app_id))))
      .map((it) => ({
        key: String(it.key || (it.kind === 'spacer' ? `sp:${it.key}` : `app:${it.app_id}`)),
        kind: it.kind === 'spacer' ? 'spacer' : 'app',
        ...(it.kind === 'spacer' ? {} : { app_id: String(it.app_id) }),
        size: FORMAL_SIZES.includes(it.size) ? it.size : 'icon',
        ...(Number.isInteger(it.x) && it.x >= 0 && Number.isInteger(it.y) && it.y >= 0 ? { x: it.x, y: it.y } : {}),
      }));
    // The DSH-only built-ins are not on the formal board; they stay on this one, after the rest.
    const placed = new Set(imported.filter((it) => it.kind === 'app').map((it) => it.app_id));
    for (const a of this.localStore.listLocalOnlyApps()) {
      if (!placed.has(a.id)) imported.push({ key: `app:${a.id}`, kind: 'app', app_id: a.id, size: a.size });
    }
    const items = imported;
    return this.localStore.saveLayout(
      { items, hidden: (Array.isArray(layout.hidden) ? layout.hidden : []).filter((h) => known.has(String(h))) },
      merged,
    );
  }

  // ---- The first sync: this plugin's apps go to the formal Hearth ----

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
   * Publishes an app of this plugin on the formal Hearth over HTTP. A link goes as a link; a
   * page this plugin hosts goes as a link to its local address with its pages as Hearth-hosted
   * widgets, so the formal board can draw its cards and preview everywhere. A template card,
   * which the formal Hearth only knows as a live-data template, is sent as the page it renders
   * to. The formal notify key replaces the local one.
   */
  async pushApp(app) {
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
        widgets.push({ name: w.name, skipped: err?.message || String(err) });
      }
    }
    // A page with no preview of its own is previewed as its whole page.
    if (!(app.widgets || []).some((w) => w.as_preview)) {
      try {
        widgets.push({ name: 'preview', ...(await this.pushWidget(id, app, { name: 'preview', source: 'page', as_preview: true })) });
      } catch (err) {
        widgets.push({ name: 'preview', skipped: err?.message || String(err) });
      }
    }

    let notifyKey = '';
    try {
      const key = unwrap(await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-key`, {}));
      notifyKey = String(key?.notify_key || '');
      if (notifyKey) this.localStore.setFormalNotifyKey(app.id, notifyKey);
      this.localStore.clearLocalNotifyKey(app.id);
    } catch {}

    return { id, notify_key: notifyKey, widgets };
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
    };
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/widgets/${encodeURIComponent(wName)}`, body);
    return this.mapApp(unwrap(res), null);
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

  async testBark(deviceName) {
    const path = deviceName ? `/api/notify/devices/${encodeURIComponent(deviceName)}/test` : '/api/notify/devices/test';
    return this.remoteFetch('POST', path, {});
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
