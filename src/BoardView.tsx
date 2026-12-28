import React, { Component, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  BAND_ROWS,
  DESKTOP_COLS,
  boardMetrics,
  gridExtent,
  maxPinnedRow,
  placementRect,
  TOPBAR_BLOCK,
} from '../../../hearth/web/src/grid/metrics';
import {
  EMPTY_GEOMETRY,
  TOP_BLEED,
  boardSize,
  canvasSize,
  getBoardGeometry,
  setBoardGeometry,
} from '../../../hearth/web/src/home/geometry';
import { placeFree, remove } from '../../../hearth/web/src/grid/order';
import { pack } from '../../../hearth/web/src/grid/pack';
import { BellIcon, GearIcon, SearchIcon, SparkleTilesIcon } from '../../../hearth/web/src/home/icons';
import { fadeState, scrollLeftForTrackX, snapAnchors, thumbMetrics, wheelToScrollDelta } from '../../../hearth/web/src/home/scroll';
import { canvasFrameStyle } from '../../../hearth/web/src/lib/canvas';
import { blockContent } from '../../../hearth/web/src/lib/widget';
import type { Grid } from '../../../hearth/web/src/lib/types';
import { EmbedCard } from './embed/EmbedCard';
import { formalApp } from './embed/host';
import { RUNTIME_BASE, toRuntimeUrl } from './api';
import {
  cancelEditMode,
  cloneItems,
  commitEditMode,
  compactEditDraft,
  CREATE_APP_PROMPT,
  createAppPromptFor,
  enterEditMode,
  getHearthState,
  INSTALL_FORMAL_HEARTH_PROMPT,
  openAppExternal,
  openBell,
  patchHearthState,
  pushEditDraft,
  redoEditDraft,
  refreshBoot,
  refreshNotifications,
  undoEditDraft,
  useHearthStore,
} from './store';
import type { HearthApp, HearthWidget, LayoutItem, ThemeMode, WidgetSize } from './types';

/** The empty-state card is one m block (4 x 2 cells), as in Hearth. */
const EMPTY_EXTENT = { cols: 4, rows: 2 };
/** After the last wheel event, snapping comes back this long later (Hearth's Board.tsx WHEEL_IDLE_MS). */
const WHEEL_IDLE_MS = 220;

const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
const MOD = IS_MAC ? '⌘' : 'Ctrl+';
const SHIFT = IS_MAC ? '⇧' : 'Shift+';

// Exact Hearth logo (warm flame #D9581A inside house outline, Apache-2.0)
export function HearthLogo({ size = 22 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M3.5 10.2 12 3.5l8.5 6.7V19.5a1.5 1.5 0 0 1-1.5 1.5H5a1.5 1.5 0 0 1-1.5-1.5z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M12 10c1.7 1.5 2.9 3 2.9 4.7a2.9 2.9 0 0 1-5.8 0c0-1 .5-1.8 1.1-2.5.1.8.6 1.4 1.2 1.6-.3-1.5.1-2.7.6-3.8z"
        fill="#D9581A"
      />
    </svg>
  );
}

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
);

const AgentCreateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10.5 4.5 12 8.5l4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" />
    <path d="M17.5 14v6M14.5 17h6" />
  </svg>
);

const ConnectFormalIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 14a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 6.6" />
    <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-2.4 2.4a4.5 4.5 0 0 0 6.4 6.4L13 17.4" />
  </svg>
);

const CompactIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <path d="M19.5 19.5 14 14M14 18.5V14h4.5" />
  </svg>
);

const UndoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
  </svg>
);

const RedoIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 14 5-5-5-5" />
    <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
  </svg>
);

// Per-tile crash isolation
export class TileBoundary extends Component<
  { appName: string; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="t" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 12, textAlign: 'center' }}>
          <div style={{ fontSize: 12, fontWeight: 600 }}>{this.props.appName}</div>
          <div style={{ fontSize: 11, color: 'var(--t3)' }}>卡片渲染异常</div>
          <button type="button" className="btn" style={{ height: 24, fontSize: 11, padding: '0 8px' }} onClick={() => this.setState({ hasError: false })}>
            重试
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function widgetForSize(app: HearthApp, size: HearthApp['size']): HearthWidget | null {
  if (size === 'icon') return null;
  return (app.widgets || []).find((w) => !w.as_preview && Array.isArray(w.sizes) && w.sizes.includes(size)) ?? null;
}

export function previewWidgetFor(app: HearthApp): { decl: HearthWidget; size: WidgetSize } | null {
  const dedicated = (app.widgets || []).find((w) => w.as_preview);
  if (dedicated) return { decl: dedicated, size: 'l' };
  const order: WidgetSize[] = ['xl', 'l', 'm', 's'];
  for (const sz of order) {
    const found = (app.widgets || []).find((w) => Array.isArray(w.sizes) && w.sizes.includes(sz));
    if (found) return { decl: found, size: sz };
  }
  return null;
}

/**
 * The grid edit operations run on, the twin of Hearth's edit/session.ts boardGrid(): the layout's
 * columns with the row count the board is actually drawn with. The theme's band_rows is only a
 * preference (0 = adaptive, and a remote Hearth leaves it out for its default), so it is never
 * handed to pack / resizeSafe as it comes: there 0 rows means the vertical flow.
 */
export function boardGrid(): Grid {
  const base = getHearthState().layout?.grid ?? { cols: DESKTOP_COLS, band_rows: BAND_ROWS };
  const rows = getBoardGeometry().bandRows;
  return rows > 0 ? { ...base, band_rows: rows } : base;
}

export function WidgetFrame({
  app,
  decl,
  size,
  mode,
  themeVersion,
  interactive = false,
}: {
  app: HearthApp;
  decl: HearthWidget;
  size: WidgetSize;
  mode: ThemeMode;
  themeVersion: number;
  interactive?: boolean;
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxSize, setBoxSize] = useState({ width: 0, height: 0 });
  const [loaded, setLoaded] = useState(false);
  const [tick, setTick] = useState(0);
  const scaled = decl.source === 'page';

  useEffect(() => {
    const el = boxRef.current;
    if (!scaled || !el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (r) setBoxSize((c) => (c.width === r.width && c.height === r.height ? c : { width: r.width, height: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [scaled]);

  useEffect(() => {
    const sec = Number(decl.refresh || 0);
    if (!Number.isFinite(sec) || sec < 5) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') setTick((t) => t + 1);
    }, sec * 1000);
    return () => window.clearInterval(timer);
  }, [decl.refresh]);

  // Same-origin under the runtime prefix, never the loopback's own address: the page may be
  // opened at any address of this DSH, and the browser that opened it may be another device.
  const src = `${RUNTIME_BASE}/w/${encodeURIComponent(app.id)}/${encodeURIComponent(decl.name)}?size=${size}&device=desktop&mode=${mode}&v=${themeVersion}${tick > 0 ? `&r=${tick}` : ''}${interactive ? '&ctx=preview' : ''}`;
  const canvasStyle = scaled ? canvasFrameStyle(size, boxSize) : null;

  useEffect(() => {
    setLoaded(false);
  }, [src]);

  return (
    <div className="wf" ref={boxRef}>
      {src && (
        <iframe
          className={loaded ? 'wf-frame loaded' : 'wf-frame'}
          style={{ colorScheme: mode === 'light' ? 'light' : 'dark', ...canvasStyle }}
          sandbox={interactive ? 'allow-scripts allow-popups allow-popups-to-escape-sandbox' : 'allow-scripts'}
          referrerPolicy="no-referrer"
          loading={interactive ? undefined : 'lazy'}
          title={`${app.name} widget`}
          tabIndex={-1}
          src={src}
          onLoad={() => setLoaded(true)}
        />
      )}
      {!interactive && <div className="wf-cover" aria-hidden="true" />}
      {!loaded && (
        <div className="wf-skel" aria-hidden="true">
          <i /><i /><i />
        </div>
      )}
    </div>
  );
}

function Monogram({ app }: { app: HearthApp }) {
  const [imgFailed, setImgFailed] = useState(false);
  const localBaseUrl = useHearthStore((s) => s.localBaseUrl);
  useEffect(() => setImgFailed(false), [app.icon_url]);
  const icon = app.icon;
  // The formal Hearth's icon kinds, drawn as its AppIcon draws them (a measured, plated or mono
  // image aside: the plain picture is what a tile shows at this size).
  if (icon?.type === 'builtin' && icon.builtin && BUILTIN_ART[icon.builtin]) {
    return (
      <span className="builtin-icon" data-builtin={icon.builtin} aria-hidden="true">
        <svg viewBox="0 0 24 24">{BUILTIN_ART[icon.builtin]}</svg>
      </span>
    );
  }
  if (icon?.emoji && (icon.type === 'emoji' || imgFailed)) {
    return <span className="emoji" aria-hidden="true">{icon.emoji}</span>;
  }
  // An icon the plugin serves (a formal Hearth's `/api/apps/<id>/icon`, a hosted file) is loaded
  // same-origin too, so it is neither the loopback's address nor mixed content on an https page.
  const iconSrc = toRuntimeUrl(app.icon_url, localBaseUrl) ?? app.icon_url;
  if (iconSrc && !imgFailed) {
    return (
      <img
        src={iconSrc}
        alt=""
        loading="lazy"
        onError={() => setImgFailed(true)}
      />
    );
  }
  const g = app.glyph || { bgLight: '#E8EEF9', fgLight: '#2F6FEB', bgDark: '#23324D', fgDark: '#82B1FF' };
  const initials = icon?.glyph?.char || (app.name || app.id).trim().slice(0, 2).toUpperCase();
  return (
    <div
      className="mg"
      style={{
        '--mg-bg-l': icon?.glyph?.light.bg || g.bgLight,
        '--mg-fg-l': icon?.glyph?.light.fg || g.fgLight,
        '--mg-bg-d': icon?.glyph?.dark.bg || g.bgDark,
        '--mg-fg-d': icon?.glyph?.dark.fg || g.fgDark,
      } as React.CSSProperties}
    >
      {initials}
    </div>
  );
}

// The line drawing of each official app's icon, as the formal Hearth's AppIcon draws it.
const BUILTIN_ART: Record<string, React.ReactNode> = {
  system: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M7 20h10M12 16v4" />
      <path className="acc" d="M7 12l2-3 2 2 2-4 2 3" />
    </>
  ),
  containers: (
    <>
      <rect className="acc" x="7.5" y="3" width="9" height="8" rx="1.6" />
      <rect x="3" y="13" width="8.5" height="8" rx="1.6" />
      <rect x="12.5" y="13" width="8.5" height="8" rx="1.6" />
    </>
  ),
};

interface ActiveDrag {
  key: string;
  label: string;
  width: number;
  height: number;
  left: number;
  top: number;
}

export function BoardView({
  mode,
  onStartAgentSession,
}: {
  mode: ThemeMode;
  onStartAgentSession: (prompt: string) => void;
}) {
  const homeRef = useRef<HTMLElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const wheelIdleRef = useRef(0);

  const boot = useHearthStore((s) => s.boot);
  const error = useHearthStore((s) => s.error);
  const connection = useHearthStore((s) => s.connection);
  const siteName = useHearthStore((s) => s.siteName);
  const apps = useHearthStore((s) => s.apps);
  const layout = useHearthStore((s) => s.layout);
  const theme = useHearthStore((s) => s.theme);
  const unread = useHearthStore((s) => s.unread);
  const bellOpen = useHearthStore((s) => s.bellOpen);
  const remote = useHearthStore((s) => s.remote);
  const selectedKey = useHearthStore((s) => s.selectedKey);
  const scrollLeftSaved = useHearthStore((s) => s.scrollLeft);
  const searchQuery = useHearthStore((s) => s.searchQuery);
  const editing = useHearthStore((s) => s.editing);
  const savingLayout = useHearthStore((s) => s.savingLayout);
  const editDraft = useHearthStore((s) => s.editDraft);
  const undoLen = useHearthStore((s) => s.undoStack.length);
  const redoLen = useHearthStore((s) => s.redoStack.length);
  const sidePanel = useHearthStore((s) => s.sidePanel);

  const [box, setBox] = useState({ width: 960, height: 640 });
  const [fades, setFades] = useState({ left: false, right: false });
  const [thumb, setThumb] = useState<{ left: number; width: number } | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [dragPreviewItems, setDragPreviewItems] = useState<LayoutItem[] | null>(null);

  useLayoutEffect(() => {
    const el = homeRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      if (w > 0 && h > 0) setBox((c) => (c.width === w && c.height === h ? c : { width: w, height: h }));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [boot]);

  useLayoutEffect(() => {
    const sc = scrollerRef.current;
    if (sc && scrollLeftSaved > 0) {
      sc.scrollLeft = scrollLeftSaved;
    }
  }, [boot]);

  const gap = theme?.params.gap ?? 12;
  // Hearth's row strategy (HomeScreen.tsx): band_rows is a preference, 0 = adaptive. Adaptive takes
  // the largest of 6 / 4 rows whose cells keep their target size in the height left under the top
  // bar (8 when saved cards sit in rows 7–8), 4–8 is fixed. A remote Hearth leaves the field out
  // for its default, so an absent value is adaptive too, never "4 rows".
  const bandRows = theme?.params.band_rows ?? 0;
  const themeVersion = theme?.version ?? 1;
  // Adaptive must not choose fewer rows than a saved card is pinned to.
  const pinnedMaxRow = useMemo(() => maxPinnedRow(layout?.items, false), [layout?.items]);

  const metrics = useMemo(() => {
    return boardMetrics({
      cls: 'desktop',
      id: 'desktop-horizontal',
      vp: box,
      gap,
      bandRows,
      minBandRows: pinnedMaxRow,
      frame: { top: TOPBAR_BLOCK, bottom: 0 },
    });
  }, [box, gap, bandRows, pinnedMaxRow]);

  const grid: Grid = useMemo(
    () => ({ cols: metrics.cols, band_rows: metrics.bandRows }),
    [metrics.cols, metrics.bandRows],
  );

  const appById = useMemo(() => new Map(apps.map((a) => [a.id, a])), [apps]);

  // Active item list: drag preview -> edit draft -> saved layout (optionally search-filtered in browsing mode)
  const rawItems = editing ? (dragPreviewItems ?? editDraft ?? []) : (layout?.items ?? []);
  const q = !editing ? searchQuery.trim().toLowerCase() : '';
  const items = useMemo(() => {
    if (!q) return rawItems;
    return rawItems.filter((it) => {
      if (it.kind === 'spacer') return false;
      const a = it.app_id ? appById.get(it.app_id) : undefined;
      if (!a) return false;
      return (
        a.name.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        (a.description || '').toLowerCase().includes(q)
      );
    });
  }, [rawItems, q, appById]);

  const placements = useMemo(() => pack(items, grid, false), [items, grid]);
  // Hearth's Board.tsx and home/geometry.ts: the board is always bandRows rows tall and at least one
  // band wide (the width grows with the content; while editing four columns are appended to drop
  // things into), and the canvas is the board plus the page margins around it.
  const rawExtent = items.length ? gridExtent(placements) : EMPTY_EXTENT;
  const extent = editing ? { cols: Math.max(rawExtent.cols + 4, metrics.cols), rows: rawExtent.rows } : rawExtent;
  const size = boardSize(metrics, extent);
  const canvas = canvasSize(metrics, size);
  const anchors = useMemo(
    () => snapAnchors(size.cols, metrics.cell, metrics.gap, metrics.padLeft),
    [size.cols, metrics.cell, metrics.gap, metrics.padLeft],
  );
  const emptyRect = useMemo(() => placementRect({ key: 'empty', x: 0, y: 0, w: EMPTY_EXTENT.cols, h: EMPTY_EXTENT.rows }, metrics), [metrics]);

  // Publish the geometry for the edit operations, which run on the rows the board is drawn with.
  useLayoutEffect(() => {
    setBoardGeometry({
      cell: metrics.cell,
      gap: metrics.gap,
      cols: metrics.cols,
      bandRows: metrics.bandRows,
      originLeft: metrics.padLeft,
      originTop: TOP_BLEED,
      scroller: scrollerRef.current,
    });
  }, [metrics.cell, metrics.gap, metrics.cols, metrics.bandRows, metrics.padLeft]);
  useEffect(
    () => () => {
      setBoardGeometry(EMPTY_GEOMETRY);
      window.clearTimeout(wheelIdleRef.current);
    },
    [],
  );

  const syncScroll = () => {
    const sc = scrollerRef.current;
    if (!sc) return;
    patchHearthState({ scrollLeft: sc.scrollLeft });
    setFades(fadeState(sc.scrollLeft, sc.clientWidth, sc.scrollWidth));
    const t = thumbMetrics(sc.scrollLeft, sc.clientWidth, sc.scrollWidth, 160);
    setThumb(t.visible ? { left: t.left, width: t.width } : null);
  };

  useEffect(() => {
    syncScroll();
  }, [size.width, box.width, sidePanel]);

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const sc = scrollerRef.current;
    if (!sc) return;
    const dx = wheelToScrollDelta(
      { deltaX: e.deltaX, deltaY: e.deltaY, deltaMode: e.deltaMode, shiftKey: e.shiftKey },
      sc.clientWidth,
    );
    if (dx !== null && dx !== 0) {
      // Snapping is off while the wheel is turning (`data-wheeling`, home.css), as in Hearth: with an
      // anchor on every column, proximity snapping would pull each small trackpad step back onto a
      // column. It comes back shortly after the wheel stops.
      sc.setAttribute('data-wheeling', '');
      window.clearTimeout(wheelIdleRef.current);
      wheelIdleRef.current = window.setTimeout(() => scrollerRef.current?.removeAttribute('data-wheeling'), WHEEL_IDLE_MS);
      sc.scrollLeft += dx;
      syncScroll();
    }
  };

  const onTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const sc = scrollerRef.current;
    if (!sc) return;
    const r = e.currentTarget.getBoundingClientRect();
    sc.scrollTo({
      left: scrollLeftForTrackX(e.clientX - r.left, sc.clientWidth, sc.scrollWidth, r.width),
      behavior: 'smooth',
    });
  };

  // ---- 2D Free Drag-and-Drop Handler (Edit Mode Only) ----
  const startTileDrag = (
    e: React.PointerEvent<HTMLDivElement>,
    item: LayoutItem,
    label: string,
    rect: { width: number; height: number },
  ) => {
    if (!editing || e.button !== 0) return;
    if ((e.target as Element | null)?.closest('.del')) return;
    const baseDraft = cloneItems(getHearthState().editDraft ?? []);
    const moveIdx = baseDraft.findIndex((it) => it.key === item.key);
    if (moveIdx < 0) return;

    const slotRect = e.currentTarget.getBoundingClientRect();
    const startX = e.clientX;
    const startY = e.clientY;
    const grabX = startX - slotRect.left;
    const grabY = startY - slotRect.top;
    const step = metrics.cell + metrics.gap;

    let lifted = false;
    let latestItems: LayoutItem[] = baseDraft;
    let lastCellKey = '';
    let autoScrollRaf = 0;
    let pointerClientX = startX;
    let pointerClientY = startY;

    const updateGhostAndDrop = () => {
      const homeRect = homeRef.current?.getBoundingClientRect();
      const boardRect = boardRef.current?.getBoundingClientRect();
      if (!homeRect || !boardRect) return;

      setActiveDrag({
        key: item.key,
        label,
        width: rect.width,
        height: rect.height,
        left: pointerClientX - grabX - homeRect.left,
        top: pointerClientY - grabY - homeRect.top,
      });

      const relX = pointerClientX - grabX - boardRect.left;
      const relY = pointerClientY - grabY - boardRect.top;
      const tx = Math.max(0, Math.round(relX / step));
      const ty = Math.max(0, Math.round(relY / step));
      const cellKey = `${tx},${ty}`;
      if (cellKey !== lastCellKey) {
        lastCellKey = cellKey;
        latestItems = placeFree(baseDraft, grid, moveIdx, tx, ty, false) as LayoutItem[];
        setDragPreviewItems(latestItems);
      }
    };

    const tickAutoScroll = () => {
      const sc = scrollerRef.current;
      if (sc && lifted) {
        const sr = sc.getBoundingClientRect();
        const edge = 60;
        if (pointerClientX > sr.right - edge) {
          sc.scrollLeft += 12;
          syncScroll();
          updateGhostAndDrop();
        } else if (pointerClientX < sr.left + edge && sc.scrollLeft > 0) {
          sc.scrollLeft = Math.max(0, sc.scrollLeft - 12);
          syncScroll();
          updateGhostAndDrop();
        }
      }
      autoScrollRaf = requestAnimationFrame(tickAutoScroll);
    };

    const onMove = (ev: PointerEvent) => {
      pointerClientX = ev.clientX;
      pointerClientY = ev.clientY;
      if (!lifted) {
        if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 5) return;
        lifted = true;
        patchHearthState({ contextMenu: null, selectedKey: item.app_id || item.key });
        autoScrollRaf = requestAnimationFrame(tickAutoScroll);
      }
      updateGhostAndDrop();
    };

    const finish = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      if (autoScrollRaf) cancelAnimationFrame(autoScrollRaf);
      setActiveDrag(null);
      setDragPreviewItems(null);
      if (lifted && lastCellKey) {
        pushEditDraft(latestItems);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
  };

  const removeFromDraftBoard = (key: string) => {
    const cur = getHearthState().editDraft ?? [];
    pushEditDraft(remove(cur, key) as LayoutItem[]);
  };

  const toggleSidePanel = (target: 'add' | 'appearance') => {
    patchHearthState({ sidePanel: sidePanel === target ? null : target, contextMenu: null });
  };

  const launchCreatePrompt = () => {
    onStartAgentSession(CREATE_APP_PROMPT);
  };

  return (
    <main
      ref={homeRef}
      className="home"
      data-flow="horizontal"
      data-layout="desktop-horizontal"
      style={{ '--bleed': '8px' } as React.CSSProperties}
    >
      <header
        className="home-head"
        style={{ paddingTop: metrics.padTop, paddingLeft: metrics.padLeft, paddingRight: metrics.padRight }}
      >
        <div className="top">
          <div className="brand">
            <HearthLogo />
            <span className="host">{siteName}</span>
            {connection === 'down' && (
              <span className="conn" role="status">
                <i className="dot warn" aria-hidden="true" />
                <span className="conn-t">连接中断，正在重试</span>
              </span>
            )}
          </div>

          {!editing && apps.length > 0 && (
            <div className="search" style={{ maxWidth: 280 }}>
              <SearchIcon />
              <input
                type="search"
                data-hearth-search="true"
                placeholder="搜索网页…"
                aria-label="搜索网页"
                value={searchQuery}
                onChange={(e) => patchHearthState({ searchQuery: e.target.value })}
                style={{
                  flex: 1,
                  minWidth: 0,
                  border: 0,
                  background: 'transparent',
                  color: 'var(--t1)',
                  font: 'inherit',
                  outline: 'none',
                }}
              />
              {searchQuery ? (
                <button
                  type="button"
                  aria-label="清空搜索"
                  onClick={() => patchHearthState({ searchQuery: '' })}
                  style={{ fontSize: 12, color: 'var(--t3)' }}
                >
                  ×
                </button>
              ) : (
                <kbd>/</kbd>
              )}
            </div>
          )}

          {editing ? (
            <div className="tb ed-tb" data-hearth-edit-toolbar="true">
              <button
                type="button"
                className="btn ed-add"
                aria-pressed={sidePanel === 'add'}
                onClick={() => toggleSidePanel('add')}
              >
                <PlusIcon />
                <span className="ed-txt">添加应用</span>
              </button>
              <button
                type="button"
                className="btn ed-compact"
                title="消除空隙，按当前顺序紧密排布"
                disabled={savingLayout}
                onClick={() => compactEditDraft(grid)}
              >
                <CompactIcon />
                <span className="ed-txt">补空</span>
              </button>
              <button
                type="button"
                className="btn"
                aria-pressed={sidePanel === 'appearance'}
                onClick={() => toggleSidePanel('appearance')}
              >
                外观
              </button>
              <button
                type="button"
                className="ib ed-ib"
                aria-label="撤销"
                title={`撤销（${MOD}Z）`}
                disabled={undoLen === 0 || savingLayout}
                onClick={undoEditDraft}
              >
                <UndoIcon />
              </button>
              <button
                type="button"
                className="ib ed-ib"
                aria-label="重做"
                title={`重做（${SHIFT}${MOD}Z）`}
                disabled={redoLen === 0 || savingLayout}
                onClick={redoEditDraft}
              >
                <RedoIcon />
              </button>
              <button type="button" className="btn" disabled={savingLayout} onClick={cancelEditMode}>
                取消
              </button>
              <button
                type="button"
                className="btn pri"
                data-hearth-action="commit-edit"
                disabled={savingLayout}
                onClick={() => void commitEditMode()}
              >
                {savingLayout ? '保存中…' : '完成'}
              </button>
            </div>
          ) : (
            <div className="tb">
              <button
                type="button"
                className="tb-expand-btn connect-formal-btn"
                data-hearth-action="connect-formal"
                aria-label={remote.mode === 'remote' ? '正式版连接设置' : '连接到正式版'}
                title={remote.mode === 'remote' ? '正式版连接设置' : '连接到正式版'}
                onClick={() => patchHearthState({ settingsPage: { kind: 'connection' }, bellOpen: false, contextMenu: null })}
              >
                <ConnectFormalIcon />
                <span className="tb-expand-lbl">{remote.mode === 'remote' ? '已连接正式版' : '连接到正式版'}</span>
              </button>
              <button
                type="button"
                className="tb-expand-btn agent-create-btn"
                data-hearth-action="create-widget"
                aria-label="让 Agent 建网页 / 组件"
                title="让 Agent 建网页 / 组件"
                onClick={launchCreatePrompt}
              >
                <AgentCreateIcon />
                <span className="tb-expand-lbl">让 Agent 建网页 / 组件</span>
              </button>
              <button
                type="button"
                className="ib"
                data-bell-toggle
                aria-label="通知中心"
                title="通知中心"
                aria-expanded={bellOpen}
                onClick={() => (bellOpen ? patchHearthState({ bellOpen: false }) : void openBell())}
              >
                <BellIcon />
                {unread > 0 && <span className="n">{unread > 99 ? '99+' : unread}</span>}
              </button>
              <button
                type="button"
                className="ib"
                data-settings
                aria-label="设置"
                title="设置"
                onClick={() => patchHearthState({ settingsPage: { kind: 'appearance' }, bellOpen: false, contextMenu: null })}
              >
                <GearIcon />
              </button>
              <button
                type="button"
                className="ib"
                data-hearth-action="enter-edit"
                aria-label="编辑主屏"
                title="编辑主屏"
                disabled={boot !== 'ready'}
                onClick={() => enterEditMode(null)}
              >
                <SparkleTilesIcon />
              </button>
            </div>
          )}
        </div>
      </header>

      {boot === 'error' ? (
        <div className="boot-error" role="alert">
          <h1>无法加载 Hearth 主屏</h1>
          <p>{error || '后端服务未就绪'}</p>
          <button type="button" className="btn pri" onClick={() => void refreshBoot()}>
            重试
          </button>
        </div>
      ) : (
        <div className="scroll-wrap" style={metrics.boardLead ? { marginTop: metrics.boardLead - TOP_BLEED } : undefined}>
          <div
            ref={scrollerRef}
            className="scroller"
            style={{ scrollPaddingLeft: metrics.padLeft }}
            data-fade-left={fades.left ? '' : undefined}
            data-fade-right={fades.right ? '' : undefined}
            onScroll={syncScroll}
            onWheel={onWheel}
          >
            <div
              className="canvas"
              style={{
                width: canvas.width,
                height: canvas.height,
              }}
            >
              {anchors.map((x, idx) => (
                <span key={idx} className="snap" style={{ left: x }} />
              ))}
              <div
                ref={boardRef}
                className="board"
                data-hearth-board="true"
                style={{
                  width: size.width,
                  height: size.height,
                  marginLeft: metrics.padLeft,
                  marginTop: TOP_BLEED,
                  '--cell': `${metrics.cell}px`,
                  '--g': `${metrics.gap}px`,
                } as React.CSSProperties}
              >
                {items.length === 0 && boot === 'ready' && !editing ? (
                  // The empty-state card, on Hearth's own grammar (.slot.empty > .t.w, home/EmptyState.tsx).
                  <div
                    className="slot empty"
                    style={{
                      transform: `translate(${emptyRect.left}px, ${emptyRect.top}px)`,
                      width: emptyRect.width,
                      height: emptyRect.height,
                    }}
                  >
                    <div className="t w">
                      {q ? (
                        <>
                          <h2>没有找到匹配的网页</h2>
                          <p>关键词「{searchQuery}」未命中任何卡片。</p>
                          <div className="acts">
                            <button
                              type="button"
                              className="btn pri"
                              data-hearth-action="create-for-search"
                              title={`让 Agent 开发一个“${searchQuery.trim()}”`}
                              onClick={() => {
                                const kw = searchQuery.trim();
                                patchHearthState({ searchQuery: '' });
                                onStartAgentSession(createAppPromptFor(kw));
                              }}
                            >
                              {`让 Agent 开发一个“${searchQuery.trim().length > 18 ? `${searchQuery.trim().slice(0, 18)}…` : searchQuery.trim()}”`}
                            </button>
                            <button type="button" className="btn" onClick={() => patchHearthState({ searchQuery: '' })}>
                              清空搜索
                            </button>
                          </div>
                        </>
                      ) : (
                        <>
                          <h2>欢迎来到 DSH Hearth</h2>
                          <p>把 DSH Agent 写的本机小工具、手动登记的网页与 Bark 通知收进同一块可自由拖拽的横向主屏。</p>
                          <div className="acts">
                            <button type="button" className="btn pri" onClick={launchCreatePrompt}>
                              让 Agent 创建网页
                            </button>
                            <button type="button" className="btn" onClick={() => enterEditMode('add')}>
                              手动添加网页
                            </button>
                            <button
                              type="button"
                              className="btn"
                              onClick={() => patchHearthState({ settingsPage: { kind: 'notify' } })}
                            >
                              配置 Bark 通知
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ) : (
                  placements.map((p, idx) => {
                    const item = items[idx];
                    if (!item) return null;
                    const rect = placementRect(p, metrics);
                    const isDragging = activeDrag?.key === item.key;

                    if (item.kind === 'spacer') {
                      if (!editing) return null;
                      return (
                        <div
                          key={item.key}
                          className={`slot spacer${isDragging ? ' drag' : ''}`}
                          data-key={item.key}
                          data-hearth-spacer={item.key}
                          onPointerDown={(e) => startTileDrag(e, item, '留白块', rect)}
                          style={{
                            position: 'absolute',
                            transform: `translate(${rect.left}px, ${rect.top}px)`,
                            width: rect.width,
                            height: rect.height,
                          }}
                        >
                          <div className="t spacer-box">
                            <button
                              type="button"
                              className="del"
                              aria-label="移除留白块"
                              title="移除留白块"
                              onClick={(e) => { e.stopPropagation(); removeFromDraftBoard(item.key); }}
                            >
                              −
                            </button>
                            <button
                              type="button"
                              className="sp-add"
                              aria-label="添加应用"
                              title="添加应用"
                              onClick={(e) => { e.stopPropagation(); toggleSidePanel('add'); }}
                            >
                              <span aria-hidden="true">＋</span>
                            </button>
                          </div>
                        </div>
                      );
                    }

                    const app = item.app_id ? appById.get(item.app_id) : undefined;
                    if (!app) return null;
                    // What the block shows, by the formal Hearth's own rule: a framed page region
                    // where one has a crop for this size, else the app's page for the size, else
                    // the enlarged logo.
                    const block = blockContent(formalApp(app), item.size, false);
                    const decl = block ? block.decl : null;
                    const isSel = selectedKey === app.id;
                    const fbLogoPx = Math.round(Math.min(rect.width, rect.height) * 0.4);

                    return (
                      <div
                        key={item.key}
                        className={`slot${isDragging ? ' drag' : ''}`}
                        data-key={item.key}
                        data-hearth-tile={app.id}
                        data-grid-x={p.x}
                        data-grid-y={p.y}
                        onPointerDown={editing ? (e) => startTileDrag(e, item, app.name, rect) : undefined}
                        style={{
                          position: 'absolute',
                          transform: `translate(${rect.left}px, ${rect.top}px)`,
                          width: rect.width,
                          height: rect.height,
                        }}
                      >
                        <TileBoundary appName={app.name}>
                          <div
                            className={`t${block ? ' wgt' : item.size === 'icon' ? ' icon' : ' fb'}${isSel ? ' sel' : ''}`}
                            role="button"
                            tabIndex={0}
                            aria-label={`${app.name}${editing ? '（拖动调整位置）' : '（点击在浏览器打开）'}`}
                            onMouseEnter={() => { if (!activeDrag) patchHearthState({ selectedKey: app.id }); }}
                            onFocus={() => patchHearthState({ selectedKey: app.id })}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' && !editing) {
                                e.preventDefault();
                                openAppExternal(app);
                              }
                            }}
                            onClick={() => {
                              if (editing) {
                                patchHearthState({ selectedKey: app.id });
                                return;
                              }
                              openAppExternal(app);
                            }}
                            onContextMenu={(e) => {
                              e.preventDefault();
                              const hostEl = homeRef.current;
                              const hostRect = hostEl?.getBoundingClientRect();
                              const rx = hostRect ? e.clientX - hostRect.left : e.clientX;
                              const ry = hostRect ? e.clientY - hostRect.top : e.clientY;
                              patchHearthState({
                                selectedKey: app.id,
                                bellOpen: false,
                                contextMenu: {
                                  itemKey: item.key,
                                  appId: app.id,
                                  x: rx,
                                  y: ry,
                                  maxW: hostEl?.clientWidth || 960,
                                  maxH: hostEl?.clientHeight || 640,
                                },
                              });
                            }}
                            style={{ cursor: editing ? 'grab' : 'pointer', overflow: editing ? 'visible' : 'hidden' }}
                          >
                            {editing && (
                              <button
                                type="button"
                                className="del"
                                aria-label={`将 ${app.name} 移出主屏`}
                                title="移出主屏（可在「添加应用」里放回）"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeFromDraftBoard(item.key);
                                }}
                              >
                                −
                              </button>
                            )}
                            {block?.kind === 'embed' ? (
                              <div style={{ width: '100%', height: '100%', borderRadius: 'var(--r)', overflow: 'hidden', position: 'relative' }}>
                                <EmbedCard app={app} decl={block.decl as unknown as HearthWidget} size={block.size} crop={block.crop} editing={editing} />
                              </div>
                            ) : block?.kind === 'page' ? (
                              <div style={{ width: '100%', height: '100%', borderRadius: 'var(--r)', overflow: 'hidden', position: 'relative' }}>
                                <WidgetFrame
                                  app={app}
                                  decl={decl as unknown as HearthWidget}
                                  size={block.size}
                                  mode={mode}
                                  themeVersion={themeVersion}
                                />
                              </div>
                            ) : item.size === 'icon' ? (
                              <>
                                <div className="logo">
                                  <Monogram app={app} />
                                </div>
                                <div className="lbl">{app.name}</div>
                              </>
                            ) : (
                              <>
                                <div
                                  className="logo"
                                  style={{ width: fbLogoPx, height: fbLogoPx, '--fb-logo': `${fbLogoPx}px` } as React.CSSProperties}
                                >
                                  <Monogram app={app} />
                                </div>
                                <div className="lbl">{app.name}</div>
                              </>
                            )}
                          </div>
                        </TileBoundary>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {thumb && (
            <div className="pos" onClick={onTrackClick} title="点击跳转到对应位置">
              <div className="thumb" style={{ left: thumb.left, width: thumb.width }} />
            </div>
          )}
        </div>
      )}

      {/* Floating 2D Drag Ghost (strictly contained inside .hearth-root) */}
      {activeDrag && (
        <div
          className="drag-ghost up"
          style={{
            position: 'absolute',
            width: activeDrag.width,
            height: activeDrag.height,
            transform: `translate(${activeDrag.left}px, ${activeDrag.top}px) scale(1.03)`,
          }}
        >
          <div
            className="t"
            style={{
              display: 'grid',
              placeItems: 'center',
              background: 'var(--card)',
              border: '2px solid var(--accent)',
              fontSize: 14,
              fontWeight: 600,
              color: 'var(--t1)',
            }}
          >
            {activeDrag.label}
          </div>
        </div>
      )}
    </main>
  );
}
