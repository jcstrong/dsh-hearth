import { useEffect, useState } from 'react';
import { compactFill } from '../../../hearth/web/src/grid/order';
import { connectEvents } from '../../../hearth/web/src/lib/sse';
import type { Grid } from '../../../hearth/web/src/lib/types';
import { HearthApiError, API_PREFIX, hearthApi } from './api';
import type {
  BarkDevice,
  DndState,
  HearthApp,
  HearthLayout,
  HearthTheme,
  LayoutItem,
  NotificationItem,
  RemoteConnectionInfo,
  SettingsPage,
  SidePanelKind,
} from './types';

export interface ContextMenuState {
  itemKey: string;
  appId: string;
  x: number;
  y: number;
  maxW: number;
  maxH: number;
}

export interface HearthStoreState {
  boot: 'loading' | 'ready' | 'error';
  error: string | null;
  connection: 'open' | 'down';
  siteName: string;
  apps: HearthApp[];
  layout: HearthLayout | null;
  theme: HearthTheme | null;
  /** A one-time notice the Host asks the board to show ('band_rows' after the row-default upgrade). */
  themeNotice: 'band_rows' | null;
  unread: number;
  dnd: DndState;
  barkDevices: BarkDevice[];
  localBaseUrl: string;
  remote: RemoteConnectionInfo;
  notifications: NotificationItem[];

  // Browsing & edit state preserved across DSH panel switches
  selectedKey: string | null;
  scrollLeft: number;
  searchQuery: string;
  editing: boolean;
  savingLayout: boolean;
  editDraft: LayoutItem[] | null;
  undoStack: LayoutItem[][];
  redoStack: LayoutItem[][];
  sidePanel: SidePanelKind;
  bellOpen: boolean;
  bellSeenAtOpen: number;
  previewAppId: string | null;
  contextMenu: ContextMenuState | null;
  settingsPage: SettingsPage | null;
  toast: { id: number; text: string } | null;
}

const initialState: HearthStoreState = {
  boot: 'loading',
  error: null,
  connection: 'open',
  siteName: 'Hearth',
  apps: [],
  layout: null,
  theme: null,
  themeNotice: null,
  unread: 0,
  dnd: { enabled: false, windows: [{ start: '00:30', end: '07:30' }] },
  barkDevices: [],
  localBaseUrl: '',
  remote: { mode: 'local', url: '' },
  notifications: [],
  selectedKey: null,
  scrollLeft: 0,
  searchQuery: '',
  editing: false,
  savingLayout: false,
  editDraft: null,
  undoStack: [],
  redoStack: [],
  sidePanel: null,
  bellOpen: false,
  bellSeenAtOpen: 0,
  previewAppId: null,
  contextMenu: null,
  settingsPage: null,
  toast: null,
};

let state: HearthStoreState = { ...initialState };
const listeners = new Set<() => void>();
let sseDisposer: (() => void) | null = null;
let started = false;
let toastSeq = 0;
let toastTimer: number | null = null;

export const CREATE_APP_PROMPT =
  '请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。\n我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：\n';

/** The same request, opened on what the user was just searching for. */
export const createAppPromptFor = (keyword: string): string =>
  `请使用 DSH Hearth 工具（hearth_app_publish / hearth_widget_set）帮我创建一个本机自托管网页，并配一张实时组件卡片放到 Hearth 主屏。\n我的需求（网页功能/数据来源/通知功能/组件尺寸/预览样式 等）：\n我想找一个「${keyword}」相关的网页或小工具。\n`;

export const INSTALL_FORMAL_HEARTH_PROMPT = '请阅读https://gethearth.pages.dev/，为我安装hearth正式版';

export function getHearthState(): HearthStoreState {
  return state;
}

export function patchHearthState(patch: Partial<HearthStoreState>): void {
  state = { ...state, ...patch };
  for (const fn of [...listeners]) fn();
}

export function useHearthStore<T>(selector: (s: HearthStoreState) => T): T {
  const [value, setValue] = useState(() => selector(state));
  useEffect(() => {
    const sync = () => setValue(selector(state));
    listeners.add(sync);
    sync();
    return () => { listeners.delete(sync); };
  }, []);
  return value;
}

export function showToast(text: string, durationMs = 3000): void {
  const id = ++toastSeq;
  patchHearthState({ toast: { id, text } });
  if (toastTimer !== null) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    if (state.toast?.id === id) patchHearthState({ toast: null });
  }, durationMs);
}

// ---- Edit Mode Session Helpers ----
export function cloneItems(items: readonly LayoutItem[]): LayoutItem[] {
  return items.map((it) => ({ ...it }));
}

export function enterEditMode(initialSidePanel: SidePanelKind = null): void {
  const items = state.layout?.items ?? [];
  patchHearthState({
    editing: true,
    editDraft: cloneItems(items),
    undoStack: [],
    redoStack: [],
    sidePanel: initialSidePanel,
    bellOpen: false,
    previewAppId: null,
    contextMenu: null,
    searchQuery: '',
  });
}

export function pushEditDraft(nextItems: LayoutItem[]): void {
  if (!state.editing || !state.editDraft) return;
  patchHearthState({
    undoStack: [...state.undoStack.slice(-49), cloneItems(state.editDraft)],
    redoStack: [],
    editDraft: cloneItems(nextItems),
  });
}

export function undoEditDraft(): void {
  if (!state.editing || !state.editDraft || state.undoStack.length === 0) return;
  const prev = state.undoStack[state.undoStack.length - 1];
  patchHearthState({
    undoStack: state.undoStack.slice(0, -1),
    redoStack: [...state.redoStack, cloneItems(state.editDraft)],
    editDraft: cloneItems(prev),
  });
}

export function redoEditDraft(): void {
  if (!state.editing || !state.editDraft || state.redoStack.length === 0) return;
  const next = state.redoStack[state.redoStack.length - 1];
  patchHearthState({
    redoStack: state.redoStack.slice(0, -1),
    undoStack: [...state.undoStack, cloneItems(state.editDraft)],
    editDraft: cloneItems(next),
  });
}

export function compactEditDraft(grid: Grid): void {
  if (!state.editing || !state.editDraft) return;
  const compacted = compactFill(state.editDraft, grid, false);
  if (!compacted) {
    showToast('当前主屏已紧密排布，没有可消除的空隙');
    return;
  }
  pushEditDraft(compacted as LayoutItem[]);
  showToast('已补空重排');
}

export async function commitEditMode(): Promise<void> {
  if (!state.editing || !state.editDraft || state.savingLayout) return;
  patchHearthState({ savingLayout: true });
  try {
    const saved = await hearthApi.saveLayout(state.editDraft, {
      base_version: state.layout?.version,
      hidden: state.layout?.hidden,
    });
    patchHearthState({
      layout: saved,
      editing: false,
      savingLayout: false,
      editDraft: null,
      undoStack: [],
      redoStack: [],
      sidePanel: null,
      contextMenu: null,
    });
    showToast('主屏布局已保存');
  } catch (e) {
    patchHearthState({ savingLayout: false });
    const msg = e instanceof Error ? e.message : String(e);
    // While the board follows a formal Hearth, a save based on a board it has moved on from is
    // refused there (409 layout_conflict); the server names the case in its code, not its message.
    const conflict = (e instanceof HearthApiError && (e.code === 'layout_conflict' || e.status === 409))
      || msg.includes('conflict') || msg.includes('409');
    if (conflict) {
      showToast('布局保存冲突，正在重新加载…', 4500);
      void refreshBoot();
    } else {
      showToast(`保存布局失败：${msg}`);
    }
  }
}

export function cancelEditMode(): void {
  patchHearthState({
    editing: false,
    savingLayout: false,
    editDraft: null,
    undoStack: [],
    redoStack: [],
    sidePanel: null,
    contextMenu: null,
  });
}

export async function refreshBoot(): Promise<void> {
  try {
    const data = await hearthApi.boot();
    patchHearthState({
      boot: 'ready',
      error: null,
      siteName: data.site?.name || 'Hearth',
      apps: data.apps || [],
      layout: data.layout,
      theme: data.theme,
      themeNotice: data.theme_notice ?? null,
      unread: Number(data.unread || 0),
      dnd: data.dnd || state.dnd,
      barkDevices: data.bark_devices || [],
      localBaseUrl: data.local_base_url || '',
      remote: data.remote || { mode: 'local', url: '' },
    });
  } catch (e) {
    patchHearthState({
      boot: state.boot === 'ready' ? 'ready' : 'error',
      error: e instanceof Error ? e.message : String(e),
    });
  }
}

export async function refreshNotifications(): Promise<void> {
  try {
    const data = await hearthApi.recentNotifications(50);
    patchHearthState({ notifications: data.items, unread: data.unread });
  } catch {}
}

// Opening the bell marks everything read immediately (matching original Hearth bell.ts),
// while keeping bellSeenAtOpen so newly arrived rows retain their blue dot until the drawer closes.
export async function openBell(): Promise<void> {
  patchHearthState({ bellOpen: true, contextMenu: null });
  try {
    const data = await hearthApi.recentNotifications(50);
    patchHearthState({
      notifications: data.items,
      unread: data.unread,
      bellSeenAtOpen: data.seen_up_to,
    });
    const maxId = data.items.reduce((m, n) => Math.max(m, n.id), 0);
    if (maxId > 0 && (data.unread > 0 || maxId > data.seen_up_to)) {
      const res = await hearthApi.markSeen(maxId);
      patchHearthState({ unread: res.unread });
    }
  } catch {}
}

export function startHearthSync(): void {
  if (started) return;
  started = true;
  void refreshBoot();
  sseDisposer = connectEvents(
    {
      onEvent(ev) {
        const type = ev.type as string;
        const data = (ev as unknown as { data?: Record<string, unknown> }).data || {};
        // A formal Hearth names a changed home screen name only in its change log event.
        const renamedElsewhere = type === 'change.recorded' && data.kind === 'settings';
        if (type === 'apps.changed' || type === 'layout.changed' || type === 'theme.changed' || type === 'settings.changed' || renamedElsewhere) {
          void refreshBoot();
        } else if (type === 'notifications.changed') {
          const d = data;
          if (typeof d.unread === 'number') patchHearthState({ unread: d.unread });
          if (d.dnd) patchHearthState({ dnd: d.dnd as DndState });
          if (d.bark_changed) void refreshBoot();
          void refreshNotifications();
        }
      },
      onReconnect() {
        void refreshBoot();
        if (state.bellOpen) void refreshNotifications();
      },
      onState(conn) {
        patchHearthState({ connection: conn });
      },
    },
    `${API_PREFIX}/api/events`,
  );
}

export function stopHearthSync(): void {
  if (sseDisposer) {
    sseDisposer();
    sseDisposer = null;
  }
  if (toastTimer !== null) {
    window.clearTimeout(toastTimer);
    toastTimer = null;
  }
  started = false;
}

export function openAppExternal(app: Pick<HearthApp, 'local_url' | 'url' | 'name'>): void {
  const target = app.local_url || app.url;
  if (!target) {
    showToast('这个网页暂无可打开的地址');
    return;
  }
  window.open(target, '_blank', 'noopener,noreferrer');
}
