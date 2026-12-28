// The formal Hearth's own rules, applied from inside DSH Hearth.
//
// Everything here is imported straight from the formal front end's source (read-only) so a card
// or a preview is decided exactly as it is there. Only the "page" the rules run against differs:
// the formal Hearth resolves addresses relative to the page its board is opened on, and here that
// is DSH's own page — its host decides the LAN and tailnet rewrites — while a page the formal
// Hearth hosts, resolved on that page's origin, is then taken under this plugin's runtime prefix
// (same-origin, see api.ts toRuntimeUrl), which is where the board can load it from.

import type { HomeApp, WidgetDecl } from '../../../../hearth/web/src/lib/types';
import { useHearthStore } from '../store';
import type { HearthApp } from '../types';

export type { HomeApp, WidgetDecl };

/** The host the formal Hearth's address rules take as "this page", and where its /w/ pages load from. */
export function useFormalPage() {
  const remote = useHearthStore((s) => s.remote);
  let hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
  if (remote.mode === 'remote' && remote.url) {
    try {
      hostname = new URL(remote.url).hostname;
    } catch {}
  }
  const pageOrigin = typeof window !== 'undefined' ? window.location.origin : '';
  return { hostname, origin: pageOrigin, pageOrigin };
}

/** An app of this plugin in the formal Hearth's shape, with the formal addresses it keeps for it. */
export function formalApp(app: HearthApp): HomeApp {
  const f = app.formal;
  const g = app.glyph || { bgLight: '#E8EEF9', fgLight: '#2F6FEB', bgDark: '#23324D', fgDark: '#82B1FF' };
  const glyph = app.icon?.glyph || { char: [...(app.name || app.id)][0] || '?', light: { bg: g.bgLight, fg: g.fgLight }, dark: { bg: g.bgDark, fg: g.fgDark } };
  const icon: HomeApp['icon'] = { type: 'glyph', ...(app.icon || {}), glyph } as HomeApp['icon'];
  return {
    id: app.id,
    name: app.name,
    description: app.description,
    kind: (f?.kind || app.kind || 'link') as HomeApp['kind'],
    source: (app.source || 'manual') as HomeApp['source'],
    url: f?.url || app.external_url || undefined,
    local_url: f?.local_url || undefined,
    remote_url: f?.remote_url || undefined,
    alt_urls: f?.alt_urls || undefined,
    lan_port: f?.lan_port || undefined,
    icon,
    widgets: (app.widgets || []) as unknown as WidgetDecl[],
    preview_url: app.preview_url || undefined,
    preview_orientation: (app.preview_orientation || 'auto') as HomeApp['preview_orientation'],
  };
}
