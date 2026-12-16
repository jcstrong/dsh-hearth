// Exact JS port of Hearth internal/uikit (oklch.go + palettes.go + tokens.go)
// Zero dependencies, deterministic OKLCH -> sRGB semantic tokens and widget kit.css.

const GAMUT_EPS = 1e-5;

export const BUILTIN_PALETTES = [
  {
    id: 'ink', name: '纸墨', kind: 'scheme', builtin: true,
    neutral: { hue: 75, chroma: 0.006 },
    accent: { hue: 75, chroma: 0.006, chroma_dark: 0, light_l: 0.25, dark_l: 0.93 },
  },
  {
    id: 'celadon', name: '青瓷', kind: 'scheme', builtin: true,
    neutral: { hue: 170, chroma: 0.005 },
    accent: { hue: 172, chroma: 0.075, chroma_dark: 0, light_l: 0.50, dark_l: 0.82 },
  },
  {
    id: 'ultramarine', name: '群青', kind: 'scheme', builtin: true,
    neutral: { hue: 262, chroma: 0.006 },
    accent: { hue: 266, chroma: 0.19, chroma_dark: 0.12, light_l: 0.47, dark_l: 0.75 },
  },
  {
    id: 'dusk', name: '暮紫', kind: 'scheme', builtin: true,
    neutral: { hue: 300, chroma: 0.004 },
    accent: { hue: 300, chroma: 0.12, chroma_dark: 0.09, light_l: 0.49, dark_l: 0.77 },
  },
  { id: 'warm', name: '暖', kind: 'neutral', builtin: true, neutral: { hue: 75, chroma: 0.006 } },
  { id: 'pure', name: '中', kind: 'neutral', builtin: true, neutral: { hue: 0, chroma: 0 } },
  { id: 'cool', name: '冷', kind: 'neutral', builtin: true, neutral: { hue: 250, chroma: 0.008 } },
];

export const DEFAULT_THEME_PARAMS = {
  scheme: 'ink',
  neutral: 'auto',
  card: 'tonal',
  radius: 12,
  gap: 12,
  icons: 'color',
  mode: 'system',
  flow: 'horizontal',
  // Hearth's default leaves band_rows out, which is 0: adaptive. The board then shows 6 rows (4 on a
  // short screen, 8 when saved cards sit that low) instead of a fixed count.
  band_rows: 0,
};

// Twin of Hearth internal/uikit.GridDesktopHorizontal: the desktop board is packed 12 columns wide,
// 6 rows to a band unless the theme fixes another count (4-8). Adaptive (0) reports this default too,
// since only the screen can say whether it resolves to 4, 6 or 8 rows.
export const GRID_DESKTOP_HORIZONTAL = Object.freeze({ cols: 12, band_rows: 6 });

function encode8(x) {
  let v = x <= 0.0031308 ? 12.92 * x : 1.055 * Math.pow(x, 1 / 2.4) - 0.055;
  if (v < 0) v = 0;
  if (v > 1) v = 1;
  return Math.round(v * 255);
}

export function oklchToRgb(l, c, h) {
  if (!Number.isFinite(l) || !Number.isFinite(c) || !Number.isFinite(h)) {
    return { rgb: [0, 0, 0], inGamut: false };
  }
  const hr = (h * Math.PI) / 180;
  const a = c * Math.cos(hr);
  const b = c * Math.sin(hr);

  const l_ = l + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = l - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = l - 0.0894841775 * a - 1.2914855480 * b;
  const lc = l_ * l_ * l_;
  const mc = m_ * m_ * m_;
  const sc = s_ * s_ * s_;

  const lin = [
    4.0767416621 * lc - 3.3077115913 * mc + 0.2309699292 * sc,
    -1.2684380046 * lc + 2.6097574011 * mc - 0.3413193965 * sc,
    -0.0041960863 * lc - 0.7034186147 * mc + 1.7076147010 * sc,
  ];
  let inGamut = true;
  const rgb = lin.map((x) => {
    if (x < -GAMUT_EPS || x > 1 + GAMUT_EPS) inGamut = false;
    return encode8(x);
  });
  return { rgb, inGamut };
}

function hexColor([r, g, b]) {
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
}

function rgbaStr([r, g, b], a) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function solid(l, c, h) {
  return hexColor(oklchToRgb(l, c, h).rgb);
}

function alpha(l, c, h, a) {
  return rgbaStr(oklchToRgb(l, c, h).rgb, a);
}

export function normalizeThemeParams(raw = {}) {
  const scheme = BUILTIN_PALETTES.some((p) => p.kind === 'scheme' && p.id === raw.scheme) ? raw.scheme : DEFAULT_THEME_PARAMS.scheme;
  const neutral =
    raw.neutral === 'auto' || BUILTIN_PALETTES.some((p) => p.kind === 'neutral' && p.id === raw.neutral)
      ? raw.neutral
      : DEFAULT_THEME_PARAMS.neutral;
  const card = ['raised', 'outline', 'tonal'].includes(raw.card) ? raw.card : DEFAULT_THEME_PARAMS.card;
  const radius = Math.max(8, Math.min(32, Number.isFinite(Number(raw.radius)) ? Math.round(Number(raw.radius)) : DEFAULT_THEME_PARAMS.radius));
  const gap = Math.max(8, Math.min(24, Number.isFinite(Number(raw.gap)) ? Math.round(Number(raw.gap)) : DEFAULT_THEME_PARAMS.gap));
  const icons = raw.icons === 'mono' ? 'mono' : 'color';
  const mode = ['light', 'dark', 'night', 'system'].includes(raw.mode) ? raw.mode : DEFAULT_THEME_PARAMS.mode;
  // As Hearth's ValidateTheme: 0 = adaptive, or a fixed 4-8; anything else is the default.
  const rows = Number(raw.band_rows);
  const band_rows = rows === 0 || (rows >= 4 && rows <= 8) ? rows : DEFAULT_THEME_PARAMS.band_rows;
  return { scheme, neutral, card, radius, gap, icons, mode, flow: 'horizontal', band_rows };
}

export function buildTokensForMode(params, mode) {
  const p = normalizeThemeParams(params);
  const scheme = BUILTIN_PALETTES.find((x) => x.kind === 'scheme' && x.id === p.scheme) || BUILTIN_PALETTES[0];
  let neutral = scheme.neutral;
  if (p.neutral && p.neutral !== 'auto') {
    const np = BUILTIN_PALETTES.find((x) => x.kind === 'neutral' && x.id === p.neutral);
    if (np) neutral = np.neutral;
  }
  const a = scheme.accent;
  const chromaDark = a.chroma_dark || a.chroma;
  const nh = neutral.hue;
  const nc = neutral.chroma;
  const light = mode === 'light';
  const night = mode === 'night';
  const ts = {};

  if (light) {
    ts.canvas = solid(0.955, nc, nh);
    ts.card = solid(1, 0, 0);
    ts['card-2'] = solid(0.968, nc, nh);
    ts.menu = solid(1, 0, 0);
    ts.line = alpha(0.25, 2 * nc, nh, '0.08');
    ts['line-2'] = alpha(0.25, 2 * nc, nh, '0.15');
    ts.track = solid(0.92, nc, nh);
    ts.t1 = solid(0.24, 1.2 * nc, nh);
    ts.t2 = solid(0.48, nc, nh);
    ts.t3 = solid(0.60, nc, nh);
    ts.accent = solid(a.light_l, a.chroma, a.hue);
    ts['accent-soft'] = alpha(a.light_l, a.chroma, a.hue, '0.12');
    ts['on-accent'] = solid(0.99, 0, 0);
    ts.plate = solid(0.955, nc, nh);
    const sh = alpha(0.2, 0.02, nh, '0.05');
    const sh2 = alpha(0.2, 0.02, nh, '0.14');
    ts.shadow = `0 1px 2px ${sh}, 0 8px 24px -12px ${sh2}`;
    const l1 = alpha(0.2, 0.02, nh, '0.06');
    const l2 = alpha(0.2, 0.02, nh, '0.30');
    ts['shadow-lift'] = `0 2px 4px ${l1}, 0 24px 48px -16px ${l2}`;
    ts.ok = '#21914E';
    ts.warn = '#9D6300';
    ts['warn-dot'] = '#E5A323';
    ts.bad = '#D03833';
    ts.exited = '#9A2925';
  } else {
    if (night) {
      ts.canvas = solid(0, 0, 0);
      ts.card = solid(0.16, nc, nh);
      ts['card-2'] = solid(0.21, nc, nh);
      ts.menu = solid(0.22, nc, nh);
    } else {
      ts.canvas = solid(0.175, nc, nh);
      ts.card = solid(0.228, nc, nh);
      ts['card-2'] = solid(0.265, nc, nh);
      ts.menu = solid(0.275, nc, nh);
    }
    ts.line = alpha(1, 0, 0, '0.07');
    ts['line-2'] = alpha(1, 0, 0, '0.13');
    ts.track = ts['card-2'];
    ts.t1 = night ? solid(0.92, nc, nh) : solid(0.95, nc, nh);
    ts.t2 = night ? solid(0.72, nc, nh) : solid(0.74, nc, nh);
    ts.t3 = solid(0.60, nc, nh);
    ts.accent = solid(a.dark_l, chromaDark, a.hue);
    ts['accent-soft'] = alpha(a.dark_l, chromaDark, a.hue, '0.16');
    ts['on-accent'] = solid(0.18, nc, nh);
    ts.plate = solid(0.93, nc, nh);
    ts.shadow = 'none';
    ts['shadow-lift'] = `0 24px 48px -12px ${alpha(0, 0, 0, '0.6')}`;
    ts.ok = '#65C281';
    ts.warn = '#EFB146';
    ts['warn-dot'] = '#EFB146';
    ts.bad = '#F26A5F';
    ts.exited = '#CE5249';
  }

  ts.scrim = night ? 'rgba(0, 0, 0, 0.70)' : 'rgba(0, 0, 0, 0.45)';

  if (p.card === 'outline') {
    ts.shadow = 'none';
    if (light) {
      ts.card = solid(0.975, nc, nh);
      ts.line = ts['line-2'];
    }
  } else if (p.card === 'tonal') {
    ts.shadow = 'none';
    ts.line = 'transparent';
    if (light) {
      ts.canvas = solid(0.935, nc, nh);
      ts.card = solid(0.99, 0.5 * nc, nh);
    } else if (night) {
      ts.card = solid(0.17, nc, nh);
    } else {
      ts.card = solid(0.24, nc, nh);
    }
  }

  ts.r = `${p.radius}px`;
  ts.gap = `${p.gap}px`;
  return ts;
}

export function buildThemeResponse(params, version = 1) {
  const p = normalizeThemeParams(params);
  const palettes = BUILTIN_PALETTES.map((pal) => {
    const swatch = pal.kind === 'scheme' && pal.accent
      ? {
          light: solid(pal.accent.light_l, pal.accent.chroma, pal.accent.hue),
          dark: solid(pal.accent.dark_l, pal.accent.chroma_dark || pal.accent.chroma, pal.accent.hue),
        }
      : {
          light: solid(0.955, pal.neutral.chroma, pal.neutral.hue),
          dark: solid(0.175, pal.neutral.chroma, pal.neutral.hue),
        };
    return { ...pal, swatch };
  });
  return {
    version,
    params: p,
    tokens: {
      light: buildTokensForMode(p, 'light'),
      dark: buildTokensForMode(p, 'dark'),
      night: buildTokensForMode(p, 'night'),
    },
    palettes,
  };
}

export function buildKitCss(params, mode = 'light') {
  const concrete = ['light', 'dark', 'night'].includes(mode) ? mode : 'light';
  const tokens = buildTokensForMode(params, concrete);
  const vars = Object.entries(tokens)
    .map(([k, v]) => `--${k}:${v};`)
    .join('');
  return `:root{color-scheme:${concrete === 'light' ? 'light' : 'dark'};--font:"Inter",-apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang SC","HarmonyOS Sans SC","Noto Sans CJK SC","Microsoft YaHei",system-ui,sans-serif;--pad:16px;--hero:40px;${vars}}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;width:100%;height:100%;font-family:var(--font);color:var(--t1);background:transparent;-webkit-font-smoothing:antialiased;font-variant-numeric:tabular-nums}`;
}

// Deterministic monogram glyph palette matching Hearth's warm restrained tones
const MONOGRAM_HUES = [24, 152, 218, 265, 315, 185, 42, 350];
export function monogramStyle(id) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  const hue = MONOGRAM_HUES[h % MONOGRAM_HUES.length];
  return {
    bgLight: solid(0.93, 0.032, hue),
    fgLight: solid(0.38, 0.095, hue),
    bgDark: solid(0.28, 0.035, hue),
    fgDark: solid(0.84, 0.085, hue),
  };
}
