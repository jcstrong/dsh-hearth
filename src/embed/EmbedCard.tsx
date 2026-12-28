// Copied from the formal Hearth (web/src/widget/EmbedCard.tsx): a page region on the board — the
// crop of someone else's page framed for this size, drawn by the formal CropFrame. The one
// difference is which page the addresses resolve against: there it is the page the board is on,
// here useFormalPage() names the formal Hearth's host.

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { resolveEmbed } from '../../../../hearth/web/src/lib/embed';
import type { WidgetCrop } from '../../../../hearth/web/src/lib/types';
import { appMark, pageSecure } from '../../../../hearth/web/src/lib/widget';
import { CropFrame, frameKey, reloadWidget, useFrame } from '../../../../hearth/web/src/widget/CropFrame';
import { FrameStrip } from '../../../../hearth/web/src/widget/FrameStrip';
import { nextRefreshDelayMs, refreshDelayMs } from '../../../../hearth/web/src/widget/refresh';
import { useVisible } from '../../../../hearth/web/src/widget/useVisible';
import { EmbedNotice, NoticeButtons, type NoticeKind } from './EmbedNotice';
import { forgetEmbedVerdict, useEmbedVerdict } from './embedCheck';
import { formalApp, useFormalPage } from './host';
import { toRuntimeUrl } from '../api';
import { useHearthStore } from '../store';
import type { HearthApp, HearthWidget, WidgetSize } from '../types';

/** How long a page is given to arrive; one that has not by then is taken for down. */
export const PAGE_LOAD_TIMEOUT = 15_000;

export interface EmbedCardProps {
  app: HearthApp;
  /** The page region the card shows. */
  decl: HearthWidget;
  /** The size the block is drawn at. */
  size: WidgetSize;
  crop: WidgetCrop;
  /** True while the board is edited: nothing in the card acts then. */
  editing: boolean;
}

export function EmbedCard({ app, decl, size, crop, editing }: EmbedCardProps) {
  const box = useRef<HTMLDivElement>(null);
  const { active } = useVisible(box);
  const page = useFormalPage();
  const localBaseUrl = useHearthStore((s) => s.localBaseUrl);
  const fa = formalApp(app);
  const [attempt, setAttempt] = useState(0);
  const url = decl.embed?.url ?? '';
  const target = resolveEmbed(fa, url, page.hostname, pageSecure(), decl.embed?.remote_url, page.origin);
  const verdict = useEmbedVerdict(
    app.id,
    decl.name,
    target.kind === 'url' ? target.url : null,
    active,
    attempt,
  );

  // Asks for the page again: it is looked at afresh, and every frame of it loads anew.
  const retry = (): void => {
    forgetEmbedVerdict(app.id, decl.name);
    reloadWidget(app.id, decl.name);
    setAttempt((n) => n + 1);
  };

  const refusal: NoticeKind | null =
    target.kind === 'mixed' ? 'mixed' : target.kind === 'invalid' ? 'invalid' : verdict === 'blocked' ? 'blocked' : null;
  // Set while the page is to be shown; `refusal` leaves only one kind of target then.
  // A page the formal Hearth hosts is loaded same-origin under the runtime prefix; any other
  // address, the one the rules resolved.
  const pageUrl = refusal === null && target.kind === 'url' ? (toRuntimeUrl(target.url, localBaseUrl) ?? target.url) : '';

  return (
    <div className="ec" ref={box} data-embed={refusal ?? 'page'}>
      {refusal === null ? (
        <ShownPage
          key={`${pageUrl}:${attempt}`}
          app={app}
          decl={decl}
          size={size}
          crop={crop}
          src={pageUrl}
          active={active}
          pending={verdict === undefined}
          mark={appMark(fa)}
          noticeActions={editing ? undefined : <NoticeButtons app={app} kind="unreachable" onRetry={retry} />}
        />
      ) : (
        <>
          <div className="ec-body">
            <EmbedNotice kind={refusal} actions={editing ? undefined : <NoticeButtons app={app} kind={refusal} />} />
          </div>
          <FrameStrip mark={appMark(fa)} appName={app.name} situation="failed" active={active} />
        </>
      )}
    </div>
  );
}

/**
 * The page of a region in the card, above the strip, until it lets the card down. Every load —
 * the first one, a timed reload, or an external reload (opening preview / 立即刷新) — is given
 * its time; the one that follows a timed reload gets the remaining interval plus the timeout.
 */
function ShownPage({
  app,
  decl,
  size,
  crop,
  src,
  active,
  pending,
  mark,
  noticeActions,
}: {
  app: HearthApp;
  decl: HearthWidget;
  size: WidgetSize;
  crop: WidgetCrop;
  src: string;
  active: boolean;
  /** The look at the page is still out. */
  pending: boolean;
  mark: string;
  /** The buttons of the notice shown when the page did not arrive. */
  noticeActions: ReactNode;
}) {
  const frame = useFrame(frameKey(app.id, decl.name, size));
  const delay = refreshDelayMs(decl as unknown as Parameters<typeof refreshDelayMs>[0]);
  const [failedAtReload, setFailedAtReload] = useState<number | null>(null);
  const failed = failedAtReload === frame.reloads;
  const loadedAtRef = useRef<{ reloads: number; at: number } | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    if (!active || failed) return;
    const loadedAt = loadedAtRef.current?.reloads === frame.reloads ? loadedAtRef.current.at : undefined;
    const ms =
      loadedAt !== undefined
        ? delay !== null
          ? (nextRefreshDelayMs(delay, loadedAt, Date.now()) ?? 0) + PAGE_LOAD_TIMEOUT
          : null
        : PAGE_LOAD_TIMEOUT;
    if (ms === null) return;
    const reloads = frame.reloads;
    timer.current = window.setTimeout(() => setFailedAtReload(reloads), ms);
    return () => window.clearTimeout(timer.current);
  }, [active, failed, delay, frame.reloads]);

  if (failed) {
    return (
      <>
        <div className="ec-body">
          <EmbedNotice kind="unreachable" actions={noticeActions} />
        </div>
        <FrameStrip mark={mark} appName={app.name} loadedAt={frame.loadedAt} situation="failed" active={active} />
      </>
    );
  }

  return (
    <>
      <CropFrame
        appId={app.id}
        name={decl.name}
        size={size}
        src={src}
        crop={crop}
        refresh={decl.refresh}
        appName={app.name}
        mark={mark}
        onLoaded={() => {
          const now = Date.now();
          const reloads = frame.reloads;
          loadedAtRef.current = { reloads, at: now };
          window.clearTimeout(timer.current);
          if (delay !== null && active) {
            timer.current = window.setTimeout(() => setFailedAtReload(reloads), delay + PAGE_LOAD_TIMEOUT);
          }
        }}
      />
      {pending && (
        <div className="ec-wait" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
    </>
  );
}
