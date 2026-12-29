// DSH Hearth Host Plugin for DeepSeek Harness
// Two modes:
//   - Local mode (default): local SQLite ($DSH_HOME/hearth/hearth.db) + loopback static/widget/proxy/notify server
//   - Sync mode (connected to a formal Hearth): the formal Hearth holds the one set — the app registry
//     (apps made here are pushed there on the first sync, to the end of its board, with their cards
//     and previews), the theme, the home screen name, quiet hours, the Bark devices and, unless the
//     user picks an independent layout for this panel, the board layout. The DSH-only built-ins
//     (Agent Watch) stay this plugin's own, their card laid over the formal board. Notifications are
//     the formal Hearth's.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installBuiltinWatchApp } from './lib/builtin-watch-app.js';
import { createHostingServer } from './lib/hosting.js';
import { createRuntimeProxy, relayWidgetRead, RUNTIME_PREFIX } from './lib/runtime.js';
import { RemoteHearthAdapter } from './lib/remote.js';
import { HearthStore } from './lib/store.js';
import { buildTools } from './lib/tools.js';
import { BUILTIN_WATCH_APP_ID, DshWatchService } from './lib/watch.js';

export const inject = ['webServer'];

const PREFIX = '/_hearth';
const PKG_DIR = path.dirname(fileURLToPath(import.meta.url));

function readBody(req, maxBytes = 4 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(Object.assign(new Error('Request body too large'), { status: 413, code: 'body_too_large' }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
  });
  res.end(JSON.stringify(data));
}

export function apply(ctx, config = {}) {
  const sseClients = new Set();
  const broadcast = (type, payload = {}) => {
    const frame = `event: ${type}\ndata: ${JSON.stringify(payload)}\n\n`;
    for (const res of [...sseClients]) {
      try {
        res.write(frame);
      } catch {
        sseClients.delete(res);
      }
    }
  };

  let hosting = null;
  const store = new HearthStore({
    dataDir: typeof config?.dataDir === 'string' && config.dataDir.trim() ? config.dataDir.trim() : undefined,
    // Every local write (apps while local, the built-ins' notifications, the local layout and settings)
    // reaches the board; while connected the adapter relays the formal Hearth's own events the same way.
    onEvent: (type, payload) => broadcast(type, payload),
    getBaseUrl: () => (hosting ? hosting.getBaseUrl() : ''),
  });

  const remote = new RemoteHearthAdapter({
    localStore: store,
    broadcast,
    getLoopbackBaseUrl: () => (hosting ? hosting.getBaseUrl() : ''),
  });

  const watch = new DshWatchService(ctx, store, {
    onWatchEvent: (type, payload) => broadcast(type, payload),
  });

  // Auto-seed the out-of-the-box "Agent 值守" (dsh-watch) app unless the user explicitly deleted it
  try {
    installBuiltinWatchApp(store, { force: false });
    if (store.getApp(BUILTIN_WATCH_APP_ID)) store.setAppLocalOnly(BUILTIN_WATCH_APP_ID, true);
  } catch (err) {
    ctx.logger?.warn?.(`dsh-hearth builtin watch app seed failed: ${err?.message || err}`);
  }

  // No wait survives a restart: retire last run's wait / test notifications so the badge starts clean.
  try {
    watch.sweepStaleNotifications();
  } catch (err) {
    ctx.logger?.warn?.(`dsh-hearth watch notification sweep failed: ${err?.message || err}`);
  }

  hosting = createHostingServer(store, remote, watch);

  // The board's pages, assets and icons, same-origin with DSH's page: a named route on DSH's own
  // webServer, admitted by DSH's source and credential policy like every authenticated route, that
  // forwards to the loopback server. The loopback alone is 127.0.0.1: a page opened at another
  // address of this DSH (a tailnet name, a LAN name) could not point a frame at it from another
  // device, nor load an http:// icon on an https:// page.
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: RUNTIME_PREFIX,
    auth: 'required',
    handler: createRuntimeProxy(() => hosting.getBaseUrl()),
  }), 'dsh-hearth: webServer runtime route');

  // Admit requests to the loopback Agent Watch endpoints with DSH's own source and credential policy.
  // `connection.admit` applies the Host/Origin checks and verifies the DSH session cookie; a request it
  // does not admit gets the rejection status. When `connection` is unavailable the endpoints stay
  // closed (503): there is no weaker fallback, so no local process or web page can read live session
  // state or change the reminder rules without the Host vouching for it.
  // `connection.admit` verifies credentials through the nested `connection.authentication` service, so
  // both names must be declared: Cordis only exposes exactly the services a scope injected.
  // The service key is `connection:authentication` (Cordis associated keys use `:` since DSH
  // 0.4.0-alpha.1; the old `.` spelling is normalised silently but will be removed in a later
  // breaking release). Property access stays dotted: `cctx.connection.authentication`.
  ctx.inject(['connection', 'connection:authentication'], (cctx) => {
    hosting.setWatchAdmit((request) => cctx.connection.admit(request));
    cctx.effect(() => () => hosting.setWatchAdmit(null), 'dsh-hearth: watch endpoint admission');
  });

  const rawPort = config?.port ?? process.env.DSH_HEARTH_PORT ?? process.env.HEARTH_LITE_PORT;
  const desiredPort = rawPort !== undefined && rawPort !== '' && Number.isFinite(Number(rawPort)) ? Number(rawPort) : 17720;
  hosting.start(desiredPort).then(async () => {
    // Already connected from an earlier run: apps made here since then (or before the sync mode
    // existed) still go to the formal Hearth, once the loopback can name their local address.
    if (!remote.isConnected()) return;
    const report = await remote.pushLocalApps().catch((err) => ({ pushed: [], kept: [], failed: [{ id: '*', reason: err?.message || String(err) }], keys: [] }));
    if (report.pushed.length > 0 || report.failed.length > 0) {
      broadcast('apps.changed', { mode: 'remote', sync: true });
      ctx.logger?.info?.(`dsh-hearth sync: pushed ${report.pushed.length}, failed ${report.failed.length}`);
    }
  }).catch((err) => {
    ctx.logger?.warn?.(`dsh-hearth loopback listen failed: ${err?.message || err}`);
  });

  ctx.effect(() => () => {
    watch.dispose();
    remote.dispose();
    for (const res of sseClients) {
      try { res.end(); } catch {}
    }
    sseClients.clear();
    hosting.stop();
    store.close();
  }, 'dsh-hearth: hosting server, remote relay & sqlite store');

  // Register native DSH Agent tools (apps follow the mode: local registry, or the shared one)
  const toolDefs = buildTools(store, remote);
  ctx.inject(['tools'], (tctx) => {
    for (const def of toolDefs) {
      tctx.effect(() => tctx.tools.register(def), `dsh-hearth: tool ${def.name}`);
    }
  });

  // Register built-in Agent Skill
  const skillPath = path.join(PKG_DIR, 'skills', 'dsh-hearth', 'SKILL.md');
  if (fs.existsSync(skillPath)) {
    const skillContent = fs.readFileSync(skillPath, 'utf8');
    ctx.inject(['skills'], (sctx) => {
      sctx.effect(() => sctx.skills.register({
        name: 'dsh-hearth',
        description: 'Build and host local self-hosted web apps, 5-size Bento widget cards, Quick Look previews, write-only data source proxies, and Bark notifications in DSH Hearth.',
        source: 'runtime',
        content: skillContent,
      }), 'dsh-hearth: builtin skill');
    });
  }

  // Mount authenticated management routes under /_hearth on DSH webServer
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: PREFIX,
    auth: 'required',
    handler: async (req, res) => {
      try {
        const url = new URL(req.url || '/', 'http://127.0.0.1');
        const sub = url.pathname.slice(PREFIX.length) || '/';
        const useRemote = remote.isConnected();
        const json = async () => JSON.parse((await readBody(req)) || '{}');

        // ---- Connection management (always handled locally) ----
        if (sub === '/api/connection') {
          if (req.method === 'GET') {
            sendJson(res, 200, { ...remote.getConnection(), sync_report: store.getSetting('remote.sync_report', null) });
            return;
         }
          if (req.method === 'PUT' || req.method === 'POST') {
            sendJson(res, 200, await remote.connect((await json()).url));
            return;
          }
          if (req.method === 'DELETE') {
            sendJson(res, 200, remote.disconnect());
            return;
          }
        }
        if (req.method === 'POST' && sub === '/api/connection/test') {
          sendJson(res, 200, await remote.probeRemote((await json()).url));
          return;
        }
        if (req.method === 'DELETE' && sub === '/api/connection/sync-report') {
          store.setSetting('remote.sync_report', null);
          sendJson(res, 200, { cleared: true });
          return;
        }
        // The user's answer to the question asked after the first sync: the same board as the formal
        // Hearth, or an independent arrangement for this panel (which starts as a copy of that board).
        if ((req.method === 'PUT' || req.method === 'POST') && sub === '/api/connection/layout-mode') {
          if (!useRemote) { sendJson(res, 400, { code: 'not_connected', message: '未连接正式版' }); return; }
          sendJson(res, 200, await remote.setLayoutMode((await json()).layout_mode));
          return;
        }
        // An independent layout starts over as a copy of the formal board; following it, there is
        // nothing to copy (the adapter says so).
        if (req.method === 'POST' && sub === '/api/connection/import-layout') {
          if (!useRemote) { sendJson(res, 400, { code: 'not_connected', message: '未连接正式版' }); return; }
          sendJson(res, 200, await remote.importFormalLayout());
          return;
        }

        // ---- Built-in DSH Agent Watch management routes (authenticated) ----
        if (req.method === 'GET' && sub === '/api/watch/snapshot') {
          sendJson(res, 200, await watch.buildSnapshot());
          return;
        }
        if (sub === '/api/watch/rules') {
          if (req.method === 'GET') {
            sendJson(res, 200, watch.getRules());
            return;
          }
          if (req.method === 'PUT') {
            sendJson(res, 200, watch.updateRules(await json()));
            return;
          }
        }
        if (req.method === 'POST' && sub === '/api/watch/test') {
          sendJson(res, 200, await watch.sendTestNotification());
          return;
        }
        if (req.method === 'POST' && sub === '/api/builtin/dsh-watch/restore') {
          const resSeed = installBuiltinWatchApp(store, { force: true });
          store.setAppLocalOnly(BUILTIN_WATCH_APP_ID, true);
          sendJson(res, 200, { restored: true, app: resSeed.app });
          return;
        }

        // ---- SSE stream (local events, or the formal Hearth's relayed by the adapter) ----
        if (req.method === 'GET' && sub === '/api/events') {
          res.writeHead(200, {
            'Content-Type': 'text/event-stream; charset=utf-8',
            'Cache-Control': 'no-cache, no-transform',
            Connection: 'keep-alive',
          });
          res.write(`event: ping\ndata: ${JSON.stringify({ t: Date.now() })}\n\n`);
          sseClients.add(res);
          const ka = setInterval(() => {
            try { res.write(`event: ping\ndata: ${JSON.stringify({ t: Date.now() })}\n\n`); } catch {}
          }, 25000);
          req.on('close', () => {
            clearInterval(ka);
            sseClients.delete(res);
          });
          return;
        }

        // ---- The apps on the board: this plugin's own, or the shared registry ----
        const boardApps = async () => (useRemote ? remote.listApps() : store.listApps());

        // Boot snapshot
        if (req.method === 'GET' && sub === '/api/boot') {
          sendJson(res, 200, {
            ...(useRemote ? await remote.buildBootPayload() : { ...store.buildBootPayload(), remote: remote.getConnection() }),
            // Where the board loads its pages, icons and data from: under DSH's own origin.
            runtime_base: RUNTIME_PREFIX,
          });
          return;
        }

        // ---- Layout, theme, site name, DND, Bark devices: the formal Hearth's while connected ----
        if (sub === '/api/settings') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.getSiteSettings() : store.getSiteSettings());
            return;
          }
          if (req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.updateSiteSettings(body) : store.updateSiteSettings(body));
            return;
          }
        }
        if (sub === '/api/theme') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.getTheme() : store.getTheme());
            return;
          }
          if (req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.updateTheme(body) : store.updateTheme(body));
            return;
          }
        }
        if (sub === '/api/layout') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.getLayout() : store.getLayout(await boardApps(), store.getTheme()));
            return;
          }
          if (req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.saveLayout(body) : store.saveLayout(body, await boardApps()));
            return;
          }
        }
        if (sub === '/api/notify/dnd') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.getDnd() : store.getDnd());
            return;
          }
          if (req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.setDnd(body) : store.setDnd(body));
            return;
          }
        }
        if (sub === '/api/notify/devices') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.listBarkDevices() : store.listBarkDevicesSafe());
            return;
          }
          if (req.method === 'POST') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.addBarkDevice(body) : store.addBarkDevice(body));
            return;
          }
        }
        if (req.method === 'POST' && sub === '/api/notify/devices/test') {
          sendJson(res, 200, useRemote ? await remote.testBark() : await store.testBark());
          return;
        }
        const barkOneTest = /^\/api\/notify\/devices\/([^/]+)\/test$/.exec(sub);
        if (req.method === 'POST' && barkOneTest) {
          sendJson(res, 200, useRemote ? await remote.testBark(decodeURIComponent(barkOneTest[1])) : await store.testBark(decodeURIComponent(barkOneTest[1])));
          return;
        }
        const barkDel = /^\/api\/notify\/devices\/([^/]+)$/.exec(sub);
        if (req.method === 'DELETE' && barkDel) {
          const name = decodeURIComponent(barkDel[1]);
          sendJson(res, 200, useRemote ? await remote.removeBarkDevice(name) : (store.removeBarkDevice(name), { deleted: true }));
          return;
        }

        // ---- Apps, widgets, integrations: local registry, or the shared one ----
        if (req.method === 'POST' && sub === '/api/apps/link') {
          const body = await json();
          sendJson(res, 200, useRemote ? await remote.addLinkApp(body) : store.addLinkApp(body));
          return;
        }
        if (sub === '/api/apps') {
          if (req.method === 'GET') {
            sendJson(res, 200, await boardApps());
            return;
          }
          if (req.method === 'POST') {
            const body = await json();
            sendJson(res, 200, useRemote && !body?.url ? await remote.publishAndPush(body) : useRemote ? await remote.addLinkApp(body) : store.publishApp(body));
            return;
          }
        }

        const appIdMatch = /^\/api\/apps\/([^/]+)$/.exec(sub);
        if (appIdMatch) {
          const id = decodeURIComponent(appIdMatch[1]);
          if (req.method === 'GET') {
            const app = useRemote ? await remote.getApp(id) : store.getApp(id);
            if (!app) { sendJson(res, 404, { code: 'app_not_found', message: 'App not found' }); return; }
            sendJson(res, 200, useRemote && !app.local_only
              ? { ...app, formal_key_held: Boolean(store.getFormalNotifyKey(id)?.key) }
              : app);
            return;
          }
          if (req.method === 'PUT') {
            sendJson(res, 200, useRemote ? await remote.updateAppMeta(id, await json()) : store.updateAppMeta(id, await json()));
            return;
          }
          if (req.method === 'DELETE') {
            const ok = useRemote ? await remote.deleteApp(id) : store.deleteApp(id);
            if (!ok) { sendJson(res, 404, { code: 'app_not_found', message: 'App not found' }); return; }
            sendJson(res, 200, { deleted: true });
            return;
          }
        }

        // The server's look at an embedded page, for a framed region drawn the formal Hearth's way
        const embedCheckMatch = /^\/api\/apps\/([^/]+)\/widgets\/([^/]+)\/embed-check$/.exec(sub);
        if (req.method === 'GET' && embedCheckMatch) {
          if (!useRemote) { sendJson(res, 404, { code: 'not_connected', message: '未连接正式版' }); return; }
          sendJson(res, 200, await remote.remoteFetch('GET', sub));
          return;
        }

        // App widgets: PUT / DELETE /api/apps/:id/widgets/:name
        const wMatch = /^\/api\/apps\/([^/]+)\/widgets\/([^/]+)$/.exec(sub);
        if (wMatch) {
          const appId = decodeURIComponent(wMatch[1]);
          const wName = decodeURIComponent(wMatch[2]);
          if (req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.upsertWidget(appId, { ...body, name: wName }) : store.upsertWidget(appId, { ...body, name: wName }));
            return;
          }
          if (req.method === 'DELETE') {
            sendJson(res, 200, useRemote ? await remote.removeWidget(appId, wName) : store.removeWidget(appId, wName));
            return;
          }
        }

        // App integrations (write-only secrets)
        const intListMatch = /^\/api\/apps\/([^/]+)\/integrations$/.exec(sub);
        if (intListMatch) {
          const appId = decodeURIComponent(intListMatch[1]);
          if (req.method === 'GET') {
            const app = useRemote ? await remote.getApp(appId) : store.getApp(appId);
            if (!app) { sendJson(res, 404, { code: 'app_not_found' }); return; }
            sendJson(res, 200, app.integrations);
            return;
          }
          if (req.method === 'POST' || req.method === 'PUT') {
            const body = await json();
            sendJson(res, 200, useRemote ? await remote.upsertIntegration(appId, body) : store.upsertIntegration(appId, body));
            return;
          }
        }

        const intDelMatch = /^\/api\/apps\/([^/]+)\/integrations\/([^/]+)$/.exec(sub);
        if (req.method === 'DELETE' && intDelMatch) {
          const appId = decodeURIComponent(intDelMatch[1]);
          const name = decodeURIComponent(intDelMatch[2]);
          if (useRemote) await remote.deleteIntegration(appId, name);
          else store.deleteIntegration(appId, name);
          sendJson(res, 200, { deleted: true });
          return;
        }

        // App mute / rotate notify key / test notify
        const muteMatch = /^\/api\/apps\/([^/]+)\/mute$/.exec(sub);
        if (req.method === 'POST' && muteMatch) {
          const appId = decodeURIComponent(muteMatch[1]);
          const body = await json();
          sendJson(res, 200, useRemote ? await remote.muteApp(appId, body.until ?? null) : store.muteApp(appId, body.until ?? null));
          return;
        }

        const keyMatch = /^\/api\/apps\/([^/]+)\/notify-key$/.exec(sub);
        if (req.method === 'POST' && keyMatch) {
          const appId = decodeURIComponent(keyMatch[1]);
          sendJson(res, 200, useRemote ? await remote.rotateNotifyKey(appId) : store.rotateNotifyKey(appId));
          return;
        }

        const testNotifyMatch = /^\/api\/apps\/([^/]+)\/notify-test$/.exec(sub);
        if (req.method === 'POST' && testNotifyMatch) {
          const appId = decodeURIComponent(testNotifyMatch[1]);
          if (useRemote) {
            sendJson(res, 200, await remote.testAppNotify(appId));
            return;
          }
          const app = store.getApp(appId);
          if (!app) { sendJson(res, 404, { code: 'app_not_found' }); return; }
          const out = await store.sendNotification({
            appId,
            title: `${app.name} · 测试通知`,
            body: '来自 DSH Hearth 的应用测试通知。',
            level: 'info',
            url: app.local_url,
          });
          sendJson(res, 200, out);
          return;
        }

        // ---- Notifications: the formal Hearth's center while connected, with the DSH built-ins' own ----
        if (req.method === 'GET' && sub === '/api/notifications/recent') {
          const limit = Number(url.searchParams.get('limit') || 50);
          sendJson(res, 200, useRemote ? await remote.listRecentNotifications(limit) : store.listRecentNotifications(limit));
          return;
        }
        if (req.method === 'POST' && sub === '/api/notifications/seen') {
          const body = await json();
          sendJson(res, 200, useRemote ? await remote.markNotificationsSeen(body.up_to_id) : store.markNotificationsSeen(body.up_to_id));
          return;
        }

        // A read the signed-in page makes for a sandboxed widget frame: the frame's own request
        // would be cross-site and cookie-less, which the Host's source policy refuses, so the page
        // asks here with its credentials. The same read-only runtime paths the frame could have
        // named, GET and HEAD only; the path is validated again before anything is read.
        if ((req.method === 'GET' || req.method === 'HEAD') && sub === '/api/runtime') {
          const method = req.method === 'HEAD' || url.searchParams.get('m') === 'HEAD' ? 'HEAD' : 'GET';
          const out = await relayWidgetRead(hosting.getBaseUrl(), url.searchParams.get('p') || '', {
            method,
            headers: { accept: req.headers.accept, range: req.headers.range },
          });
          res.writeHead(out.status, { ...out.headers, 'Cache-Control': 'no-store' });
          res.end(out.body === null ? undefined : out.body);
          return;
        }

        sendJson(res, 404, { code: 'not_found', path: sub });
      } catch (err) {
        sendJson(res, err?.status || 500, { code: err?.code || 'internal_error', message: String(err?.message || err) });
      }
    },
  }), 'dsh-hearth: webServer /_hearth routes');
}
