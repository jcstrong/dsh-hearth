// Remote Formal Hearth HTTP + SSE Adapter
// When connected to an existing formal Hearth instance (e.g. http://192.168.x.x:7700 or https://<host>.ts.net),
// formal Hearth is the single source of truth: all reads, writes, layout edits, notifications, Bark devices,
// integrations, and SSE live events proxy directly to formal Hearth without local duplication.

import { BUILTIN_PALETTES, monogramStyle } from './uikit.js';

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

export class RemoteHearthAdapter {
  constructor({ localStore, broadcast, getLoopbackBaseUrl }) {
    this.localStore = localStore;
    this.broadcast = broadcast || (() => {});
    this.getLoopbackBaseUrl = getLoopbackBaseUrl || (() => '');
    this.sseAbort = null;
    this.sseReconnectTimer = null;
    this.disposed = false;
    this.lastLayoutVersion = 0;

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

  async remoteFetch(method, subPath, body, { baseUrlOverride, timeoutMs = 8000 } = {}) {
    const base = baseUrlOverride || this.getRemoteUrl();
    if (!base) throw Object.assign(new Error('Not connected to formal Hearth'), { status: 400, code: 'not_connected' });
    const target = `${base}${subPath.startsWith('/') ? subPath : `/${subPath}`}`;
    const ac = new AbortController();
    const timer = setTimeout(() => ac.abort(), timeoutMs);
    try {
      const resp = await fetch(target, {
        method,
        // Intentionally NO Origin / Sec-Fetch-Site headers so formal Hearth's guard.go allows Host-side writes
        headers: body !== undefined ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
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
    this.lastLayoutVersion = 0;
    this.startSseRelay();
    this.broadcast('apps.changed', { mode: 'remote' });
    this.broadcast('notifications.changed', { mode: 'remote' });
    return next;
  }

  disconnect() {
    this.stopSseRelay();
    this.lastLayoutVersion = 0;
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

  // ---- Shape Mapping (Formal Hearth -> DSH Hearth UI schema) ----
  mapApp(raw) {
    const remoteBase = this.getRemoteUrl();
    const loopback = this.getLoopbackBaseUrl();
    const openUrl = resolveRemoteOpenUrl(raw, remoteBase);
    const widgets = (Array.isArray(raw.widgets) ? raw.widgets : []).map((w) => {
      const sizes = Array.isArray(w.sizes) ? w.sizes : [];
      const asPreview = Boolean(w.as_preview) || (w.source === 'page' && sizes.length === 0);
      return {
        name: String(w.name || 'main'),
        source: w.source === 'template' ? 'template' : 'page',
        sizes,
        as_preview: asPreview,
        refresh: Number(w.refresh || 0),
        template_data: w.template || w.template_data,
      };
    });
    const integrations = (Array.isArray(raw.integrations) ? raw.integrations : []).map((it) => ({
      name: String(it.name || ''),
      kind: String(it.kind || 'api'),
      base_url: String(it.base_url || ''),
      auth_header: String(it.auth_header || 'Authorization'),
      auth_prefix: it.auth_prefix !== undefined ? String(it.auth_prefix) : 'Bearer ',
      note: String(it.note || ''),
      key_set: Boolean(it.key_set || it.key_hint),
      key_hint: String(it.key_hint || ''),
    }));
    const mutedUntil = typeof raw.muted_until === 'number'
      ? raw.muted_until
      : (typeof raw.muted_until === 'string' && raw.muted_until ? Date.parse(raw.muted_until) || null : null);
    const g = raw.icon?.glyph;
    return {
      id: String(raw.id),
      name: String(raw.name || raw.id),
      description: String(raw.description || ''),
      workdir: String(raw.workdir || ''),
      kind: String(raw.kind || 'service'),
      size: 'm',
      position: 0,
      url: openUrl,
      local_url: openUrl,
      external_url: raw.kind === 'link' ? String(raw.url || '') : undefined,
      icon_url: raw.icon?.has_image && loopback ? `${loopback}/api/apps/${encodeURIComponent(raw.id)}/icon` : undefined,
      widgets,
      integrations,
      preview_url: String(raw.preview_url || ''),
      notify_note: String(raw.notify_note || ''),
      notify_configured: Boolean(raw.notify_configured ?? raw.notify_key_hint ?? true),
      notify_key_hint: String(raw.notify_key_hint || ''),
      muted_until: mutedUntil,
      glyph: g
        ? { bgLight: g.bg_light || g.bgLight, fgLight: g.fg_light || g.fgLight, bgDark: g.bg_dark || g.bgDark, fgDark: g.fg_dark || g.fgDark }
        : monogramStyle(String(raw.id)),
      created_at: Number(raw.created_at || 0),
      updated_at: Number(raw.updated_at || 0),
    };
  }

  async buildBootPayload() {
    const [rawApps, rawLayout, rawTheme, rawSettings, rawRecent, rawDnd, rawBark, rawSys] = await Promise.all([
      this.remoteFetch('GET', '/api/ui/apps'),
      this.remoteFetch('GET', '/api/layouts/desktop-horizontal'),
      this.remoteFetch('GET', '/api/theme'),
      this.remoteFetch('GET', '/api/settings').catch(() => ({})),
      this.remoteFetch('GET', '/api/notifications/recent?limit=50').catch(() => ({ items: [], unread: 0 })),
      this.remoteFetch('GET', '/api/notify/dnd').catch(() => ({ enabled: false, windows: [] })),
      this.remoteFetch('GET', '/api/notify/devices').catch(() => []),
      this.remoteFetch('GET', '/api/system/info').catch(() => ({})),
    ]);

    const layoutItems = (Array.isArray(rawLayout?.items) ? rawLayout.items : []).map((it) => ({
      key: String(it.key),
      kind: it.kind === 'spacer' ? 'spacer' : 'app',
      ...(it.app_id ? { app_id: String(it.app_id) } : {}),
      size: ['icon', 's', 'm', 'l', 'xl'].includes(it.size) ? it.size : 'icon',
      ...(typeof it.x === 'number' ? { x: it.x } : {}),
      ...(typeof it.y === 'number' ? { y: it.y } : {}),
    }));
    const sizeByApp = new Map();
    layoutItems.forEach((it, idx) => {
      if (it.kind === 'app' && it.app_id && !sizeByApp.has(it.app_id)) {
        sizeByApp.set(it.app_id, { size: it.size, position: idx });
      }
    });

    const apps = (Array.isArray(rawApps) ? rawApps : []).map((raw, idx) => {
      const mapped = this.mapApp(raw);
      const placed = sizeByApp.get(mapped.id);
      if (placed) {
        mapped.size = placed.size;
        mapped.position = placed.position;
      } else {
        mapped.position = layoutItems.length + idx;
      }
      return mapped;
    });

    if (typeof rawLayout?.version === 'number') {
      this.lastLayoutVersion = rawLayout.version;
    }

    const themePalettes = Array.isArray(rawTheme?.palettes) && rawTheme.palettes.length
      ? rawTheme.palettes
      : BUILTIN_PALETTES;

    const siteName = String(rawSettings?.name || rawSettings?.site_name || rawSys?.hostname || this.getConnection().host_name || 'Hearth');
    const dndWindows = Array.isArray(rawDnd?.windows)
      ? rawDnd.windows
      : (rawDnd?.start && rawDnd?.end ? [{ start: rawDnd.start, end: rawDnd.end }] : []);

    return {
      site: { name: siteName },
      apps,
      layout: {
        id: 'desktop-horizontal',
        flow: 'horizontal',
        version: Number(rawLayout?.version || 0),
        grid: rawLayout?.grid || { cols: 12, band_rows: rawTheme?.params?.band_rows || 6 },
        items: layoutItems,
        hidden: Array.isArray(rawLayout?.hidden) ? rawLayout.hidden : [],
      },
      theme: {
        version: Number(rawTheme?.version || 1),
        params: { ...(rawTheme?.params || {}), flow: 'horizontal' },
        tokens: rawTheme?.tokens || {},
        palettes: themePalettes,
      },
      unread: Number(rawRecent?.unread || 0),
      dnd: { enabled: Boolean(rawDnd?.enabled), windows: dndWindows },
      bark_devices: (Array.isArray(rawBark) ? rawBark : []).map((d) => ({
        name: String(d.name || ''),
        server: String(d.server || 'https://api.day.app'),
        key_hint: String(d.key_hint || ''),
        created_at: Number(d.created_at || 0),
      })),
      local_base_url: this.getLoopbackBaseUrl(),
      remote: this.getConnection(),
    };
  }

  async saveLayout(body = {}) {
    const items = Array.isArray(body.items) ? body.items : [];
    const hidden = Array.isArray(body.hidden) ? body.hidden : [];
    const baseVersion = typeof body.base_version === 'number' ? body.base_version : this.lastLayoutVersion;
    const res = await this.remoteFetch('PUT', '/api/layouts/desktop-horizontal', {
      base_version: baseVersion,
      items,
      hidden,
    });
    const layout = res?.result || res;
    if (typeof layout?.version === 'number') this.lastLayoutVersion = layout.version;
    return {
      id: 'desktop-horizontal',
      flow: 'horizontal',
      version: Number(layout?.version || 0),
      grid: layout?.grid || { cols: 12, band_rows: 6 },
      items: Array.isArray(layout?.items) ? layout.items : items,
      hidden: Array.isArray(layout?.hidden) ? layout.hidden : hidden,
    };
  }

  async updateSiteSettings(patch = {}) {
    const res = await this.remoteFetch('PUT', '/api/settings', { name: String(patch.name || '').trim() });
    const s = res?.result || res;
    return { name: String(s?.name || patch.name || 'Hearth') };
  }

  async updateTheme(patch = {}) {
    const res = await this.remoteFetch('PUT', '/api/theme', patch);
    return res?.result || res;
  }

  async listApps() {
    const boot = await this.buildBootPayload();
    return boot.apps;
  }

  async getApp(id) {
    const apps = await this.listApps();
    return apps.find((a) => a.id === id) || null;
  }

  async addLinkApp(input = {}) {
    const res = await this.remoteFetch('POST', '/api/apps/link', {
      name: String(input.name || '').trim(),
      url: String(input.url || '').trim(),
      description: String(input.description || ''),
      workdir: String(input.workdir || ''),
    });
    const app = this.mapApp(res?.result || res);
    if (input.size && input.size !== 'icon') {
      await this.remoteFetch('POST', '/api/layouts/desktop-horizontal/ops', {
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
    if (patch.workdir !== undefined) metaPatch.workdir = patch.workdir;
    if (patch.notify_note !== undefined) metaPatch.notify_note = patch.notify_note;
    if (patch.preview_url !== undefined) metaPatch.preview_url = patch.preview_url;
    if (patch.external_url !== undefined) metaPatch.url = patch.external_url;

    let res = null;
    if (Object.keys(metaPatch).length > 0) {
      res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(id)}/meta`, metaPatch);
    }
    if (patch.size && ['icon', 's', 'm', 'l', 'xl'].includes(patch.size)) {
      await this.remoteFetch('POST', '/api/layouts/desktop-horizontal/ops', {
        op: 'place',
        app_id: id,
        size: patch.size,
      }).catch(() => {});
    }
    return res ? this.mapApp(res?.result || res) : (await this.getApp(id));
  }

  async deleteApp(id) {
    await this.remoteFetch('DELETE', `/api/apps/${encodeURIComponent(id)}`);
    return true;
  }

  async muteApp(id, until) {
    const res = await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/mute`, { until: until ?? null });
    return this.mapApp(res?.result || res);
  }

  async rotateNotifyKey(id) {
    const res = await this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-key`, {});
    return { notify_key: String(res?.notify_key || ''), key_hint: String(res?.key_hint || '') };
  }

  async testAppNotify(id) {
    return this.remoteFetch('POST', `/api/apps/${encodeURIComponent(id)}/notify-test`, {});
  }

  async upsertWidget(appId, input = {}) {
    const wName = String(input.name || (input.as_preview ? 'preview' : 'main'));
    const body = {
      source: input.source === 'template' ? 'template' : 'page',
      sizes: input.as_preview ? [] : (Array.isArray(input.sizes) ? input.sizes : ['m']),
      refresh: Number(input.refresh || 0),
      ...(input.source === 'template' ? { template: input.template_data || {} } : { hosting: 'hearth', html: input.html || '' }),
      ...(input.place_size ? { place_size: input.place_size, place_layout: 'desktop-horizontal' } : {}),
      ...(input.as_preview ? { as_preview: true } : {}),
    };
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/widgets/${encodeURIComponent(wName)}`, body);
    return this.mapApp(res?.result || res);
  }

  async removeWidget(appId, wName) {
    const res = await this.remoteFetch('DELETE', `/api/apps/${encodeURIComponent(appId)}/widgets/${encodeURIComponent(wName)}`);
    return this.mapApp(res?.result || res);
  }

  async upsertIntegration(appId, input = {}) {
    const app = await this.getApp(appId);
    if (!app) throw Object.assign(new Error(`App not found: ${appId}`), { status: 404, code: 'app_not_found' });
    const name = String(input.name || '').trim();
    const nextList = app.integrations
      .filter((x) => x.name !== name)
      .map((x) => ({
        name: x.name, kind: x.kind, base_url: x.base_url,
        auth_header: x.auth_header, auth_prefix: x.auth_prefix, note: x.note,
      }));
    nextList.push({
      name,
      kind: String(input.kind || 'api'),
      base_url: String(input.base_url || ''),
      auth_header: String(input.auth_header || 'Authorization'),
      auth_prefix: input.auth_prefix !== undefined ? String(input.auth_prefix) : 'Bearer ',
      note: String(input.note || ''),
      ...(input.secret ? { key: String(input.secret) } : {}),
    });
    const res = await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/meta`, { integrations: nextList });
    const mapped = this.mapApp(res?.result || res);
    return mapped.integrations.find((x) => x.name === name) || { name, key_set: Boolean(input.secret), key_hint: '' };
  }

  async deleteIntegration(appId, name) {
    const app = await this.getApp(appId);
    if (!app) return false;
    const nextList = app.integrations
      .filter((x) => x.name !== name)
      .map((x) => ({
        name: x.name, kind: x.kind, base_url: x.base_url,
        auth_header: x.auth_header, auth_prefix: x.auth_prefix, note: x.note,
      }));
    await this.remoteFetch('PUT', `/api/apps/${encodeURIComponent(appId)}/meta`, { integrations: nextList });
    return true;
  }

  async listRecentNotifications(limit = 50) {
    const raw = await this.remoteFetch('GET', `/api/notifications/recent?limit=${limit}`);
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
    }));
    return { items, unread: Number(raw?.unread || 0), seen_up_to: seenUpTo };
  }

  async markNotificationsSeen(upToId) {
    return this.remoteFetch('POST', '/api/notifications/seen', { up_to_id: upToId });
  }

  async getDnd() {
    const raw = await this.remoteFetch('GET', '/api/notify/dnd');
    const windows = Array.isArray(raw?.windows)
      ? raw.windows
      : (raw?.start && raw?.end ? [{ start: raw.start, end: raw.end }] : []);
    return { enabled: Boolean(raw?.enabled), windows };
  }

  async setDnd(dnd) {
    return this.remoteFetch('PUT', '/api/notify/dnd', dnd);
  }

  async listBarkDevicesSafe() {
    const raw = await this.remoteFetch('GET', '/api/notify/devices');
    return Array.isArray(raw) ? raw : [];
  }

  async addBarkDevice(input) {
    return this.remoteFetch('POST', '/api/notify/devices', input);
  }

  async removeBarkDevice(name) {
    await this.remoteFetch('DELETE', `/api/notify/devices/${encodeURIComponent(name)}`);
    return true;
  }

  async testBark(deviceName) {
    const path = deviceName ? `/api/notify/devices/${encodeURIComponent(deviceName)}/test` : '/api/notify/devices/test';
    return this.remoteFetch('POST', path, {});
  }

  // Proxy raw HTTP requests from local loopback server to formal Hearth (for /w/*, /icon, /proxy/*, /apps/*, /api/notify)
  async proxyLoopbackRequest(req, res, pathname, search) {
    const base = this.getRemoteUrl();
    const target = `${base}${pathname}${search || ''}`;
    const headers = {};
    for (const h of ['accept', 'content-type', 'authorization', 'if-none-match']) {
      if (req.headers[h]) headers[h] = req.headers[h];
    }
    const origin = req.headers.origin;
    const cors = origin === 'null'
      ? { 'Access-Control-Allow-Origin': 'null', 'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type' }
      : origin
        ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Authorization, Content-Type' }
        : {};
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
