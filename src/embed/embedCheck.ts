// Copied from the formal Hearth (web/src/widget/embedCheck.ts) — only the API client differs:
// here the server's look at a page is fetched through this plugin's authenticated routes, which
// forward it to the formal Hearth.

import { useEffect, useState } from 'react';
import { embedCheckKind, type EmbedCheckKind } from '../../../../hearth/web/src/lib/embed';
import { hearthApi } from '../api';

// The server's look at an embedded page (GET …/embed-check), kept for as long as it can be
// trusted. A browser cannot tell that a page was refused — the frame's load fires all the same —
// so the server reads the page's headers once for every frame of the page, and the answer is
// shared by them.

export type EmbedVerdict = EmbedCheckKind | 'unknown';

/** How long a look stands; it is taken again the next time the page is needed after that. */
export const EMBED_CHECK_TTL = 10 * 60_000;

interface Look {
  at: number;
  promise: Promise<EmbedVerdict>;
  value?: EmbedVerdict;
}

const looks = new Map<string, Look>();
const keyOf = (appId: string, name: string, url: string): string => `${appId}/${name}@${url}`;

/** The look at this page, taken now unless a fresh one is kept. */
export function embedVerdict(appId: string, name: string, url: string): Promise<EmbedVerdict> {
  const key = keyOf(appId, name, url);
  const kept = looks.get(key);
  if (kept && Date.now() - kept.at < EMBED_CHECK_TTL) return kept.promise;
  const look: Look = { at: Date.now(), promise: Promise.resolve('unknown') };
  look.promise = hearthApi.embedCheck(appId, name).then(
    (check) => {
      look.value = embedCheckKind(check);
      return look.value;
    },
    () => 'unknown',
  );
  looks.set(key, look);
  return look.promise;
}

/** What a fresh look at this page said, while the answer is already in; undefined else. */
export function cachedVerdict(appId: string, name: string, url: string): EmbedVerdict | undefined {
  const kept = looks.get(keyOf(appId, name, url));
  return kept && Date.now() - kept.at < EMBED_CHECK_TTL ? kept.value : undefined;
}

/** Drops what was seen of a widget's page, so that it is looked at again. */
export function forgetEmbedVerdict(appId: string, name: string): void {
  const prefix = `${appId}/${name}@`;
  for (const key of [...looks.keys()]) if (key.startsWith(prefix)) looks.delete(key);
}

export function useEmbedVerdict(appId: string, name: string, url: string | null, active: boolean, again = 0): EmbedVerdict | undefined {
  const [seen, setSeen] = useState<{ url: string | null; verdict?: EmbedVerdict }>(() => ({ url: null }));
  const verdict = seen.url === url ? seen.verdict : url === null ? undefined : cachedVerdict(appId, name, url);

  useEffect(() => {
    if (url === null) return;
    let alive = true;
    const look = (): void => {
      void embedVerdict(appId, name, url).then((next) => {
        if (alive) setSeen({ url, verdict: next });
      });
    };
    look();
    const id = active ? window.setInterval(look, EMBED_CHECK_TTL) : 0;
    return () => {
      alive = false;
      if (id !== 0) window.clearInterval(id);
    };
  }, [appId, name, url, active, again]);

  return verdict;
}
