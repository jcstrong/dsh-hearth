// DSH Hearth Host Plugin for DeepSeek Harness
// Dual-mode & dual-surface architecture:
//   - Local mode (default): local SQLite ($DSH_HOME/hearth/hearth.db) + loopback static/widget/proxy/notify server
//   - Remote mode (connected to formal Hearth): all reads, writes, layout edits, notifications, Bark devices,
//     widgets, icons, and SSE events proxy directly to formal Hearth in real time (zero manual sync)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { installBuiltinWatchApp } from './lib/builtin-watch-app.js';
import { createHostingServer } from './lib/hosting.js';
import { RemoteHearthAdapter } from './lib/remote.js';
import { HearthStore } from './lib/store.js';
import { buildTools } from './lib/tools.js';
import { DshWatchService } from './lib/watch.js';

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
    onEvent: (type, payload) => {
      // Only emit local store events when in local mode
      if (!remote.isConnected()) broadcast(type, payload);
    },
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

  // Admit requests to the loopback Agent Watch endpoints with DSH's own source and credential policy.
  // `connection.admit` applies the Host/Origin checks and verifies the DSH session cookie; a request it
  // does not admit gets the rejection status. When `connection` is unavailable the endpoints stay
  // closed (503): there is no weaker fallback, so no local process or web page can read live session
  // state or change the reminder rules without the Host vouching for it.
  // `connection.admit` verifies credentials through the nested `connection.authentication` service, so
  // both names must be declared: Cordis only exposes exactly the services a scope injected.
  ctx.inject(['connection', 'connection.authentication'], (cctx) => {
    hosting.setWatchAdmit((request) => cctx.connection.admit(request));
    cctx.effect(() => () => hosting.setWatchAdmit(null), 'dsh-hearth: watch endpoint admission');
  });

  const rawPort = config?.port ?? process.env.DSH_HEARTH_PORT ?? process.env.HEARTH_LITE_PORT;
  const desiredPort = rawPort !== undefined && rawPort !== '' && Number.isFinite(Number(rawPort)) ? Number(rawPort) : 17720;
  hosting.start(desiredPort).catch((err) => {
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

  // Register native DSH Agent tools (auto-route to remote formal Hearth when connected)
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

        // Connection management (always handled locally)
        if (sub === '/api/connection') {
          if (req.method === 'GET') {
            sendJson(res, 200, remote.getConnection());
            return;
          }
          if (req.method === 'PUT' || req.method === 'POST') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, await remote.connect(body.url));
            return;
          }
          if (req.method === 'DELETE') {
            sendJson(res, 200, remote.disconnect());
            return;
          }
        }
        if (req.method === 'POST' && sub === '/api/connection/test') {
          const body = JSON.parse((await readBody(req)) || '{}');
          sendJson(res, 200, await remote.probeRemote(body.url));
          return;
        }

        // Built-in DSH Agent Watch management routes (authenticated)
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
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, watch.updateRules(body));
            return;
          }
        }
        if (req.method === 'POST' && sub === '/api/watch/test') {
          sendJson(res, 200, await watch.sendTestNotification());
          return;
        }
        if (req.method === 'POST' && sub === '/api/builtin/dsh-watch/restore') {
          const resSeed = installBuiltinWatchApp(store, { force: true });
          sendJson(res, 200, { restored: true, app: resSeed.app });
          return;
        }

        // SSE stream (relays either local events or upstream formal Hearth SSE events)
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

        // Boot snapshot
        if (req.method === 'GET' && sub === '/api/boot') {
          if (useRemote) {
            sendJson(res, 200, await remote.buildBootPayload());
          } else {
            sendJson(res, 200, { ...store.buildBootPayload(), remote: remote.getConnection() });
          }
          return;
        }

        // Site settings
        if (sub === '/api/settings') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? (await remote.buildBootPayload()).site : store.getSiteSettings());
            return;
          }
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.updateSiteSettings(body) : store.updateSiteSettings(body));
            return;
          }
        }

        // Theme (OKLCH palettes, neutral, card style, radius, gap, icons, mode, band_rows)
        if (sub === '/api/theme') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? (await remote.buildBootPayload()).theme : store.getTheme());
            return;
          }
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.updateTheme(body) : store.updateTheme(body));
            return;
          }
        }

        // Layout (2D horizontal grid with optional pinned x/y, spacers, and hidden apps)
        if (sub === '/api/layout') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? (await remote.buildBootPayload()).layout : store.getLayout());
            return;
          }
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.saveLayout(body) : store.saveLayout(body));
            return;
          }
        }

        // Manual link app creation
        if (req.method === 'POST' && sub === '/api/apps/link') {
          const body = JSON.parse((await readBody(req)) || '{}');
          sendJson(res, 200, useRemote ? await remote.addLinkApp(body) : store.addLinkApp(body));
          return;
        }

        // Apps collection
        if (sub === '/api/apps') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.listApps() : store.listApps());
            return;
          }
          if (req.method === 'POST') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.addLinkApp(body) : store.publishApp(body));
            return;
          }
        }

        // Single App routes
        const appIdMatch = /^\/api\/apps\/([^/]+)$/.exec(sub);
        if (appIdMatch) {
          const id = decodeURIComponent(appIdMatch[1]);
          if (req.method === 'GET') {
            const app = useRemote ? await remote.getApp(id) : store.getApp(id);
            if (!app) { sendJson(res, 404, { code: 'app_not_found', message: 'App not found' }); return; }
            sendJson(res, 200, app);
            return;
          }
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.updateAppMeta(id, body) : store.updateAppMeta(id, body));
            return;
          }
          if (req.method === 'DELETE') {
            const ok = useRemote ? await remote.deleteApp(id) : store.deleteApp(id);
            if (!ok) { sendJson(res, 404, { code: 'app_not_found', message: 'App not found' }); return; }
            sendJson(res, 200, { deleted: true });
            return;
          }
        }

        // App widgets: PUT / DELETE /api/apps/:id/widgets/:name
        const wMatch = /^\/api\/apps\/([^/]+)\/widgets\/([^/]+)$/.exec(sub);
        if (wMatch) {
          const appId = decodeURIComponent(wMatch[1]);
          const wName = decodeURIComponent(wMatch[2]);
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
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
            const body = JSON.parse((await readBody(req)) || '{}');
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
          const body = JSON.parse((await readBody(req)) || '{}');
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

        // Notifications center
        if (req.method === 'GET' && sub === '/api/notifications/recent') {
          const limit = Number(url.searchParams.get('limit') || 50);
          sendJson(res, 200, useRemote ? await remote.listRecentNotifications(limit) : store.listRecentNotifications(limit));
          return;
        }
        if (req.method === 'POST' && sub === '/api/notifications/seen') {
          const body = JSON.parse((await readBody(req)) || '{}');
          sendJson(res, 200, useRemote ? await remote.markNotificationsSeen(body.up_to_id) : store.markNotificationsSeen(body.up_to_id));
          return;
        }

        // DND windows
        if (sub === '/api/notify/dnd') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.getDnd() : store.getDnd());
            return;
          }
          if (req.method === 'PUT') {
            const body = JSON.parse((await readBody(req)) || '{}');
            sendJson(res, 200, useRemote ? await remote.setDnd(body) : store.setDnd(body));
            return;
          }
        }

        // Bark devices & test push
        if (sub === '/api/notify/devices') {
          if (req.method === 'GET') {
            sendJson(res, 200, useRemote ? await remote.listBarkDevicesSafe() : store.listBarkDevicesSafe());
            return;
          }
          if (req.method === 'POST') {
            const body = JSON.parse((await readBody(req)) || '{}');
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
          const dev = decodeURIComponent(barkOneTest[1]);
          sendJson(res, 200, useRemote ? await remote.testBark(dev) : await store.testBark(dev));
          return;
        }
        const barkDel = /^\/api\/notify\/devices\/([^/]+)$/.exec(sub);
        if (req.method === 'DELETE' && barkDel) {
          const dev = decodeURIComponent(barkDel[1]);
          if (useRemote) await remote.removeBarkDevice(dev);
          else store.removeBarkDevice(dev);
          sendJson(res, 200, { deleted: true });
          return;
        }

        sendJson(res, 404, { code: 'not_found', path: sub });
      } catch (err) {
        sendJson(res, err?.status || 500, { code: err?.code || 'internal_error', message: String(err?.message || err) });
      }
    },
  }), 'dsh-hearth: webServer /_hearth routes');
}
