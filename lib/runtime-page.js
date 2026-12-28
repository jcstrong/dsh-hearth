// What a widget page needs to run from DSH's own origin, where the browser lets it load nothing
// further on its own: the runtime path rules shared by the route and the relay, the step that
// makes a page self-contained, and the script that carries its data reads to the DSH page.

export const RUNTIME_PREFIX = '/_hearth/r';

// The loopback paths the board may load through the runtime route: widget pages, their kit and
// assets, hosted app pages, app icons, and the read-only integration proxy.
const RUNTIME_PATH_RE = /^\/(?:w\/.*|apps\/.*|api\/apps\/[^/]+\/icon|api\/apps\/[^/]+\/integrations\/[^/]+\/proxy(?:\/.*)?)$/;
// A path with a dot segment, an empty segment or a backslash never names a file the loopback serves.
const UNSAFE_SEGMENT_RE = /\/\.{1,2}(?:\/|$)|\/\/|\\/;

/** Whether `pathname` (no query, no fragment) is on the runtime surface. */
export function isRuntimePath(pathname) {
  return typeof pathname === 'string' && RUNTIME_PATH_RE.test(pathname) && !UNSAFE_SEGMENT_RE.test(pathname);
}

const ASSET_TTL_MS = 30_000;
const ASSET_MAX_BYTES = 2 * 1024 * 1024;
const DATA_URL_MAX_BYTES = 256 * 1024;
const ASSET_CACHE_MAX = 200;
const assetCache = new Map();

/** One inlined asset as the loopback serves it, kept briefly: the kit follows the theme, and the theme can change. */
async function fetchAsset(key) {
  const hit = assetCache.get(key);
  if (hit && hit.expires > Date.now()) return hit;
  const res = await fetch(key, { signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw Object.assign(new Error(`HTTP ${res.status}`), { status: res.status });
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length > ASSET_MAX_BYTES) throw Object.assign(new Error('asset too large to inline'), { code: 'too_large' });
  const entry = { expires: Date.now() + ASSET_TTL_MS, type: res.headers.get('content-type') || '', buffer };
  if (assetCache.size >= ASSET_CACHE_MAX) assetCache.delete(assetCache.keys().next().value);
  assetCache.set(key, entry);
  return entry;
}

const decodeAttr = (value) => value.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'");
const escapeAttr = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const runtimeHref = (pathAndSearch) => `${RUNTIME_PREFIX}${pathAndSearch}`;

/** A loopback path with its query, from an address already known to be under the runtime prefix. */
function underRuntime(pathnameAndSearch) {
  let u;
  try {
    u = new URL(pathnameAndSearch, 'http://hearth.runtime');
  } catch {
    return null;
  }
  const bare = u.pathname.startsWith(`${RUNTIME_PREFIX}/`) ? u.pathname.slice(RUNTIME_PREFIX.length) : u.pathname;
  return isRuntimePath(bare) ? `${bare}${u.search}` : null;
}

/**
 * The loopback path an address of the page names, or null when it is not this plugin's to serve:
 * root-relative (`/w/...`, as the formal Hearth's pages write them), relative to `documentBase`
 * (a page's own asset), the loopback's own address (as an agent may have written it outright),
 * or already under the runtime prefix.
 */
function resolveReference(ref, { documentBase, loopbackBase }) {
  if (typeof ref !== 'string') return null;
  let s = decodeAttr(ref).trim();
  if (!s || s.startsWith('#') || s.startsWith('//')) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(s)) {
    if (!loopbackBase || !s.startsWith(`${loopbackBase}/`)) return null;
    s = s.slice(loopbackBase.length);
  }
  let u;
  try {
    u = new URL(s, `http://hearth.runtime${documentBase}`);
  } catch {
    return null;
  }
  return underRuntime(`${u.pathname}${u.search}`);
}

async function replaceAsync(haystack, pattern, replacer) {
  const matches = [...haystack.matchAll(pattern)];
  if (matches.length === 0) return haystack;
  const parts = [];
  let last = 0;
  for (const m of matches) {
    parts.push(haystack.slice(last, m.index));
    parts.push(await replacer(...m));
    last = m.index + m[0].length;
  }
  parts.push(haystack.slice(last));
  return parts.join('');
}

const directoryOf = (pathAndSearch) => `${pathAndSearch.split(/[?#]/)[0].replace(/[^/]*$/, '')}`;

/** Style text with its own same-origin pictures carried along, so the sheet needs nothing more from the origin. */
async function inlineCssImages(css, ctx) {
  return replaceAsync(css, /url\(\s*(["']?)([^"')]+)\1\s*\)/gi, async (whole, quote, ref) => {
    const target = resolveReference(ref, ctx);
    if (!target) return whole;
    try {
      const asset = await fetchAsset(`${loopbackBase}${target}`);
      if (asset.buffer.length > DATA_URL_MAX_BYTES) throw new Error('too large for a data URL');
      return `url("data:${asset.type || 'application/octet-stream'};base64,${asset.buffer.toString('base64')}")`;
    } catch {
      return `url("${runtimeHref(target)}")`;
    }
  });
}

/**
 * Make a widget page self-contained. `html` is the page as the loopback serves it, opened at
 * `pathAndSearch` on the loopback; `loopbackBase` is the loopback's address, which a page written
 * by an agent may still name outright. Stylesheets and scripts are inlined, a page's own
 * root-relative addresses are kept under the runtime prefix, a static image is read through the
 * relay, and the relay script goes in first. A resource that cannot be had keeps its own address,
 * under the prefix.
 */
export async function selfContainWidgetHtml(html, { loopbackBase, pathAndSearch }) {
  // Where a relative address of the page resolves: its <base>, else the page's own directory.
  let documentBase = runtimeHref(directoryOf(pathAndSearch));
  let out = html.replace(/<base\b[^>]*\bhref=(["'])([^"']*)\1/i, (whole, quote, href) => {
    let s = decodeAttr(href).trim();
    if (loopbackBase && s.startsWith(`${loopbackBase}/`)) s = s.slice(loopbackBase.length);
    if (!s.startsWith('/')) return whole;
    const target = underRuntime(s.split(/[?#]/)[0]);
    if (!target) return whole;
    documentBase = target.endsWith('/') ? runtimeHref(target) : runtimeHref(directoryOf(target));
    return whole.replace(href, escapeAttr(runtimeHref(target)));
  });
  const ctx = { documentBase, loopbackBase };
  const address = (ref) => resolveReference(ref, ctx);

  // Stylesheets: the kit and any sheet of the page's own, inlined.
  out = await replaceAsync(out, /<link\b[^>]*>/gi, async (tag) => {
    if (!/\brel=(["'])stylesheet\1/i.test(tag)) return tag;
    const href = /\bhref=(["'])([^"']*)\1/i.exec(tag);
    if (!href) return tag;
    const target = address(href[2]);
    if (!target) return tag;
    try {
      const asset = await fetchAsset(`${loopbackBase}${target}`);
      const css = await inlineCssImages(asset.buffer.toString('utf8'), { documentBase: runtimeHref(directoryOf(target)), loopbackBase });
      return `<style data-hearth-inline="${escapeAttr(decodeAttr(href[2]))}">\n${css}\n</style>`;
    } catch {
      return tag.replace(href[2], escapeAttr(runtimeHref(target)));
    }
  });

  // Scripts: the kit and any script of the page's own, inlined in place.
  out = await replaceAsync(out, /<script\b([^>]*?)\bsrc=(["'])([^"']*)\2([^>]*)>\s*<\/script>/gi, async (whole, before, quote, src, after) => {
    const target = address(src);
    if (!target) return whole;
    try {
      const asset = await fetchAsset(`${loopbackBase}${target}`);
      const kept = `${before}${after}`
        .replace(/\s crossorigin(?:=["']\w*["'])?/gi, '')
        .replace(/\s integrity=(["'])[^"']*\1/gi, '')
        .replace(/\s(?:defer|async)(?=[\s>]|$)/gi, '')
        .trim();
      const attrs = kept ? ` ${kept}` : '';
      return `<script${attrs}>\n${asset.buffer.toString('utf8').replace(/<\/script/gi, '<\\/script')}\n</script>`;
    } catch {
      return whole.replace(src, escapeAttr(runtimeHref(target)));
    }
  });

  // A style block of the page's own, with its pictures carried along like an inlined sheet's.
  out = await replaceAsync(out, /<style\b[^>]*>([\s\S]*?)<\/style>/gi, async (whole, css) => {
    if (/^<style\b[^>]*\bdata-hearth-inline=/.test(whole) || !/url\(/i.test(css)) return whole;
    return whole.replace(css, await inlineCssImages(css, ctx));
  });

  // A static image of the proxy or of a hosted asset: no `src`, so the browser sends no request the
  // origin would refuse; the relay script reads it once the document is parsed.
  out = out.replace(/<img\b[^>]*>/gi, (tag) => tag.replace(/(?<![-\w])src=(["'])([^"']*)\1/i, (whole, quote, src) => {
    const target = address(src);
    return target ? `data-hearth-src="${escapeAttr(runtimeHref(target))}"` : whole;
  }));

  // Every other root-relative address of the page's own stays under the prefix.
  out = out.replace(/(?<![-\w])(src|href|poster|data)=(["'])(\/[^"']*)\2/gi, (whole, attr, quote, ref) => {
    const target = underRuntime(decodeAttr(ref));
    return target ? `${attr}=${quote}${escapeAttr(runtimeHref(target))}${quote}` : whole;
  });

  const shim = `<script>${relayShimSource(loopbackBase)}</script>`;
  if (/<head\b[^>]*>/i.test(out)) return out.replace(/<head\b[^>]*>/i, (m) => `${m}\n${shim}`);
  if (/<html\b[^>]*>/i.test(out)) return out.replace(/<html\b[^>]*>/i, (m) => `${m}\n${shim}`);
  return `${shim}\n${out}`;
}

/** The script at the top of a widget page: its reads of the runtime surface, asked of the DSH page. */
export function relayShimSource(loopbackBase) {
  return SHIM
    .replace('__RT__', JSON.stringify(RUNTIME_PREFIX))
    .replace('__LOOP__', JSON.stringify(loopbackBase || ''))
    .replace('__RUNTIME_RE__', JSON.stringify(RUNTIME_PATH_RE.source))
    .replace('__UNSAFE_RE__', JSON.stringify(UNSAFE_SEGMENT_RE.source));
}

// ES5 on purpose: it runs first in whatever a widget's document is.
const SHIM = `/* DSH Hearth: a sandboxed page's reads of its origin go through the signed-in DSH page. */
(function () {
  var RT = __RT__, LOOP = __LOOP__;
  var RUNTIME = new RegExp(__RUNTIME_RE__), UNSAFE = new RegExp(__UNSAFE_RE__);
  var seq = 0, pending = {};
  // The loopback path an address names, when it is on the runtime surface: root-relative as a
  // widget writes it (/api/apps/<id>/integrations/<name>/proxy/...), relative to the page (under
  // the runtime prefix, which comes off again), or the loopback's own address as an agent may
  // have written it outright. Null for anything else, which stays the page's own business.
  function relayPath(url) {
    var u, p;
    try { u = new URL(String(url), location.href); } catch (e) { return null; }
    if (u.origin === location.origin) {
      p = (u.pathname.indexOf(RT + '/') === 0 ? u.pathname.slice(RT.length) : u.pathname) + u.search;
    } else if (LOOP && u.origin === LOOP) {
      p = u.pathname + u.search;
    } else return null;
    var path = p.split('?')[0];
    return RUNTIME.test(path) && !UNSAFE.test(path) ? p : null;
  }
  window.addEventListener('message', function (ev) {
    var d = ev && ev.data;
    if (!d || d.type !== 'hearth-runtime:result') return;
    var cb = pending[d.id];
    if (!cb) return;
    delete pending[d.id];
    cb(d);
  });
  var FAILED = { ok: false, status: 0, headers: {}, body: null };
  function ask(path, method, headers) {
    return new Promise(function (resolve) {
      if (!window.parent || window.parent === window) return resolve(FAILED);
      var id = 'hr_' + (++seq);
      setTimeout(function () { if (pending[id]) { delete pending[id]; resolve(FAILED); } }, 20000);
      pending[id] = resolve;
      window.parent.postMessage({ type: 'hearth-runtime:fetch', id: id, path: path, method: method, headers: headers || {} }, '*');
    });
  }
  function toResponse(d) {
    var status = Number(d.status) || 0;
    if (!status) throw new TypeError('Failed to fetch');
    if (status === 204 || status === 205 || status === 304) return new Response(null, { status: status, statusText: d.statusText || '' });
    return new Response(d.body == null ? null : d.body, { status: status, statusText: d.statusText || '', headers: d.headers || {} });
  }
  var origFetch = window.fetch;
  if (typeof origFetch === 'function') {
    window.fetch = function (input, init) {
      var path = null, method = 'GET', headers = {};
      try {
        var url = typeof input === 'string' ? input : (input && input.url) || String(input);
        var isRequest = typeof input === 'object' && input && typeof input.method === 'string';
        var req = init || (isRequest ? input : {});
        method = String((req && req.method) || 'GET').toUpperCase();
        path = relayPath(url);
        if (path) {
          var h = new Headers((req && req.headers) || (isRequest ? input.headers : undefined));
          ['accept', 'range'].forEach(function (k) { var v = h.get(k); if (v) headers[k] = v; });
        }
      } catch (e) { path = null; }
      if (path && (method === 'GET' || method === 'HEAD')) return ask(path, method, headers).then(toResponse);
      return origFetch.apply(this, arguments);
    };
  }
  // The read's bytes as a data URL. A sandboxed page has no origin of its own, and the browser
  // refuses to load a blob: URL such a page makes (blob:null/...), so the bytes travel as data.
  function dataUrl(d) {
    var type = (d.headers && (d.headers['content-type'] || d.headers['Content-Type'])) || 'application/octet-stream';
    var bytes = new Uint8Array(d.body), binary = '', chunk = 0x8000;
    for (var i = 0; i < bytes.length; i += chunk) binary += String.fromCharCode.apply(null, bytes.subarray(i, Math.min(i + chunk, bytes.length)));
    return 'data:' + type + ';base64,' + btoa(binary);
  }
  // An image pointed at the proxy or a hosted asset: read through the page, then shown from its bytes.
  var desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  if (desc && desc.set) {
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      configurable: true, enumerable: desc.enumerable, get: desc.get,
      set: function (v) {
        var el = this, path = null;
        try { path = relayPath(v); } catch (e) { path = null; }
        if (!path) return desc.set.call(el, v);
        ask(path, 'GET', {}).then(function (d) {
          if (!d.ok) throw new Error('HTTP ' + d.status);
          return dataUrl(d);
        }).then(function (u) { desc.set.call(el, u); }, function () { el.dispatchEvent(new Event('error')); });
      },
    });
  }
  function loadDeferred() {
    var list = document.querySelectorAll('img[data-hearth-src]');
    for (var i = 0; i < list.length; i++) list[i].src = list[i].getAttribute('data-hearth-src');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', loadDeferred); else loadDeferred();
})();`;
