import React, { useEffect } from 'react';
import { resizeSafe } from '../../../hearth/web/src/grid/order';
import { hearthApi } from './api';
import { boardGrid } from './BoardView';
import { planPreview, PreviewBody } from './embed/Preview';
import { useFormalPage } from './embed/host';
import {
  enterEditMode,
  getHearthState,
  openAppExternal,
  patchHearthState,
  pushEditDraft,
  refreshBoot,
  refreshNotifications,
  showToast,
  useHearthStore,
} from './store';
import type { CardSize, LayoutItem, ThemeMode } from './types';

const SIZE_LABELS: Array<{ size: CardSize; label: string }> = [
  { size: 'icon', label: '图标' },
  { size: 's', label: 'S' },
  { size: 'm', label: 'M' },
  { size: 'l', label: 'L' },
  { size: 'xl', label: 'XL' },
];

/** The row-default upgrade notice is said once per page load, the first time the board is on screen. */
let rowsNoticeShown = false;

function formatRelativeTime(ts: number): string {
  const sec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (sec < 60) return '刚刚';
  if (sec < 3600) return `${Math.floor(sec / 60)} 分钟前`;
  if (sec < 86400) return `${Math.floor(sec / 3600)} 小时前`;
  return new Date(ts).toLocaleDateString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

export function Overlays({
  mode,
  onStartAgentSession,
}: {
  mode: ThemeMode;
  onStartAgentSession: (prompt: string) => void;
}) {
  const apps = useHearthStore((s) => s.apps);
  const theme = useHearthStore((s) => s.theme);
  const localBaseUrl = useHearthStore((s) => s.localBaseUrl);
  const contextMenu = useHearthStore((s) => s.contextMenu);
  const editing = useHearthStore((s) => s.editing);
  const editDraft = useHearthStore((s) => s.editDraft);
  const layout = useHearthStore((s) => s.layout);
  const previewAppId = useHearthStore((s) => s.previewAppId);
  const bellOpen = useHearthStore((s) => s.bellOpen);
  const bellSeenAtOpen = useHearthStore((s) => s.bellSeenAtOpen);
  const notifications = useHearthStore((s) => s.notifications);
  const unread = useHearthStore((s) => s.unread);
  const dnd = useHearthStore((s) => s.dnd);
  const barkDevices = useHearthStore((s) => s.barkDevices);
  const toast = useHearthStore((s) => s.toast);
  const themeNotice = useHearthStore((s) => s.themeNotice);

  // The upgrade that moved the default row count from a fixed 4 to Hearth's adaptive (6 rows on a
  // normal screen) says so, so the smaller cards and the two new rows are not taken for a lost setting.
  useEffect(() => {
    if (themeNotice !== 'band_rows' || rowsNoticeShown) return;
    rowsNoticeShown = true;
    showToast('横向行数已随升级改为「自适应」：常规高度显示 6 行。要固定行数请到 设置 › 通用与外观 › 横向行数', 7000);
  }, [themeNotice]);

  // Close context menu on outside click
  useEffect(() => {
    if (!contextMenu) return;
    const onDown = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest('.hearth-root .menu')) return;
      patchHearthState({ contextMenu: null });
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [contextMenu]);

  // Close bell popover on outside click
  useEffect(() => {
    if (!bellOpen) return;
    const onDown = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (el?.closest('.hearth-root .bell') || el?.closest('[data-bell-toggle]')) return;
      patchHearthState({ bellOpen: false });
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [bellOpen]);

  const menuApp = contextMenu ? apps.find((a) => a.id === contextMenu.appId) || null : null;
  // The card this menu was opened on: the draft item while editing, otherwise the saved layout item.
  const menuItem =
    contextMenu
      ? (editing ? editDraft ?? [] : layout?.items ?? []).find((it) => it.key === contextMenu.itemKey) ?? null
      : null;
  const menuSize: CardSize = menuItem?.size ?? menuApp?.size ?? 'icon';
  const previewApp = previewAppId ? apps.find((a) => a.id === previewAppId) || null : null;
  const page = useFormalPage();
  const previewPlan = previewApp ? planPreview(previewApp, page) : null;

  // While editing, a size change is a draft operation (undoable, saved on「完成」) so multi-instance
  // cards keep their own size. It goes through resizeSafe so pinned layouts push neighbours right.
  const setCardSize = async (appId: string, size: CardSize) => {
    patchHearthState({ contextMenu: null });
    if (editing) {
      const key = contextMenu?.itemKey;
      if (!key) return;
      // On the grid the board is drawn with (rows resolved from the band_rows preference), as in Hearth.
      const next = resizeSafe(getHearthState().editDraft ?? [], key, size, boardGrid(), false);
      pushEditDraft(next as LayoutItem[]);
      return;
    }
    try {
      await hearthApi.updateApp(appId, { size });
      await refreshBoot();
    } catch (e) {
      showToast(`切换尺寸失败：${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const askAgentForWidget = (appId: string, appName: string) => {
    patchHearthState({ contextMenu: null, previewAppId: null });
    onStartAgentSession(
      `请先调用 hearth_task_open(app_id="${appId}", task="widget")，了解「${appName}」的档案和数据源后，为它设计并发布一张实时组件卡片（hearth_widget_set，支持合适的 s/m/l/xl 尺寸）。`,
    );
  };

  const deleteAppFromMenu = async (appId: string, appName: string) => {
    patchHearthState({ contextMenu: null });
    if (!window.confirm(`确定删除「${appName}」？它的静态托管文件、数据源密钥和通知记录会一并清除。`)) return;
    try {
      await hearthApi.deleteApp(appId);
      await refreshBoot();
      showToast(`已删除「${appName}」`);
    } catch (e) {
      showToast(`删除失败：${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const markAllSeen = async () => {
    try {
      const maxId = notifications.reduce((m, n) => Math.max(m, n.id), 0);
      await hearthApi.markSeen(maxId);
      await refreshNotifications();
    } catch (e) {
      showToast(`标记已读失败：${e instanceof Error ? e.message : String(e)}`);
    }
  };

  return (
    <>
      {/* Context Menu (exact Hearth .menu grammar, clamped to panel container) */}
      {contextMenu && menuApp && (
        <div
          className="menu"
          role="menu"
          style={{
            position: 'absolute',
            left: Math.max(12, Math.min(contextMenu.x, Math.max(12, contextMenu.maxW - 260))),
            top: Math.max(12, Math.min(contextMenu.y, Math.max(12, contextMenu.maxH - 340))),
          }}
        >
          <div className="hd">
            <div className="hd-logo">
              <div
                className="mg"
                style={{
                  '--mg-bg-l': menuApp.glyph?.bgLight || '#E8EEF9',
                  '--mg-fg-l': menuApp.glyph?.fgLight || '#2F6FEB',
                  '--mg-bg-d': menuApp.glyph?.bgDark || '#23324D',
                  '--mg-fg-d': menuApp.glyph?.fgDark || '#82B1FF',
                } as React.CSSProperties}
              >
                {(menuApp.name || menuApp.id).trim().slice(0, 2).toUpperCase()}
              </div>
            </div>
            <div className="hd-text">
              <b>{menuApp.name}</b>
              <span>{menuApp.id} · {menuSize.toUpperCase()}</span>
            </div>
          </div>
          <div className="sz-label">显示为</div>
          <div className="sizes" role="group" aria-label="切换卡片尺寸">
            {SIZE_LABELS.map(({ size, label }) => {
              const hasWidget = size === 'icon' || (menuApp.widgets || []).some((w) => !w.as_preview && w.sizes?.includes(size));
              const cls = [menuSize === size ? 'on' : '', !hasWidget ? 'missing' : ''].filter(Boolean).join(' ') || undefined;
              return (
                <button
                  key={size}
                  type="button"
                  className={cls}
                  title={hasWidget ? `显示为 ${label}` : `切换为 ${label}（尚未配该尺寸组件）`}
                  onClick={() => void setCardSize(menuApp.id, size)}
                >
                  {label}
                </button>
              );
            })}
          </div>
          <hr />
          {!editing && (
            <button
              type="button"
              className="mi"
              style={{ width: '100%' }}
              onClick={() => {
                patchHearthState({ contextMenu: null });
                enterEditMode(null);
              }}
            >
              编辑主屏
              <span className="r">拖拽排版</span>
            </button>
          )}
          <button
            type="button"
            className="mi"
            style={{ width: '100%' }}
            onClick={() => { patchHearthState({ contextMenu: null }); openAppExternal(menuApp); }}
          >
            在系统浏览器打开
          </button>
          {!editing && (
            <button
              type="button"
              className="mi"
              style={{ width: '100%' }}
              onClick={() => patchHearthState({ contextMenu: null, previewAppId: menuApp.id })}
            >
              空格快览
              <span className="r">Space</span>
            </button>
          )}
          <button
            type="button"
            className="mi"
            style={{ width: '100%' }}
            onClick={() => askAgentForWidget(menuApp.id, menuApp.name)}
          >
            让 Agent 做组件
          </button>
          <hr />
          <button
            type="button"
            className="mi"
            style={{ width: '100%' }}
            onClick={() => patchHearthState({ contextMenu: null, settingsPage: { kind: 'app', appId: menuApp.id } })}
          >
            网页设置（数据源 / 通知）
          </button>
          <button
            type="button"
            className="mi danger"
            style={{ width: '100%' }}
            onClick={() => void deleteAppFromMenu(menuApp.id, menuApp.name)}
          >
            删除网页
          </button>
        </div>
      )}

      {/* Bell Notification Center (exact Hearth .bell grammar) */}
      {bellOpen && (
        <aside className="bell" role="dialog" aria-label="通知中心" data-hearth-notif-drawer="true">
          <div className="bell-head">
            <b>通知中心 {unread > 0 ? `(${unread})` : ''}</b>
            <div style={{ display: 'flex', gap: 4 }}>
              {unread > 0 && (
                <button type="button" onClick={() => void markAllSeen()}>
                  全部已读
                </button>
              )}
              <button
                type="button"
                onClick={() => patchHearthState({ bellOpen: false, settingsPage: { kind: 'notify' } })}
              >
                Bark / 免打扰
              </button>
            </div>
          </div>

          {barkDevices.length === 0 && (
            <div className="bell-warn">
              <span className="dot" aria-hidden="true" />
              <span>尚未配置 Bark 设备，通知目前仅保留在站内中心。</span>
              <button
                type="button"
                className="btn"
                onClick={() => patchHearthState({ bellOpen: false, settingsPage: { kind: 'notify' } })}
              >
                去配置
              </button>
            </div>
          )}

          {dnd.enabled && (
            <div className="bell-warn" style={{ marginTop: 0 }}>
              <span>免打扰已启用（{dnd.windows.map((w) => `${w.start}–${w.end}`).join('、') || '未设时段'}），时段内不推送 Bark。</span>
            </div>
          )}

          {notifications.length === 0 ? (
            <div className="bell-empty">暂无通知记录</div>
          ) : (
            <ul className="bell-list">
              {notifications.map((n) => {
                const targetApp = apps.find((a) => a.id === n.app_id);
                const barkOkCount = (n.bark || []).filter((b) => b.ok).length;
                const barkErrs = (n.bark || []).filter((b) => !b.ok);
                const barkErrCount = barkErrs.length;
                const barkErrDetail = barkErrs.map((b) => `${b.device}: ${b.error || '失败'}`).join('；');
                const openNotif = () => {
                  if (n.unread) {
                    void hearthApi.markSeen(n.id).then(() => refreshNotifications()).catch(() => {});
                  }
                  if (n.url) window.open(n.url, '_blank', 'noopener,noreferrer');
                  else if (targetApp) openAppExternal(targetApp);
                };
                return (
                  <li
                    key={n.id}
                    className="bell-row"
                    role="button"
                    tabIndex={0}
                    onClick={openNotif}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openNotif();
                      }
                    }}
                  >
                    <div
                      style={{
                        width: 28, height: 28, borderRadius: 8, background: 'var(--card-2)',
                        display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 600, color: 'var(--t2)',
                      }}
                    >
                      {(n.app_name || n.app_id).slice(0, 2).toUpperCase()}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="bell-t">
                        {(n.unread || n.id > bellSeenAtOpen) && <span className="new" aria-label="新通知" />}
                        <span style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.title}</span>
                      </div>
                      {n.body && <div className="bell-b">{n.body}</div>}
                      <div className="bell-m">
                        <span>{n.app_name} · {formatRelativeTime(n.created_at)}</span>
                        {n.suppressed_dnd && <span> · 免打扰静默</span>}
                        {n.suppressed_muted && <span> · 已静音</span>}
                        {barkOkCount > 0 && <span> · Bark 已推({barkOkCount})</span>}
                        {barkErrCount > 0 && <span className="bad" title={barkErrDetail}> · Bark 失败({barkErrCount})</span>}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </aside>
      )}

      {/* Quick Look Space Preview Modal (exact Hearth .pvx grammar) */}
      {previewApp && (
        <div
          className="pvx-scrim"
          data-hearth-preview-modal="true"
          style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}
          onClick={() => {
            patchHearthState({ previewAppId: null });
            document.querySelector<HTMLElement>('[data-hearth-root]')?.focus({ preventScroll: true });
          }}
        >
          <div
            className="pvx pv"
            role="dialog"
            aria-modal="true"
            aria-label={`${previewApp.name} 快速预览`}
            data-orient={previewPlan?.kind === 'page' && previewPlan.portrait ? 'portrait' : 'landscape'}
            style={{
              position: 'relative',
              width: previewPlan?.kind === 'page' && previewPlan.portrait ? 'min(480px, calc(100% - 48px))' : 'min(720px, calc(100% - 48px))',
              height: previewPlan?.kind === 'page' && previewPlan.portrait ? 'min(660px, calc(100% - 48px))' : 'min(520px, calc(100% - 48px))',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pvx-page">
              {previewPlan && previewPlan.kind !== 'card' ? (
                <PreviewBody
                  plan={previewPlan}
                  app={previewApp}
                  mode={mode}
                  themeVersion={theme?.version ?? 1}
                  localBaseUrl={localBaseUrl}
                  pageOrigin={page.origin}
                />
              ) : (
                <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{previewApp.name}</div>
                  <div style={{ fontSize: 13, color: 'var(--t2)', lineHeight: 1.6 }}>
                    {previewApp.description || '该网页尚未配置组件或快览页。'}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--t3)' }}>地址：{previewApp.local_url}</div>
                  {previewApp.workdir && <div style={{ fontSize: 12, color: 'var(--t3)' }}>源码目录：{previewApp.workdir}</div>}
                </div>
              )}
            </div>
            <div className="pvx-bar">
              <div className="pvx-ttl">
                <span className="pvx-mini">{previewApp.name.slice(0, 1).toUpperCase()}</span>
                <span className="pvx-name">{previewApp.name}</span>
                <span className="pvx-tag">{previewPlan && 'label' in previewPlan ? previewPlan.label : '信息名片'}</span>
              </div>
              <button type="button" className="btn" onClick={() => askAgentForWidget(previewApp.id, previewApp.name)}>
                让 Agent 优化组件
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => patchHearthState({ previewAppId: null, settingsPage: { kind: 'app', appId: previewApp.id } })}
              >
                设置
              </button>
              <button type="button" className="btn pri" onClick={() => openAppExternal(previewApp)}>
                在浏览器打开
              </button>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  patchHearthState({ previewAppId: null });
                  document.querySelector<HTMLElement>('[data-hearth-root]')?.focus({ preventScroll: true });
                }}
              >
                关闭 <kbd>Esc</kbd>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && (
        <div className="toast" role="status" aria-live="polite" style={{ position: 'absolute' }}>
          <span>{toast.text}</span>
        </div>
      )}
    </>
  );
}
