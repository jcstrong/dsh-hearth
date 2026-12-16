// Copied from the formal Hearth (web/src/widget/EmbedNotice.tsx): the words and the buttons of a
// card whose page cannot be had. Only the actions differ — they open the app and the app's
// settings the way this plugin does.

import type { MouseEvent, ReactNode } from 'react';
import { NOTICE_TEXT, type NoticeKind } from './noticeText';
import { patchHearthState, showToast } from '../store';
import type { HearthApp } from '../types';

export { NOTICE_TEXT, type NoticeKind } from './noticeText';

const ICON: Record<NoticeKind, ReactNode> = {
  blocked: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="5" width="16" height="14" rx="2.5" />
      <path d="M9.5 9.5l5 5M14.5 9.5l-5 5" />
    </svg>
  ),
  unreachable: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 0 1 14.5-4.6" />
      <path d="M18.5 4v4.5H14" />
      <path d="M20 12a8 8 0 0 1-14.5 4.6" />
      <path d="M5.5 20v-4.5H10" />
    </svg>
  ),
  mixed: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 6.8-1.2" />
      <path d="M12 14.5v2.5" />
    </svg>
  ),
  invalid: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 7H8a5 5 0 0 0 0 10h2" />
      <path d="M14 7h2a5 5 0 0 1 0 10h-2" />
      <path d="M4 4l16 16" />
    </svg>
  ),
  'no-address': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 7H8a5 5 0 0 0 0 10h2" />
      <path d="M14 7h2a5 5 0 0 1 0 10h-2" />
      <path d="M4 4l16 16" />
    </svg>
  ),
};

export interface EmbedNoticeProps {
  kind: NoticeKind;
  /** The buttons; the first is the one that matters where there is only room for one. */
  actions?: ReactNode;
}

export function EmbedNotice({ kind, actions }: EmbedNoticeProps) {
  const text = NOTICE_TEXT[kind];
  return (
    <div className="ec-notice" data-kind={kind}>
      <span className="ec-ic" aria-hidden="true">
        {ICON[kind]}
      </span>
      <span className="ec-tx">
        <b className="ec-t">{text.title}</b>
        <span className="ec-d">{text.desc}</span>
      </span>
      {actions != null && <span className="ec-ac">{actions}</span>}
    </div>
  );
}

export type NoticeAct = 'retry' | 'open' | 'https';

export interface NoticeButton {
  act: NoticeAct;
  label: string;
  primary: boolean;
}

export function noticeActions(kind: NoticeKind, canRetry: boolean): NoticeButton[] {
  const wayOut: NoticeButton = { act: 'open', label: '打开应用', primary: false };
  switch (kind) {
    case 'unreachable':
      return canRetry ? [{ act: 'retry', label: '重试', primary: true }, wayOut] : [wayOut];
    case 'mixed':
      return [{ ...wayOut, primary: true }, { act: 'https', label: '填 HTTPS 地址', primary: false }];
    case 'blocked':
      return [{ ...wayOut, primary: true }];
    default:
      return [wayOut];
  }
}

export function NoticeButtons({ app, kind, onRetry }: { app: HearthApp; kind: NoticeKind; onRetry?: () => void }) {
  const open = (): void => {
    const target = app.local_url || app.url;
    if (!target) {
      showToast('这个应用没有可以打开的地址');
      return;
    }
    window.open(target, '_blank', 'noopener,noreferrer');
  };
  const act: Record<NoticeAct, () => void> = {
    retry: () => onRetry?.(),
    open,
    https: () => patchHearthState({ previewAppId: null, settingsPage: { kind: 'app', appId: app.id } }),
  };
  // A press on a button is the button's own; the block around it opens the app.
  const own =
    (run: () => void) =>
    (e: MouseEvent<HTMLButtonElement>): void => {
      e.stopPropagation();
      run();
    };
  return (
    <>
      {noticeActions(kind, onRetry !== undefined).map((b) => (
        <button key={b.act} type="button" className={b.primary ? 'btn pri' : 'btn'} onClick={own(act[b.act])}>
          {b.label}
        </button>
      ))}
    </>
  );
}
