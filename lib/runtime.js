// The board's runtime surface on DSH's own web server, same-origin with the page.
//
// The loopback server (hosting.js) is the one place widget pages, hosted app pages, app icons and
// the read-only integration proxy are served from — but it answers on 127.0.0.1 alone, so a page
// opened at another address of this DSH (a tailnet name, a LAN name) could only point a frame or
// an image at the browser's own loopback, where nothing listens. Everything the board loads now
// goes through `/_hearth/r/<loopback path>`: a named route on DSH's webServer, admitted by DSH's
// own source and credential policy, that forwards to the loopback server in process.
//
// What that costs is settled by the browser, not by choice: a widget page runs sandboxed without
// an origin, and from inside it every request — stylesheet, script, image, fetch — is labelled
// cross-site and carries no cookie. DSH's source policy refuses exactly those, so a page served
// this way can load nothing more from this origin on its own. Each widget page is therefore made
// self-contained before it is handed over (its kit stylesheet and script inlined, its root-relative
// addresses kept under the runtime prefix), and a small script inside it routes the data reads a
// widget makes (the integration proxy, a built-in page's API, an icon) through the signed-in DSH
// page, which performs them on the widget's behalf and posts the answer back.

import { RUNTIME_PREFIX, isRuntimePath, selfContainWidgetHtml } from './runtime-page.js';

export { RUNTIME_PREFIX, isRuntimePath, selfContainWidgetHtml };

const READ_METHODS = new Set(['GET', 'HEAD']);
// What the browser sends that the loopback decides on: content negotiation and revalidation.
const FORWARD_REQUEST_HEADERS = ['accept', 'if-none-match', 'if-modified-since', 'range'];
// What the loopback answers that a browser acts on. Cookies, CORS and framing policy are not
// among them: the DSH page is same-origin with this route and decides those for itself.
const FORWARD_RESPONSE_HEADERS = [
  'content-type', 'cache-control', 'etag', 'last-modified', 'x-hearth-key-state', 'content-disposition', 'location',
];

function pick(source, names) {
  const out = {};
  for (const name of names) {
    const value = typeof source.get === 'function' ? source.get(name) : source[name];
    if (value !== undefined && value !== null && value !== '') out[name] = value;
  }
  return out;
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function writeUpstream(res, upstream, body, head = false) {
  const headers = pick(upstream.headers, FORWARD_RESPONSE_HEADERS);
  // A body the proxy rewrote no longer has the upstream's length or validator.
  if (body === undefined) {
    const length = upstream.headers.get('content-length');
    if (length !== null && /^\d+$/.test(length)) headers['content-length'] = length;
  } else {
    delete headers.etag;
    delete headers['content-length'];
  }
  res.writeHead(upstream.status, headers);
  res.end(head || body === undefined ? undefined : body);
}

/** The page of a widget: `/w/<app>/<name>`, as the loopback serves it (never a kit or asset path). */
const WIDGET_PAGE_RE = /^\/w\/[^/]+\/[^/]+\/?$/;

/**
 * The route handler behind `/_hearth/r`. Reads only; the notification intake keeps its loopback
 * address. `getLoopbackBaseUrl` names the loopback server, '' before it listens.
 */
export function createRuntimeProxy(getLoopbackBaseUrl) {
  return async function handleRuntime(req, res) {
    try {
      const base = getLoopbackBaseUrl();
      if (!base) {
        sendJson(res, 503, { code: 'runtime_unavailable', message: 'Hearth runtime is not listening yet.' });
        return;
      }
      const url = new URL(req.url || '/', 'http://hearth.runtime');
      const target = url.pathname.slice(RUNTIME_PREFIX.length) || '/';
      if (!isRuntimePath(target)) {
        sendJson(res, 404, { code: 'not_found', path: target });
        return;
      }
      if (!READ_METHODS.has(req.method)) {
        res.writeHead(405, { Allow: 'GET, HEAD', 'Cache-Control': 'no-store' });
        res.end();
        return;
      }
      const pathAndSearch = `${target}${url.search}`;
      // The loopback answers GET only; a HEAD is read whole and answered without its body.
      const upstream = await fetch(`${base}${pathAndSearch}`, {
        method: 'GET',
        headers: pick(req.headers, FORWARD_REQUEST_HEADERS),
        redirect: 'manual',
        signal: AbortSignal.timeout(30_000),
      });
      const contentType = upstream.headers.get('content-type') || '';
      if (WIDGET_PAGE_RE.test(target) && /^\s*text\/html/i.test(contentType)) {
        const html = await upstream.text();
        const page = await selfContainWidgetHtml(html, { loopbackBase: base, pathAndSearch });
        writeUpstream(res, upstream, page, req.method === 'HEAD');
        return;
      }
      writeUpstream(res, upstream, Buffer.from(await upstream.arrayBuffer()), req.method === 'HEAD');
    } catch (err) {
      sendJson(res, err?.status || 502, { code: err?.code || 'runtime_error', message: String(err?.message || err) });
    }
  };
}

/**
 * A read the DSH page makes for a sandboxed widget frame (the relay): the same runtime paths the
 * frame could have read itself had the browser let it, GET and HEAD only. The path is validated
 * here again — the page only asks, the Host decides.
 */
export async function relayWidgetRead(base, pathAndSearch, { method = 'GET', headers = {} } = {}) {
  if (!base) throw Object.assign(new Error('Hearth runtime is not listening yet.'), { status: 503, code: 'runtime_unavailable' });
  let target;
  try {
    target = new URL(String(pathAndSearch), 'http://hearth.runtime');
  } catch {
    target = null;
  }
  if (!target || target.origin !== 'http://hearth.runtime' || !isRuntimePath(target.pathname)) {
    throw Object.assign(new Error('Not a Hearth runtime path.'), { status: 400, code: 'bad_path' });
  }
  const upstream = await fetch(`${base}${target.pathname}${target.search}`, {
    // The loopback answers GET only; a HEAD is read whole and answered without its body.
    method: 'GET',
    headers: pick(headers, ['accept', 'range']),
    redirect: 'manual',
    signal: AbortSignal.timeout(30_000),
  });
  return {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: pick(upstream.headers, FORWARD_RESPONSE_HEADERS),
    body: method === 'HEAD' ? null : Buffer.from(await upstream.arrayBuffer()),
  };
}
