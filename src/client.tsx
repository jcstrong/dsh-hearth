import React, { Component, useEffect, useLayoutEffect, useRef } from 'react';
import { applyTheme, resolveMode } from '../../../hearth/web/src/design/theme';
import { hearthApi, isRuntimePath, RUNTIME_BASE, runtimePageApp, type RuntimeReadResult } from './api';
import { BoardView } from './BoardView';
import { EditDrawers } from './EditDrawers';
import { Overlays } from './Overlays';
import { SettingsModal } from './SettingsModal';
import {
  cancelEditMode,
  getHearthState,
  patchHearthState,
  redoEditDraft,
  undoEditDraft,
  commitEditMode,
  refreshBoot,
  startHearthSync,
  stopHearthSync,
  useHearthStore,
} from './store';
import type { ThemeMode } from './types';

declare const __HEARTH_LITE_SCOPED_CSS__: string;

const PANEL_ID = 'dsh-hearth';

// Panel-level crash isolation so any unexpected UI error never blanks DSH
class PanelErrorBoundary extends Component<{ children: React.ReactNode }, { err: string | null }> {
  state = { err: null as string | null };
  static getDerivedStateFromError(error: unknown) {
    return { err: error instanceof Error ? error.message : String(error) };
  }
  render() {
    if (this.state.err) {
      return (
        <div style={{ padding: 32, fontFamily: 'system-ui, sans-serif' }}>
          <h2 style={{ fontSize: 16, marginBottom: 8 }}>DSH Hearth 渲染异常</h2>
          <p style={{ fontSize: 13, opacity: 0.75, marginBottom: 14 }}>{this.state.err}</p>
          <button type="button" onClick={() => this.setState({ err: null })}>
            重新加载主屏
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Sidebar entry icon (Hearth house + warm flame)
function HearthSidebarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z"
        fill="#D9581A"
      />
    </svg>
  );
}

// Sidebar trailing unread notification badge (updates live via SSE; adapts to collapsed rail)
function HearthSidebarBadge({ wide = true }: { wide?: boolean }) {
  const unread = useHearthStore((s) => s.unread);
  if (unread <= 0) return null;
  if (!wide) {
    return (
      <span
        data-hearth-sidebar-badge="true"
        aria-label={`${unread} 条未读通知`}
        style={{
          display: 'block',
          width: 7,
          height: 7,
          borderRadius: '50%',
          background: 'var(--dsw-alias-state-error-primary, #D03833)',
        }}
      />
    );
  }
  return (
    <span
      data-hearth-sidebar-badge="true"
      aria-label={`${unread} 条未读通知`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 18,
        height: 18,
        padding: '0 5px',
        borderRadius: 9,
        fontSize: 11,
        fontWeight: 600,
        background: 'var(--dsw-alias-state-error-primary, #D03833)',
        color: '#FFFFFF',
        lineHeight: 1,
      }}
    >
      {unread > 99 ? '99+' : unread}
    </span>
  );
}

interface MainPanelProps {
  onStartAgentSession: (prompt: string) => void;
  onOpenSession?: (sessionId: string) => void;
  useTheme?: <R>(sel: (s: { active?: { colorScheme?: string }; resolved?: string }) => R) => R;
}

function HearthMainPanel({ onStartAgentSession, onOpenSession, useTheme }: MainPanelProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const theme = useHearthStore((s) => s.theme);
  const editing = useHearthStore((s) => s.editing);
  const sidePanel = useHearthStore((s) => s.sidePanel);
  const dshPrefersDark = useTheme
    ? useTheme((t) => (t?.active?.colorScheme ?? t?.resolved) === 'dark')
    : false;

  useEffect(() => {
    startHearthSync();
    // Move keyboard focus into the Hearth panel as soon as it opens from the left sidebar
    const raf = requestAnimationFrame(() => {
      rootRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const concreteMode: ThemeMode = theme
    ? resolveMode(theme.params.mode, dshPrefersDark)
    : dshPrefersDark
      ? 'dark'
      : 'light';

  // Apply exact Hearth OKLCH tokens strictly onto `.hearth-root` (zero document.documentElement pollution)
  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || !theme) return;
    applyTheme(el, theme as unknown as Parameters<typeof applyTheme>[1], dshPrefersDark, []);
    el.dataset.device = 'desktop';
  }, [theme, dshPrefersDark]);

  // Bridge between the panel's sandboxed widget frames and the signed-in DSH page. A frame runs
  // without an origin, so every request it makes is cross-site and carries no cookie — which the
  // Host's source policy refuses. The frame asks, and the page, which holds the credentials, calls
  // the Host for it: the built-in "Agent 值守" (dsh-watch) with its own actions, every widget page
  // served under the runtime prefix with its reads of the runtime surface (lib/runtime-page.js).
  useEffect(() => {
    const onMessage = async (e: MessageEvent) => {
      const data = e.data;
      if (!data || typeof data !== 'object') return;
      const s = getHearthState();
      // A frame is matched by its window, never by what the message says about itself.
      //   - the board's resident widget card (always mounted) may only read the snapshot;
      //   - the Space Quick Look preview may also change rules, send a test, and open sessions.
      const frameOf = (selector: string): HTMLIFrameElement | null => {
        const frame = rootRef.current?.querySelector<HTMLIFrameElement>(selector);
        return frame && e.source === frame.contentWindow ? frame : null;
      };
      const framePath = (frame: HTMLIFrameElement): string => {
        try {
          return new URL(frame.src, window.location.href).pathname;
        } catch {
          return '';
        }
      };
      /** A widget frame of the panel whose page is served under the runtime prefix: the frames the relay answers. */
      const runtimeFrameOf = (): HTMLIFrameElement | null => {
        const frames = rootRef.current?.querySelectorAll<HTMLIFrameElement>('iframe');
        if (!frames) return null;
        for (const frame of frames) {
          if (e.source !== frame.contentWindow) continue;
          return framePath(frame).startsWith(`${RUNTIME_BASE}/`) ? frame : null;
        }
        return null;
      };

      if (data.type === 'hearth-runtime:fetch') {
        // A widget page's read of the runtime surface. Its own app's paths only — another app's
        // proxy is not its business — GET and HEAD only; the Host validates the path again.
        const id = typeof data.id === 'string' ? data.id : '';
        const pathAndSearch = typeof data.path === 'string' ? data.path : '';
        const method = data.method === 'HEAD' ? 'HEAD' : 'GET';
        const shown = runtimeFrameOf();
        const appId = shown ? runtimePageApp(framePath(shown)) : null;
        const appPrefix = appId ? encodeURIComponent(appId) : null;
        const own = appPrefix !== null && (
          pathAndSearch.startsWith(`/api/apps/${appPrefix}/`) || pathAndSearch.startsWith(`/apps/${appPrefix}/`) || pathAndSearch.startsWith(`/w/${appPrefix}/`)
        );
        if (!id || !own || !isRuntimePath(pathAndSearch.split('?')[0])) return;
        const raw = (data.headers && typeof data.headers === 'object' ? data.headers : {}) as Record<string, unknown>;
        const accept = typeof raw.accept === 'string' ? raw.accept.slice(0, 300) : undefined;
        let result: RuntimeReadResult;
        try {
          result = await hearthApi.runtimeRead(pathAndSearch, { method, accept });
        } catch {
          result = { ok: false, status: 0, statusText: '', headers: {}, body: null };
        }
        try {
          (e.source as Window).postMessage({ type: 'hearth-runtime:result', id, ...result }, '*');
        } catch {}
        return;
      }

      if (data.type !== 'hearth-watch:action') return;
      // Only the dsh-watch frames may drive the Host, and the source decides what they may ask for:
      //   - the board's resident widget card (always mounted) may only read the snapshot;
      //   - the Space Quick Look preview may also change rules, send a test, and open sessions.
      // Any other iframe — another app's widget, a page outside the panel — is ignored entirely.
      const action = String(data.action || '');
      const payload = (data.payload && typeof data.payload === 'object') ? (data.payload as Record<string, unknown>) : {};
      const previewFrame = s.previewAppId === 'dsh-watch'
        ? frameOf('[data-hearth-preview-modal] iframe')
        : null;
      const cardFrame = previewFrame ? null : frameOf('[data-hearth-tile="dsh-watch"] iframe');
      const frame = previewFrame || cardFrame;
      if (!frame) return;
      const fromCard = !previewFrame;
      if (fromCard && action !== 'snapshot') return;

      const reqId = typeof data.reqId === 'string' ? data.reqId : '';
      const reply = (ok: boolean, payload?: unknown) => {
        if (!reqId || !e.source) return;
        try {
          (e.source as Window).postMessage({ type: 'hearth-watch:rpc-result', reqId, ok, data: payload }, '*');
        } catch {}
      };

      // And the frame must really be a dsh-watch page, not some other app's widget placed in that slot.
      if (!new RegExp(`^${RUNTIME_BASE}/w/dsh-watch/(preview|main)$`).test(framePath(frame))) return;
      if (action === 'snapshot') {
        try {
          reply(true, await hearthApi.watchSnapshot());
        } catch (err) {
          reply(false, { message: err instanceof Error ? err.message : String(err) });
        }
      } else if (action === 'open-session') {
        const sid = typeof payload.sessionId === 'string' ? payload.sessionId.trim() : '';
        if (sid && onOpenSession) {
          patchHearthState({ previewAppId: null });
          onOpenSession(sid);
          reply(true, { opened: sid });
        } else {
          reply(false);
        }
      } else if (action === 'open-notify-settings') {
        patchHearthState({ previewAppId: null, settingsPage: { kind: 'notify' } });
        reply(true, { opened: 'notify' });
      } else if (action === 'update-rules') {
        try {
          const updated = await hearthApi.updateWatchRules(payload);
          reply(true, updated);
        } catch (err) {
          reply(false, { message: err instanceof Error ? err.message : String(err) });
        }
      } else if (action === 'test-notify') {
        try {
          const out = await hearthApi.testWatchNotify();
          reply(true, out);
        } catch (err) {
          reply(false, { message: err instanceof Error ? err.message : String(err) });
        }
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [onOpenSession]);

  // Scoped Space Quick Look, Arrow selection & Escape shortcuts while Hearth panel is mounted
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const s = getHearthState();
      if (e.code === 'Escape') {
        if (s.contextMenu) { patchHearthState({ contextMenu: null }); e.preventDefault(); }
        else if (s.previewAppId) {
          patchHearthState({ previewAppId: null });
          e.preventDefault();
          rootRef.current?.focus({ preventScroll: true });
        }
        else if (s.bellOpen) { patchHearthState({ bellOpen: false }); e.preventDefault(); }
        else if (s.settingsPage) { patchHearthState({ settingsPage: null }); e.preventDefault(); }
        return;
      }

      if (s.settingsPage || s.bellOpen || s.contextMenu) return;

      const rootEl = rootRef.current;
      if (!rootEl || rootEl.offsetParent === null) return;

      // Edit mode: Cmd/Ctrl+Z undo, Cmd/Ctrl+Shift+Z redo (works even with focus in a drawer form field)
      if (s.editing) {
        if ((e.metaKey || e.ctrlKey) && e.code === 'KeyZ' && !e.altKey) {
          e.preventDefault();
          if (e.shiftKey) redoEditDraft();
          else undoEditDraft();
        }
        return;
      }

      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }

      const insideHearth = Boolean(target && rootEl.contains(target));
      if (insideHearth && (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY')) {
        return;
      }

      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey && !s.previewAppId) {
        const input = rootEl.querySelector<HTMLInputElement>('[data-hearth-search]');
        if (input) {
          e.preventDefault();
          input.focus();
          return;
        }
      }

      if ((e.code === 'ArrowRight' || e.code === 'ArrowLeft') && !s.previewAppId && s.apps.length > 0) {
        if (!insideHearth && target !== document.body && !target?.closest('aside, nav, [role="navigation"]')) return;
        e.preventDefault();
        const idx = s.apps.findIndex((a) => a.id === s.selectedKey);
        const nextIdx = idx < 0
          ? 0
          : (idx + (e.code === 'ArrowRight' ? 1 : -1) + s.apps.length) % s.apps.length;
        patchHearthState({ selectedKey: s.apps[nextIdx].id });
        return;
      }

      if (e.code === 'Space' && s.apps.length > 0) {
        const app = (s.selectedKey ? s.apps.find((a) => a.id === s.selectedKey) : null) || s.apps[0];
        if (app) {
          e.preventDefault();
          e.stopPropagation();
          const closing = s.previewAppId === app.id;
          patchHearthState({
            selectedKey: app.id,
            previewAppId: closing ? null : app.id,
          });
          if (closing) rootRef.current?.focus({ preventScroll: true });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, []);

  // Cmd/Ctrl+Enter commits the layout while editing (focus is often inside a drawer form field)
  useEffect(() => {
    if (!editing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.code === 'Enter') {
        e.preventDefault();
        void commitEditMode();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editing]);

  // Escape closes the side drawer first, then leaves edit mode without saving (no overlay may be open)
  useEffect(() => {
    if (!editing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Escape') return;
      const s = getHearthState();
      if (s.settingsPage || s.bellOpen || s.contextMenu || s.previewAppId) return;
      e.preventDefault();
      e.stopPropagation();
      if (s.sidePanel) {
        patchHearthState({ sidePanel: null });
        return;
      }
      cancelEditMode();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [editing]);

  return (
    <PanelErrorBoundary>
      <div ref={rootRef} className="hearth-root" data-hearth-root="true" tabIndex={-1}>
        <div
          className={editing ? 'app editing' : 'app'}
          data-panel={editing && sidePanel ? 'side' : undefined}
          data-side="right"
        >
          <BoardView mode={concreteMode} onStartAgentSession={onStartAgentSession} />
          <EditDrawers onStartAgentSession={onStartAgentSession} />
          <Overlays mode={concreteMode} onStartAgentSession={onStartAgentSession} />
          <SettingsModal onStartAgentSession={onStartAgentSession} />
        </div>
      </div>
    </PanelErrorBoundary>
  );
}

export const inject = ['slots', 'uiWorkspace'];

export function apply(ctx: {
  slots: {
    inject: (key: string, fn: () => () => void) => () => void;
    register: (meta: Record<string, unknown>, comp: unknown) => () => void;
  };
  uiWorkspace: {
    startSession: (workspaceId?: string, opts?: { prompt?: string; whenDraftExists?: 'append' | 'replace' }) => void;
    openSession?: (target: string) => void;
  };
  effect: (fn: () => (() => void) | void, label?: string) => () => void;
}) {
  ctx.effect(() => {
    const styleEl = document.createElement('style');
    styleEl.dataset.hearthLiteStyle = 'true';
    styleEl.textContent = __HEARTH_LITE_SCOPED_CSS__;
    document.head.appendChild(styleEl);
    startHearthSync();

    return () => {
      styleEl.remove();
      stopHearthSync();
    };
  }, 'dsh-hearth: stylesheet and realtime sync');

  const onStartAgentSession = (prompt: string) => {
    ctx.uiWorkspace.startSession(undefined, { prompt, whenDraftExists: 'append' });
  };

  const onOpenSession = (sessionId: string) => {
    if (typeof ctx.uiWorkspace.openSession === 'function') {
      ctx.uiWorkspace.openSession(sessionId);
    }
  };

  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist',
        id: PANEL_ID,
        order: 15,
        label: 'Hearth',
      },
      HearthSidebarIcon,
    ),
  );

  ctx.slots.inject('sidebar.panellist.trailing', () =>
    ctx.slots.register(
      {
        name: 'sidebar.panellist.trailing',
        id: PANEL_ID,
      },
      HearthSidebarBadge,
    ),
  );

  ctx.slots.inject('main', () =>
    ctx.slots.register(
      {
        name: 'main',
        key: PANEL_ID,
        inject: () => ({ onStartAgentSession, onOpenSession }),
      },
      HearthMainPanel,
    ),
  );
}
