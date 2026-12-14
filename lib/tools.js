// Native DSH Agent tools for DSH Hearth (automatically routes to formal Hearth when connected)
// All tool outputs strictly exclude plaintext secrets (only key_hint masks).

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
      description: 'Create or update a web app on Hearth. In local mode, static files are stored in $DSH_HOME/hearth/apps/<id>/ and a one-time notify_key is returned. When connected to a remote formal Hearth, use url to register a link app or guide publishing on the formal host. Supports all 5 card sizes: icon (1x1), s (2x2), m (4x2), l (4x4), xl (8x4).',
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
            return wrapErr(Object.assign(
              new Error('当前已连接远端正式版 Hearth，纯 HTTP 暂不支持直接上传本机静态目录。'),
              {
                code: 'remote_static_publish_unsupported',
                fix_hint: '若登记外部/已有服务链接请传 url；若要给已有应用添加组件请直接调用 hearth_widget_set；若要在远端主机部署新静态/后端服务请通过 SSH 在正式版主机执行 hearth app publish。',
              },
            ));
          }
          return store.publishApp(args || {});
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_widget_set',
      description: 'Attach or update a live widget card (source="template" or source="page") or Quick Look preview page (as_preview=true) on an existing Hearth app (works in both local and connected formal Hearth modes). Never create a duplicate app just to add a widget.',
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
          template_data: {
            type: 'object',
            description: 'Structured data when source="template": { label, metric, unit?, sub?, badge?, status?: "ok"|"warn"|"bad", progress?: 0..100, items?: [{ label, value, status? }] }',
          },
        },
        required: ['app_id', 'source'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          const app = isRemote()
            ? await remote.upsertWidget(args?.app_id, args || {})
            : store.upsertWidget(args?.app_id, args || {});
          return { app };
        } catch (err) {
          return wrapErr(err);
        }
      },
    },
    {
      name: 'hearth_task_open',
      description: 'Read an existing app safe archive (masked data sources, never plaintext secrets), read-only proxy base URL, and Hearth widget design contract before authoring a widget or preview.',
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
          const base = isRemote() ? '' : store.getBaseUrl();
          return {
            mode: isRemote() ? 'remote' : 'local',
            app,
            task: args?.task || 'widget',
            size: args?.size || 'm',
            logical_canvas: { s: '212x212', m: '436x212', l: '436x436', xl: '660x436' },
            proxy_prefix: `${base}/api/apps/${encodeURIComponent(app.id)}/integrations/<name>/proxy/<path>`,
            notify_endpoint: `${isRemote() ? remote.getRemoteUrl() : store.getBaseUrl()}/api/notify`,
            rules: [
              'Use semantic CSS tokens injected by kit.css (--t1, --t2, --t3, --card, --card-2, --line, --accent, --ok, --warn, --bad, --pad). Never hardcode hex UI colors.',
              'Widget pages run inside sandbox="allow-scripts" (Origin: null). Read upstream data via the read-only integration proxy (GET/HEAD only).',
              'Secrets are write-only and never returned by any API or tool.',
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
            proxy_base: `${isRemote() ? '' : store.getBaseUrl()}/api/apps/${encodeURIComponent(args.app_id)}/integrations/${encodeURIComponent(integration.name)}/proxy/`,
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
          if (isRemote()) {
            return await remote.testAppNotify(args?.app_id);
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
      description: 'Connect or disconnect this DSH Hearth plugin to/from an existing formal Hearth server (e.g. http://192.168.1.10:7700 or https://host.tailnet.ts.net). Once connected, all reads, edits, notifications, and SSE updates sync directly with formal Hearth in real time.',
      parameters: {
        type: 'object',
        properties: {
          action: { type: 'string', enum: ['status', 'connect', 'disconnect'] },
          url: { type: 'string', description: 'Formal Hearth URL (required when action="connect")' },
        },
        required: ['action'],
      },
      output: jsonOut({ type: 'object' }),
      async execute(args) {
        try {
          if (!remote) return { mode: 'local', url: '' };
          if (args?.action === 'connect') {
            return await remote.connect(args?.url);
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
