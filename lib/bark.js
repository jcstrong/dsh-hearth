// Exact JS port of Hearth internal/outlet/bark.go
// Sends JSON payloads to POST {server}/push; device_key always travels in body and is scrubbed from errors.

export const DEFAULT_BARK_SERVER = 'https://api.day.app';
export const DEFAULT_HEARTH_ICON_URL = 'https://gethearth.pages.dev/assets/icon-512.png';

export function normalizeBarkServer(raw) {
  const s = String(raw || '').trim();
  if (!s) return DEFAULT_BARK_SERVER;
  return s.replace(/\/+$/, '');
}

/** Accepts either a raw device key or a full Bark URL like https://api.day.app/<key>/... */
export function parseBarkInput(rawKey, rawServer) {
  const keyText = String(rawKey || '').trim();
  let server = normalizeBarkServer(rawServer);
  let key = keyText;
  if (/^https?:\/\//i.test(keyText)) {
    try {
      const u = new URL(keyText);
      const segs = u.pathname.split('/').filter(Boolean);
      if (segs.length >= 1) {
        key = decodeURIComponent(segs[0]);
        if (!rawServer || normalizeBarkServer(rawServer) === DEFAULT_BARK_SERVER) {
          server = u.origin;
        }
      }
    } catch {
      // Keep original text if URL parsing fails
    }
  }
  return { key, server };
}

function isLoopbackUrl(raw) {
  if (!raw) return false;
  try {
    const h = new URL(String(raw)).hostname.replace(/^\[|\]$/g, '').toLowerCase();
    return h === 'localhost' || h === '127.0.0.1' || h === '::1';
  } catch {
    return false;
  }
}

/**
 * Resolves the icon URL sent to Bark. iOS downloads the icon directly from the phone,
 * so loopback URLs (127.0.0.1 / localhost) and SVG images cannot render and fall back
 * to the default public Hearth PNG icon.
 */
export function resolveBarkIcon(rawIcon) {
  const s = String(rawIcon || '').trim();
  if (s && /^https?:\/\//i.test(s) && !isLoopbackUrl(s)) {
    try {
      const u = new URL(s);
      if (!u.pathname.toLowerCase().endsWith('.svg')) {
        return u.href;
      }
    } catch {
      // Fall back to default Hearth icon
    }
  }
  return DEFAULT_HEARTH_ICON_URL;
}

function scrub(text, key) {
  if (!key) return String(text || '');
  return String(text || '').split(key).join('***');
}

export function mapLevelToBark(level) {
  switch (String(level || '').toLowerCase()) {
    case 'passive':
      return 'passive';
    case 'warn':
    case 'warning':
    case 'timesensitive':
      return 'timeSensitive';
    case 'error':
    case 'critical':
      return 'critical';
    default:
      return 'active';
  }
}

async function sendBarkOnce(device, message, fetchImpl = fetch) {
  const server = normalizeBarkServer(device.server);
  const endpoint = `${server}/push`;
  const payload = {
    device_key: device.key,
    title: String(message.title || 'Hearth'),
    body: String(message.body || ''),
  };
  if (message.level) payload.level = mapLevelToBark(message.level);
  // Omit loopback URLs (127.0.0.1 / localhost) because a phone cannot reach the Mac's loopback address
  if (message.url && !isLoopbackUrl(message.url)) payload.url = String(message.url);
  if (message.group) payload.group = String(message.group);
  payload.icon = resolveBarkIcon(message.icon);

  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), 5000);
  try {
    const resp = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: ac.signal,
    });
    const raw = (await resp.text()).slice(0, 2048);
    if (resp.status === 200) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.code === 'number' && parsed.code !== 0 && parsed.code !== 200) {
          return {
            device: device.name,
            ok: false,
            error: `Bark rejected push (code ${parsed.code}): ${scrub(parsed.message || '', device.key)}`,
          };
        }
      } catch {
        // Non-JSON 200 treated as accepted
      }
      return { device: device.name, ok: true };
    }
    return {
      device: device.name,
      ok: false,
      retryable: resp.status >= 500,
      error: `Bark HTTP ${resp.status}: ${scrub(raw.trim(), device.key)}`,
    };
  } catch (err) {
    return {
      device: device.name,
      ok: false,
      retryable: true,
      error: scrub(err?.name === 'AbortError' ? 'Bark request timeout (5s)' : err?.message || String(err), device.key),
    };
  } finally {
    clearTimeout(timer);
  }
}

export async function sendBarkToDevice(device, message, fetchImpl = fetch) {
  const first = await sendBarkOnce(device, message, fetchImpl);
  if (first.ok || !first.retryable) return first;
  await new Promise((r) => setTimeout(r, 800));
  return sendBarkOnce(device, message, fetchImpl);
}

export async function deliverBarkAll(devices, message, fetchImpl = fetch) {
  if (!Array.isArray(devices) || devices.length === 0) return [];
  return Promise.all(devices.map((d) => sendBarkToDevice(d, message, fetchImpl)));
}
