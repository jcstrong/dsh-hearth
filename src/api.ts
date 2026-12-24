import type {
  BarkDeliveryResult,
  BarkDevice,
  BootPayload,
  CardSize,
  DndState,
  HearthApp,
  HearthIntegration,
  HearthLayout,
  HearthTheme,
  HearthThemeParams,
  LayoutMode,
  LayoutItem,
  NotificationItem,
  RemoteConnectionInfo,
} from './types';
import type { EmbedCheck } from '../../../hearth/web/src/lib/types';

export const API_PREFIX = '/_hearth';
const enc = encodeURIComponent;

/** A refused request: the server's message, with its code and status for the cases the board handles itself. */
export class HearthApiError extends Error {
  code: string;
  status: number;
  constructor(message: string, code: string, status: number) {
    super(message);
    this.name = 'HearthApiError';
    this.code = code;
    this.status = status;
  }
}

async function req<T>(method: string, subPath: string, body?: unknown): Promise<T> {
  const res = await fetch(`${API_PREFIX}${subPath}`, {
    method,
    cache: 'no-store',
    headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let parsed: unknown = undefined;
  if (text) {
    try { parsed = JSON.parse(text); } catch { parsed = text; }
  }
  if (!res.ok) {
    const msg = typeof parsed === 'object' && parsed && 'message' in parsed
      ? String((parsed as { message: unknown }).message)
      : `HTTP ${res.status}`;
    const code = typeof parsed === 'object' && parsed && 'code' in parsed ? String((parsed as { code: unknown }).code) : '';
    throw new HearthApiError(msg, code, res.status);
  }
  return parsed as T;
}

export const hearthApi = {
  boot: () => req<BootPayload>('GET', '/api/boot'),
  updateSite: (patch: { name: string }) => req<{ name: string }>('PUT', '/api/settings', patch),
  updateTheme: (patch: Partial<HearthThemeParams>) => req<HearthTheme>('PUT', '/api/theme', patch),
  saveLayout: (items: LayoutItem[], opts?: { base_version?: number; hidden?: string[] }) =>
    req<HearthLayout>('PUT', '/api/layout', { items, ...(opts || {}) }),

  getConnection: () => req<RemoteConnectionInfo>('GET', '/api/connection'),
  testConnection: (url: string) => req<{ url: string; version: string; host_name: string }>('POST', '/api/connection/test', { url }),
  /** Connects, then pushes this plugin's apps to the formal Hearth (see `sync`). */
  connectRemote: (url: string) => req<RemoteConnectionInfo & {
    sync?: { pushed: string[]; kept: string[]; failed: { id: string; reason: string }[]; keys: { id: string; name: string; notify_key: string }[] };
  }>('PUT', '/api/connection', { url }),
  disconnectRemote: () => req<RemoteConnectionInfo>('DELETE', '/api/connection'),
  clearSyncReport: () => req<{ cleared: boolean }>('DELETE', '/api/connection/sync-report'),
  /** Records the user's answer: the formal Hearth's own board, or this panel's arrangement of it. */
  setLayoutMode: (layout_mode: LayoutMode) => req<RemoteConnectionInfo>('PUT', '/api/connection/layout-mode', { layout_mode }),
  /** An independent layout starts over as a copy of the formal board; refused while following it. */
  importFormalLayout: () => req<HearthLayout>('POST', '/api/connection/import-layout'),
  /** The formal Hearth's look at an embedded page; 404 unless connected. */
  embedCheck: (appId: string, name: string) =>
    req<EmbedCheck>('GET', `/api/apps/${enc(appId)}/widgets/${enc(name)}/embed-check`),

  createApp: (body: { id?: string; name: string; description?: string; workdir?: string; size?: CardSize; html?: string }) =>
    req<{ app: HearthApp; notify_key?: string }>('POST', '/api/apps', body),
  /** One app with its full archive (integrations, key hint, whether a formal key is held). */
  getApp: (id: string) => req<HearthApp>('GET', `/api/apps/${enc(id)}`),
  addLinkApp: (body: { name: string; url: string; description?: string; workdir?: string; size?: CardSize }) =>
    req<{ app: HearthApp; notify_key?: string }>('POST', '/api/apps/link', body),
  updateApp: (id: string, patch: Partial<Pick<HearthApp, 'name' | 'description' | 'workdir' | 'size' | 'notify_note' | 'preview_url' | 'external_url' | 'icon_url'>>) =>
    req<HearthApp>('PUT', `/api/apps/${enc(id)}`, patch),
  deleteApp: (id: string) => req<{ deleted: boolean }>('DELETE', `/api/apps/${enc(id)}`),
  muteApp: (id: string, until: number | null) => req<HearthApp>('POST', `/api/apps/${enc(id)}/mute`, { until }),
  rotateNotifyKey: (id: string) => req<{ notify_key: string; key_hint: string }>('POST', `/api/apps/${enc(id)}/notify-key`),
  testAppNotify: (id: string) => req<{ id: number; bark: BarkDeliveryResult[]; suppressed_dnd: boolean; suppressed_muted: boolean }>('POST', `/api/apps/${enc(id)}/notify-test`),

  removeWidget: (appId: string, name: string) => req<HearthApp>('DELETE', `/api/apps/${enc(appId)}/widgets/${enc(name)}`),

  saveIntegration: (
    appId: string,
    input: { name: string; kind?: string; base_url: string; auth_header?: string; auth_prefix?: string; secret?: string; note?: string },
  ) => req<HearthIntegration>('POST', `/api/apps/${enc(appId)}/integrations`, input),
  deleteIntegration: (appId: string, name: string) => req<{ deleted: boolean }>('DELETE', `/api/apps/${enc(appId)}/integrations/${enc(name)}`),

  recentNotifications: (limit = 50) =>
    req<{ items: NotificationItem[]; unread: number; seen_up_to: number }>('GET', `/api/notifications/recent?limit=${limit}`),
  markSeen: (upToId?: number) => req<{ seen_up_to: number; unread: number }>('POST', '/api/notifications/seen', { up_to_id: upToId }),

  setDnd: (dnd: DndState) => req<DndState>('PUT', '/api/notify/dnd', dnd),

  listBarkDevices: () => req<BarkDevice[]>('GET', '/api/notify/devices'),
  addBarkDevice: (input: { name: string; key: string; server?: string }) => req<BarkDevice>('POST', '/api/notify/devices', input),
  removeBarkDevice: (name: string) => req<{ deleted: boolean }>('DELETE', `/api/notify/devices/${enc(name)}`),
  testBarkAll: () => req<BarkDeliveryResult[]>('POST', '/api/notify/devices/test'),
  testBarkOne: (name: string) => req<BarkDeliveryResult[]>('POST', `/api/notify/devices/${enc(name)}/test`),

  watchSnapshot: () => req<Record<string, unknown>>('GET', '/api/watch/snapshot'),
  updateWatchRules: (patch: Record<string, unknown>) => req<Record<string, unknown>>('PUT', '/api/watch/rules', patch),
  testWatchNotify: () => req<Record<string, unknown>>('POST', '/api/watch/test'),
  restoreBuiltinWatch: () => req<{ restored: boolean; app: HearthApp }>('POST', '/api/builtin/dsh-watch/restore'),
};
