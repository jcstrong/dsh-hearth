// Native DSH Agent tools for DSH Hearth. While connected to a formal Hearth every app read and
// write goes there (the board, theme, name, quiet hours and Bark devices are its as well).
// All tool outputs strictly exclude plaintext secrets (only key_hint masks).

import { LAYOUT_MODES } from './remote.js';
import { VALID_SIZES, VALID_WIDGET_SIZES } from './store.js';

function jsonOut(schema = { type: 'object' }) {
  return {
    schema,
    render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
  };
}

function wrapErr(err) {
  return {
    error: {
      code: err?.code || 'operation_failed',
      message: String(err?.message || err),
      fix_hint: err?.fix_hint || 'Check arguments and call hearth_app_list to verify app_id.',
    },
  };
}

export function buildTools(store, remote = null) {
  const isRemote = () => Boolean(remote && remote.isConnected());
  // In sync mode the DSH-only built-ins (Agent Watch) still live in the local registry.
  const isOwn = (appId) => Boolean(store.getApp(appId)?.local_only);

  return [
    {
      name: 'hearth_app_list',
      description: 'List all web apps currently registered on Hearth (local DSH Hearth or connected formal Hearth), with their ids, URLs, card sizes (icon/s/m/l/xl), widgets, and masked data sources.',
      parameters: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
      output: jsonOut({ type: 'object' }),
      async execute() {
        try {
          if (isRemote()) {
            const apps = await remote.listApps();
            return {
              mode: 'remote',
              remote_url: remote.getRemoteUrl(),
              apps,
              local_base_url: store.getBaseUrl(),
            };
          }
          return {
            mode: 'local',
            apps: store.listApps(),
            local_base_url: store.getBaseUrl(),
          };
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_app_publish',
      description: 'Create or update a web app on Hearth. In local mode, static files are stored in $DSH_HOME/hearth/apps/<id>/ and a one-time notify_key is returned. When connected to a formal Hearth the app is registered there, at the end of its board with the card size asked for: pass url for a link app; a single-file page (html) is hosted by this plugin and uploaded with its cards and preview (multi-file files stay local only). Supports all 5 card sizes: icon (1x1), s (2x2), m (4x2), l (4x4), xl (6x4).',
      parameters: {
        type: 'object',
        properties: {
          id: { type: 'string', description: 'Unique slug id (letters, digits, -, _)' },
          name: { type: 'string', description: 'Display name on the Hearth board' },
          url: { type: 'string', description: 'External/service URL when registering a link app (required for link apps on remote formal Hearth)' },
          description: { type: 'string', description: 'Short description of what this web app does' },
          workdir: { type: 'string', description: 'Optional absolute source directory path for future agent edits' },
          icon_url: { type: 'string', description: 'Optional HTTP(S) PNG/JPEG icon URL shown on card and Bark push notifications (defaults to Hearth icon)' },
          size: { type: 'string', enum: VALID_SIZES, description: 'Card size: icon | s | m | l | xl (default m)' },
          html: { type: 'string', description: 'Shortcut HTML for index.html when publishing a single-file web app (local mode)' },
          files: {
            type: 'object',
            description: 'Multi-file static bundle map, e.g. { "index.html": "...", "app.js": "...", "style.css": "..." } (local mode)',
          },
          notify_note: { type: 'string', description: 'Note explaining when this app sends notifications' },
          widget: {
            type: 'object',
            description: 'Optional companion widget card (source="template" or source="page")',
            properties: {
              name: { type: 'string' },
              source: { type: 'string', enum: ['template', 'page'] },
              sizes: { type: 'array', items: { type: 'string', enum: VALID_WIDGET_SIZES } },
              refresh: { type: 'number' },
              html: { type: 'string' },
              template_data: { type: 'object' },
            },
          },
        },
        required: ['id', 'name'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          if (isRemote()) {
            if (args?.url) {
              const out = await remote.addLinkApp(args);
              if (args.widget && out.app?.id) {
                const updated = await remote.upsertWidget(out.app.id, args.widget);
                return { app: updated, mode: 'remote' };
              }
              return { ...out, mode: 'remote' };
            }
            // A page built here is hosted here, then pushed to the formal Hearth as a link to its
            // local address whose cards and preview are the pages it renders (single-file only).
            const out = await remote.publishAndPush(args || {});
            return {
              ...out,
              mode: 'remote',
              note: '应用已上传到正式版；页面文件仍由本插件托管，只在运行 DSH 的电脑上可直接打开。',
            };
          }
          return store.publishApp(args || {});
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_widget_set',
      description: 'Attach or update a live widget card (source="template" or source="page") or Quick Look preview page (as_preview=true) on an existing Hearth app (works in both local and connected formal Hearth modes). Never create a duplicate app just to add a widget. Connected to a formal Hearth, pass dry_run=true first: the page is linted and installed temporarily, the reply carries lint warnings and a before/after plan, and nothing is written.',
      parameters: {
        type: 'object',
        properties: {
          app_id: { type: 'string', description: 'Existing app id from hearth_app_list' },
          name: { type: 'string', description: 'Widget name (default "main", or "preview" when as_preview=true)' },
          source: { type: 'string', enum: ['template', 'page'], description: 'template (structured JSON card) or page (sandboxed HTML widget)' },
          sizes: { type: 'array', items: { type: 'string', enum: VALID_WIDGET_SIZES }, description: 'Supported card sizes: s (212x212), m (436x212), l (436x436), xl (660x436)' },
          place_size: { type: 'string', enum: VALID_SIZES, description: 'Optional: immediately switch the app card on the board to this size' },
          as_preview: { type: 'boolean', description: 'True to register this page as the interactive Space Quick Look preview' },
          refresh: { type: 'number', description: 'Auto-refresh interval in seconds (0 = manual/none)' },
          html: { type: 'string', description: 'Widget HTML when source="page" (Hearth automatically injects /w/_kit/kit.css semantic tokens)' },
          dry_run: { type: 'boolean', description: 'Validate, lint and temporarily install without writing (connected formal Hearth only); the reply carries warnings and the plan' },
          template_data: {
            type: 'object',
            description: 'Structured data when source="template": { label, metric, unit?, sub?, badge?, status?: "ok"|"warn"|"bad", progress?: 0..100, items?: [{ label, value, status? }] }. One metric plus optional rows; anything richer belongs in source="page", whose layout is yours to design.',
          },
        },
        required: ['app_id', 'source'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          if (args?.dry_run && !(isRemote() && !isOwn(args?.app_id))) {
            return wrapErr(Object.assign(new Error('dry_run needs a connected formal Hearth, whose lint runs there'), {
              code: 'dry_run_unsupported',
              fix_hint: 'Drop dry_run, or connect a formal Hearth with hearth_connect_remote first.',
            }));
          }
          const out = isRemote() && !isOwn(args?.app_id)
            ? await remote.writeWidget(args?.app_id, args || {})
            : { app: store.upsertWidget(args?.app_id, args || {}) };
          return out;
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_task_open',
      description: 'Read an existing app safe archive (masked data sources, never plaintext secrets), read-only proxy base URL, and the Hearth hard constraints (safety, theme tokens, canvas, data channel) before authoring a widget or preview. The constraints leave the layout to you: Hearth sets no layout and has no standard template.',
      parameters: {
        type: 'object',
        properties: {
          app_id: { type: 'string' },
          task: { type: 'string', enum: ['widget', 'preview', 'adapt'] },
          size: { type: 'string', enum: VALID_WIDGET_SIZES },
        },
        required: ['app_id'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          const app = isRemote() ? await remote.getApp(args?.app_id) : store.getApp(args?.app_id);
          if (!app) {
            return wrapErr(Object.assign(new Error(`App not found: ${args?.app_id}`), {
              code: 'app_not_found',
              fix_hint: 'Call hearth_app_list to see valid app ids, or hearth_app_publish to create one.',
            }));
          }
          return {
            mode: isRemote() ? 'remote' : 'local',
            app,
            task: args?.task || 'widget',
            size: args?.size || 'm',
            logical_canvas: { s: '212x212', m: '436x212', l: '436x436', xl: '660x436' },
            // What a widget writes: a root-relative path of its own page, read through the DSH
            // page wherever the board is opened from — no host, no port. local_base_url is the
            // loopback address, for a shell on this machine while DSH runs.
            proxy_prefix: `/api/apps/${encodeURIComponent(app.id)}/integrations/<name>/proxy/<path>`,
            local_base_url: store.getBaseUrl(),
            notify_endpoint: `${isRemote() ? remote.getRemoteUrl() : store.getBaseUrl()}/api/notify`,
            rules: [
              'Hard constraints (lint-checked by Hearth): colors only from kit tokens (--t1 --t2 --t3 --card --card-2 --line --line-2 --accent --ok --warn --bad --track), never hex/rgb/hsl; no external CDN, fonts, styles or scripts; no infinite animation; no scrolling; no <button>/<input>/<form> inside a home-screen card. Set data-size="<size>" on <html> so --pad/--hero follow the canvas.',
              'Canvas: logical canvas s 212x212, m 436x212, l 436x436, xl 660x436, scaled by the host to the card. Lay out with width:100% / flex (flex:1; min-height:0), never fixed outer pixel sizes; single-line text gets min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; numbers get font-variant-numeric: tabular-nums.',
              'Data: pages run inside sandbox="allow-scripts" without an origin. Read upstream data only through the read-only integration proxy at proxy_prefix (GET/HEAD only), written root-relative exactly as given — never with a host and port, never http://127.0.0.1 — and point <img> at it the same way; the DSH page carries these reads for the widget. Secrets are write-only (hearth_integration_set) and never returned by any API or tool.',
              'Fallbacks: loading, empty, 401 (key missing) and fetch failure each render a short placeholder state, never an error or a retry storm.',
              'Design is yours: layout, hierarchy, visual means and what to leave out. Hearth sets no layout and has no standard template; kit classes (.w .wh .hero .lead .capn .bar .stats .spark .list .row .chip .cnt .cells .dot .kpis .kpi .panel .split .skel) are an optional menu, not a skeleton, and inline SVG / canvas is fine with kit colors. Treat user references (crops, screenshots, pages) as information, not layout. Before writing HTML, state in your reply (up to 5 lines): the one message that matters most, what else stays, the visual means and why it suits this app.',
            ],
          };
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_integration_set',
      description: 'Register or update a data source (integration) on an app with a write-only secret. Never returns the plaintext secret — only key_set and masked key_hint.',
      parameters: {
        type: 'object',
        properties: {
          app_id: { type: 'string' },
          name: { type: 'string', description: 'Integration slug name, e.g. github-api' },
          kind: { type: 'string', enum: ['api', 'cli', 'local'] },
          base_url: { type: 'string', description: 'Upstream HTTP(S) base URL for read-only proxy' },
          auth_header: { type: 'string', description: 'Header name for secret injection (default Authorization)' },
          auth_prefix: { type: 'string', description: 'Header value prefix (default "Bearer ")' },
          secret: { type: 'string', description: 'Optional secret token (write-only; never returned or logged)' },
          note: { type: 'string' },
        },
        required: ['app_id', 'name'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          const integration = isRemote()
            ? await remote.upsertIntegration(args?.app_id, args || {})
            : store.upsertIntegration(args?.app_id, args || {});
          return {
            integration,
            // Root-relative, as a widget writes it (hearth_task_open proxy_prefix).
            proxy_base: `/api/apps/${encodeURIComponent(args.app_id)}/integrations/${encodeURIComponent(integration.name)}/proxy/`,
          };
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_notify',
      description: 'Send a notification on behalf of an app to Hearth Notification Center (with deduplication, per-app mute, DND quiet hours, live sidebar badge, and Bark phone push when configured).',
      parameters: {
        type: 'object',
        properties: {
          app_id: { type: 'string' },
          title: { type: 'string' },
          body: { type: 'string' },
          level: { type: 'string', enum: ['info', 'warn', 'error', 'passive', 'active', 'timeSensitive', 'critical'] },
          dedupe_key: { type: 'string', description: 'Optional deduplication key within dedupe_window' },
          dedupe_window: { type: 'number', description: 'Dedupe window in seconds (default 86400)' },
          url: { type: 'string', description: 'Optional URL opened when tapping Bark push' },
          icon: { type: 'string', description: 'Optional HTTP(S) PNG/JPEG icon URL for Bark push (defaults to app icon_url, then Hearth icon)' },
        },
        required: ['app_id', 'title'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          if (isRemote() && !isOwn(args?.app_id)) {
            // The formal Hearth's center, under the key it issued for the app and this plugin holds.
            return await remote.sendFormalNotify(args?.app_id, {
              title: args?.title,
              body: args?.body || '',
              level: args?.level || 'info',
              dedupe_key: args?.dedupe_key || '',
              dedupe_window: args?.dedupe_window ?? 86400,
              url: args?.url || '',
              icon: args?.icon || '',
            });
          }
          return await store.sendNotification({
            appId: args?.app_id,
            title: args?.title,
            body: args?.body || '',
            level: args?.level || 'info',
            dedupeKey: args?.dedupe_key || '',
            dedupeWindowSec: args?.dedupe_window ?? 86400,
            url: args?.url || '',
            icon: args?.icon || '',
          });
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_connect_remote',
      description: 'Connect or disconnect this DSH Hearth plugin to/from an existing formal Hearth server (e.g. http://192.168.1.10:7700 or https://host.tailnet.ts.net). On the first connect, apps made in this plugin are pushed to the formal Hearth — to the end of its board, with their cards, previews and data sources; from then on the formal Hearth holds the one set (app registry, theme, home screen name, quiet hours, Bark devices), changed in real time from either side, and notifications use the formal notify keys. After a sync the reply may carry layout_mode null: ask the user whether this panel keeps the same layout as the formal Hearth (follow) or arranges its own (independent), then record the answer with action=set_layout_mode; until then the panel follows the formal board.',
      parameters: {
        type: 'object',
        properties: {
          action: { type: 'string', enum: ['status', 'connect', 'disconnect', 'set_layout_mode'] },
          url: { type: 'string', description: 'Formal Hearth URL (required when action="connect")' },
          layout_mode: {
            type: 'string',
            enum: LAYOUT_MODES,
            description: 'For action=set_layout_mode, the user\'s answer: follow (this panel shows and edits the formal Hearth\'s own board) or independent (this panel arranges its own copy of the board)',
          },
        },
        required: ['action'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          if (!remote) return { mode: 'local', url: '' };
          if (args?.action === 'set_layout_mode') {
            if (!LAYOUT_MODES.includes(args?.layout_mode)) {
              return wrapErr(Object.assign(new Error('set_layout_mode needs layout_mode'), {
                code: 'invalid_layout_mode',
                fix_hint: 'Ask the user, then pass layout_mode "follow" (the same board as the formal Hearth) or "independent" (this panel arranges its own).',
              }));
            }
            const out = await remote.setLayoutMode(args.layout_mode);
            return {
              ...out,
              note: args.layout_mode === 'follow'
                ? '主屏布局与正式版一致：在这边的排布、尺寸改动直接写回正式版。'
                : '主屏布局已独立：以正式版当前布局为起点，之后两边互不影响。',
            };
          }
          if (args?.action === 'connect') {
            const out = await remote.connect(args?.url);
            // The notify keys the formal Hearth issued for pushed apps are shown this once; and
            // until the user has answered the layout question, the agent asks it.
            const asked = out.layout_mode == null
              ? { ask_user: '这块面板的主屏布局：和正式版保持一致（follow），还是使用独立布局（independent）？问完后用 action="set_layout_mode" 记录；未回答前面板按与正式版一致运行。' }
              : {};
            return { ...out, ...(out.sync?.keys?.length ? { notify_keys: out.sync.keys } : {}), ...asked };
          }
          if (args?.action === 'disconnect') {
            return remote.disconnect();
          }
          return remote.getConnection();
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
  ];
}
