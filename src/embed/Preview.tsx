// The Quick Look preview, decided by the formal Hearth's own rules (lib/widget.ts previewOf /
// previewTarget) for an app of the shared registry: the app's own preview address as a live page,
// else its largest widget page magnified, else its card. Apps made in this plugin keep the
// preview they always had.

import { previewSandbox } from '../../../../hearth/web/src/lib/embed';
import { previewOf, previewTarget, pageSecure } from '../../../../hearth/web/src/lib/widget';
import { WidgetFrame, previewWidgetFor } from '../BoardView';
import { toRuntimeUrl } from '../api';
import { EmbedNotice, type NoticeKind } from './EmbedNotice';
import { formalApp } from './host';
import type { HearthApp, HearthWidget, ThemeMode, WidgetSize } from '../types';

export type PreviewPlan =
  | { kind: 'widget'; decl: HearthWidget; size: WidgetSize; label: string }
  | { kind: 'page'; url: string; portrait: boolean; label: string }
  | { kind: 'notice'; notice: NoticeKind }
  | { kind: 'card' };

export function planPreview(app: HearthApp, page: { hostname: string; origin: string }): PreviewPlan {
  if (app.origin !== 'formal') {
    const own = previewWidgetFor(app);
    return own
      ? { kind: 'widget', decl: own.decl, size: own.size, label: own.decl.as_preview ? '快览页' : own.size.toUpperCase() }
      : { kind: 'card' };
  }
  const fa = formalApp(app);
  const of = previewOf(fa, false);
  if (of.kind !== 'embed') {
    return of.kind === 'widget'
      ? { kind: 'widget', decl: of.decl as unknown as HearthWidget, size: of.size, label: of.size.toUpperCase() }
      : { kind: 'card' };
  }
  const target = previewTarget(fa, page.hostname, pageSecure(), page.origin);
  if (!target) return { kind: 'card' };
  if (target.kind === 'mixed') return { kind: 'notice', notice: 'mixed' };
  if (target.kind === 'invalid') return { kind: 'notice', notice: 'invalid' };
  // A page the formal Hearth hosts is reached through this plugin's loopback, like on a card.
  let url = target.url;
  if (url.startsWith(`${page.origin}/w/`)) url += `${url.includes('?') ? '&' : '?'}device=desktop&ctx=preview`;
  return { kind: 'page', url: toRuntimeUrl(url, '') ?? url, portrait: app.preview_orientation === 'portrait', label: '网页' };
}

export function PreviewBody({
  plan,
  app,
  mode,
  themeVersion,
  pageOrigin,
}: {
  plan: PreviewPlan;
  app: HearthApp;
  mode: ThemeMode;
  themeVersion: number;
  /** The origin of DSH's own page, for the sandbox rule: a page of this origin loses it. */
  pageOrigin: string;
}) {
  if (plan.kind === 'page') {
    return (
      <iframe
        className="wf-frame loaded"
        style={{ width: '100%', height: '100%', border: 0, display: 'block', colorScheme: mode === 'light' ? 'light' : 'dark' }}
        sandbox={previewSandbox(plan.url, pageOrigin)}
        referrerPolicy="no-referrer"
        title={`${app.name} 预览`}
        tabIndex={-1}
        src={plan.url}
      />
    );
  }
  if (plan.kind === 'notice') {
    return (
      <div className="ec" style={{ height: '100%' }}>
        <div className="ec-body">
          <EmbedNotice kind={plan.notice} />
        </div>
      </div>
    );
  }
  if (plan.kind === 'widget') {
    return (
      <WidgetFrame app={app} decl={plan.decl} size={plan.size} mode={mode} themeVersion={themeVersion} interactive />
    );
  }
  return null;
}
