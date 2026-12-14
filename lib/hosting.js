// Dedicated 127.0.0.1 loopback server for DSH Hearth runtime surface:
//   GET  /apps/:id/*                                 — multi-file static hosted webpages (opened in system browser)
//   GET  /w/:appId/:name                             — sandboxed widget pages (source=page / source=template)
//   GET  /w/_kit/kit.css                             — exact Hearth OKLCH token stylesheet
//   GET|HEAD /api/apps/:id/integrations/:name/proxy/* — strictly read-only proxy injecting secret header (supports Origin: null)
//   POST /api/notify                                 — keyed notification intake (Bearer notify_key) -> dedupe + DND + Bark

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { injectKitCss, renderTemplateHtml } from './template.js';
import { buildKitCss } from './uikit.js';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

function readBody(req, maxBytes = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('Body too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, status, data, extraHeaders = {}) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    ...extraHeaders,
  });
  res.end(JSON.stringify(data));
}

export function createHostingServer(store, remote = null, watch = null) {
  let port = 0;

  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url || '/', `http://127.0.0.1:${port || 80}`);
      const pathname = url.pathname;

      // 0. Built-in DSH Agent Watch runtime endpoints (always local to this DSH Host)
      if (watch && pathname.startsWith('/api/builtin/dsh-watch/')) {
        const origin = req.headers.origin;
        const cors = origin === 'null'
          ? { 'Access-Control-Allow-Origin': 'null', 'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }
          : origin
            ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, PUT, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' }
            : { 'Access-Control-Allow-Origin': '*' };

        if (req.method === 'OPTIONS') {
          res.writeHead(204, cors);
          res.end();
          return;
        }
        if (req.method === 'GET' && pathname === '/api/builtin/dsh-watch/snapshot') {
          sendJson(res, 200, await watch.buildSnapshot(), cors);
          return;
        }
        if (req.method === 'PUT' && pathname === '/api/builtin/dsh-watch/rules') {
          const body = JSON.parse((await readBody(req, 32 * 1024)) || '{}');
          sendJson(res, 200, watch.updateRules(body), cors);
          return;
        }
        if (req.method === 'POST' && pathname === '/api/builtin/dsh-watch/test') {
          sendJson(res, 200, await watch.sendTestNotification(), cors);
          return;
        }
        sendJson(res, 404, { code: 'not_found', path: pathname }, cors);
        return;
      }

      // When connected to an existing formal Hearth instance, reverse-proxy runtime assets & widgets directly
      if (remote && remote.isConnected()) {
        if (
          pathname.startsWith('/w/') ||
          pathname.startsWith('/apps/') ||
          pathname === '/api/notify' ||
          /^\/api\/apps\/[^/]+\/icon$/.test(pathname) ||
          /^\/api\/apps\/[^/]+\/integrations\/[^/]+\/proxy(?:\/.*)?$/.test(pathname)
        ) {
          await remote.proxyLoopbackRequest(req, res, pathname, url.search);
          return;
        }
      }

      // 1. Widget kit stylesheet: GET /w/_kit/kit.css
      if (req.method === 'GET' && pathname === '/w/_kit/kit.css') {
        const mode = ['light', 'dark', 'night'].includes(url.searchParams.get('mode')) ? url.searchParams.get('mode') : 'light';
        const css = buildKitCss(store.getTheme().params, mode);
        res.writeHead(200, {
          'Content-Type': 'text/css; charset=utf-8',
          'Cache-Control': 'no-cache',
          'Access-Control-Allow-Origin': '*',
        });
        res.end(css);
        return;
      }

      // 2. Sandboxed widget page: GET /w/:appId/:name
      const wMatch = /^\/w\/([^/]+)\/([^/]+)$/.exec(pathname);
      if (req.method === 'GET' && wMatch) {
        const appId = decodeURIComponent(wMatch[1]);
        const wName = decodeURIComponent(wMatch[2]);
        const mode = ['light', 'dark', 'night'].includes(url.searchParams.get('mode')) ? url.searchParams.get('mode') : 'light';
        const size = ['s', 'm', 'l', 'xl'].includes(url.searchParams.get('size')) ? url.searchParams.get('size') : 'm';
        const themeVer = store.getTheme().version;
        const app = store.getApp(appId);
        const widget = app?.widgets?.find((w) => w.name === wName);
        if (!app || !widget) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Widget not found');
          return;
        }
        const kitHref = `/w/_kit/kit.css?mode=${encodeURIComponent(mode)}&v=${themeVer}`;
        let html = '';
        if (widget.source === 'template') {
          html = renderTemplateHtml(app, widget, size, kitHref);
        } else {
          const file = path.join(store.widgetsRoot, appId, `${wName}.html`);
          if (!fs.existsSync(file)) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Widget HTML file missing');
            return;
          }
          html = injectKitCss(fs.readFileSync(file, 'utf8'), kitHref);
        }
        res.writeHead(200, {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store',
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(html);
        return;
      }

      // 3. Same-origin Read-Only Integration Proxy: /api/apps/:id/integrations/:name/proxy/*
      const proxyMatch = /^\/api\/apps\/([^/]+)\/integrations\/([^/]+)\/proxy(?:\/(.*))?$/.exec(pathname);
      if (proxyMatch) {
        const origin = req.headers.origin;
        const cors = origin === 'null'
          ? { 'Access-Control-Allow-Origin': 'null', 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS' }
          : origin
            ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS' }
            : {};

        if (req.method === 'OPTIONS') {
          res.writeHead(204, cors);
          res.end();
          return;
        }
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          sendJson(
            res,
            405,
            { code: 'method_not_allowed', message: 'Integration proxy is strictly read-only (GET/HEAD only).' },
            { Allow: 'GET, HEAD', ...cors },
          );
          return;
        }
        const appId = decodeURIComponent(proxyMatch[1]);
        const intName = decodeURIComponent(proxyMatch[2]);
        const rest = proxyMatch[3] || '';
        const resolved = store.resolveIntegrationForProxy(appId, intName);
        if (!resolved || !resolved.decl.base_url) {
          sendJson(res, 404, { code: 'integration_not_found', message: 'Integration or base_url not found' }, cors);
          return;
        }
        const base = resolved.decl.base_url.endsWith('/') ? resolved.decl.base_url : `${resolved.decl.base_url}/`;
        const target = new URL(rest, base);
        target.search = url.search;
        const headers = { Accept: 'application/json, text/plain, */*' };
        if (resolved.secretValue) {
          headers[resolved.decl.auth_header || 'Authorization'] = `${resolved.decl.auth_prefix ?? 'Bearer '}${resolved.secretValue}`;
        }
        const ac = new AbortController();
        const timer = setTimeout(() => ac.abort(), 10000);
        try {
          const upstream = await fetch(target, { method: req.method, headers, signal: ac.signal });
          const buf = Buffer.from(await upstream.arrayBuffer());
          res.writeHead(upstream.status, {
            'Content-Type': upstream.headers.get('content-type') || 'application/octet-stream',
            'Cache-Control': 'no-store',
            'X-Hearth-Key-State': resolved.secretValue ? 'set' : 'unset',
            ...cors,
          });
          res.end(req.method === 'HEAD' ? undefined : buf);
        } finally {
          clearTimeout(timer);
        }
        return;
      }

      // 4. Keyed Notification Intake: POST /api/notify
      if (pathname === '/api/notify') {
        const cors = { 'Access-Control-Allow-Origin': '*' };
        if (req.method === 'OPTIONS') {
          res.writeHead(204, { ...cors, 'Access-Control-Allow-Headers': 'Authorization, Content-Type', 'Access-Control-Allow-Methods': 'POST, OPTIONS' });
          res.end();
          return;
        }
        if (req.method !== 'POST') {
          sendJson(res, 405, { code: 'method_not_allowed', message: 'POST required' }, cors);
          return;
        }
        const auth = String(req.headers.authorization || '');
        const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
        const appId = store.findAppByNotifyKey(token);
        if (!appId) {
          sendJson(res, 401, { code: 'unauthorized', message: 'Valid Bearer notify_key required' }, cors);
          return;
        }
        const payload = JSON.parse((await readBody(req)) || '{}');
        const out = await store.sendNotification({
          appId,
          title: payload.title,
          body: payload.body,
          level: payload.level || 'info',
          dedupeKey: payload.dedupe_key || '',
          dedupeWindowSec: payload.dedupe_window ?? 86400,
          url: payload.url || '',
        });
        sendJson(res, 200, out, cors);
        return;
      }

      // 5. Static Hosted Webpages: GET /apps/:id/*
      const appMatch = /^\/apps\/([^/]+)(?:\/(.*))?$/.exec(pathname);
      if ((req.method === 'GET' || req.method === 'HEAD') && appMatch) {
        const appId = decodeURIComponent(appMatch[1]);
        const rel = appMatch[2] || 'index.html';
        const baseDir = path.resolve(store.appsRoot, appId);
        const resolved = path.resolve(baseDir, rel);
        if (!resolved.startsWith(baseDir + path.sep) && resolved !== baseDir) {
          res.writeHead(403);
          res.end('Forbidden');
          return;
        }
        const target = fs.existsSync(resolved) && fs.statSync(resolved).isFile()
          ? resolved
          : path.join(baseDir, 'index.html');
        if (!fs.existsSync(target)) {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('App page not found');
          return;
        }
        const ext = path.extname(target).toLowerCase();
        const content = fs.readFileSync(target);
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Cache-Control': 'no-cache',
          'X-Content-Type-Options': 'nosniff',
        });
        res.end(req.method === 'HEAD' ? undefined : content);
        return;
      }

      sendJson(res, 404, { code: 'not_found', path: pathname });
    } catch (err) {
      sendJson(res, err?.status || 500, { code: err?.code || 'internal_error', message: String(err?.message || err) });
    }
  });

  return {
    server,
    start(desiredPort = 0) {
      return new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(desiredPort, '127.0.0.1', () => {
          server.off('error', reject);
          const addr = server.address();
          port = typeof addr === 'object' && addr ? addr.port : 0;
          resolve(port);
        });
      });
    },
    getPort: () => port,
    getBaseUrl: () => (port ? `http://127.0.0.1:${port}` : ''),
    stop() {
      try { server.closeAllConnections?.(); } catch {}
      try { server.close(); } catch {}
    },
  };
}
