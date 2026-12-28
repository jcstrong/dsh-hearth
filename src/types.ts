export type CardSize = 'icon' | 's' | 'm' | 'l' | 'xl';
export type WidgetSize = 's' | 'm' | 'l' | 'xl';
export type ThemeMode = 'light' | 'dark' | 'night';

export interface LayoutItem {
  key: string;
  kind: 'app' | 'spacer';
  app_id?: string;
  size: CardSize;
  x?: number;
  y?: number;
}

export interface HearthWidget {
  name: string;
  source: 'template' | 'page' | 'embed';
  sizes: WidgetSize[];
  as_preview?: boolean;
  refresh?: number;
  template_data?: Record<string, unknown>;
  /** source="embed": the page region, exactly as the formal Hearth declares it. */
  embed?: { url: string; remote_url?: string; crop?: WidgetCrop; crops?: Partial<Record<WidgetSize, WidgetCrop>>; preview_only?: boolean };
  /** source="page": who serves the page — Hearth (proxied), the app itself, or the formal binary. */
  page?: { hosting: 'hearth' | 'app' | 'builtin'; version?: number; entry?: string };
}

export interface WidgetCrop {
  ref_width: number;
  ref_height: number;
  x: number;
  y: number;
  w: number;
  h: number;
  fit?: string;
  fill?: string;
  edges?: Record<string, unknown>;
  corners?: Record<string, unknown>;
  schemes?: Record<string, unknown>;
  engine?: string;
  engines?: Record<string, unknown>;
}

/** An app icon as the formal Hearth describes it (the board draws each type its way). */
export interface HearthIconMeta {
  type: 'image' | 'emoji' | 'glyph' | 'builtin';
  builtin?: string;
  src?: string;
  dark?: string;
  mono?: string;
  emoji?: string;
  glyph?: { char: string; light: { bg: string; fg: string }; dark: { bg: string; fg: string } };
}

export interface HearthIntegration {
  name: string;
  kind: string;
  base_url: string;
  auth_header: string;
  auth_prefix: string;
  note: string;
  key_set: boolean;
  key_hint: string;
}

export interface HearthApp {
  id: string;
  name: string;
  description: string;
  workdir: string;
  kind: string;
  /** How the formal Hearth registered the app (cli | api | mcp | discovered | manual | builtin). */
  source?: string;
  /** 'formal' while the app's definition lives on the connected formal Hearth, else 'local'. */
  origin?: 'local' | 'formal';
  /** An app of this DSH Host alone (Agent Watch): never merged, always served and drawn here. */
  local_only?: boolean;
  size: CardSize;
  position: number;
  url: string;
  local_url: string;
  external_url?: string;
  icon_url?: string;
  widgets: HearthWidget[];
  integrations: HearthIntegration[];
  preview_url: string;
  notify_note: string;
  notify_configured: boolean;
  notify_key_hint: string;
  muted_until: number | null;
  icon?: HearthIconMeta | null;
  preview_orientation?: string;
  /** The formal Hearth's own addresses, which its embed and open rules rewrite from. */
  formal?: {
    local_url: string;
    remote_url: string;
    alt_urls: string[];
    lan_port: number;
    url: string;
    kind: string;
    health: string;
  };
  /** Sync mode only: whether this plugin holds a formal notify key for the app. */
  formal_key_held?: boolean;
  glyph?: {
    bgLight: string;
    fgLight: string;
    bgDark: string;
    fgDark: string;
  };
  created_at: number;
  updated_at: number;
}

export interface BarkDevice {
  name: string;
  server: string;
  key_hint: string;
  created_at: number;
}

export interface BarkDeliveryResult {
  device: string;
  ok: boolean;
  error?: string;
}

export interface DndWindow {
  start: string;
  end: string;
}

export interface DndState {
  enabled: boolean;
  windows: DndWindow[];
}

export interface NotificationItem {
  id: number;
  app_id: string;
  app_name: string;
  title: string;
  body: string;
  level: string;
  dedupe_key: string;
  url: string;
  suppressed_dnd: boolean;
  suppressed_muted: boolean;
  bark: BarkDeliveryResult[];
  unread: boolean;
  created_at: number;
}

export interface HearthThemeParams {
  scheme: string;
  neutral: string;
  card: 'tonal' | 'raised' | 'outline';
  radius: number;
  gap: number;
  icons: 'color' | 'mono';
  mode: 'system' | 'light' | 'dark' | 'night';
  flow: 'horizontal';
  band_rows: number;
}

export interface HearthPalette {
  id: string;
  name: string;
  kind: 'scheme' | 'neutral';
  builtin: boolean;
  swatch?: { light: string; dark: string };
}

export interface HearthTheme {
  version: number;
  params: HearthThemeParams;
  tokens: Record<ThemeMode, Record<string, string>>;
  palettes: HearthPalette[];
}

export interface HearthLayout {
  id: 'desktop-horizontal';
  flow: 'horizontal';
  version?: number;
  grid: { cols: number; band_rows: number };
  items: LayoutItem[];
  hidden: string[];
}

/**
 * How this panel's board relates to the formal Hearth's while connected: `follow` shows and
 * edits the formal board itself, `independent` arranges this panel's own copy of it. `null`
 * until the user answers the question asked after the first sync; the panel follows meanwhile.
 */
export type LayoutMode = 'follow' | 'independent';

export interface RemoteConnectionInfo {
  mode: 'local' | 'remote';
  url: string;
  host_name?: string;
  version?: string;
  connected_at?: number;
  layout_mode?: LayoutMode | null;
  /** The formal Hearth could not be reached and the last copy of its apps is shown. */
  stale?: boolean;
  /** What the first sync did, until dismissed; the formal notify keys in it are shown only here. */
  sync_report?: SyncReport | null;
}

export interface SyncReport {
  pushed: string[];
  kept: string[];
  failed: { id: string; reason: string }[];
  keys: { id: string; name: string; notify_key: string }[];
  at?: number;
}

export interface BootPayload {
  site: { name: string };
  apps: HearthApp[];
  layout: HearthLayout;
  theme: HearthTheme;
  unread: number;
  dnd: DndState;
  bark_devices: BarkDevice[];
  /** The loopback server's address: for a shell on this machine, never for the page (see RUNTIME_BASE). */
  local_base_url: string;
  /** Where the board loads its pages and data from, same-origin with the page (api.ts RUNTIME_BASE). */
  runtime_base?: string;
  remote?: RemoteConnectionInfo;
  /** Set once after the upgrade that moved the default row count from a fixed 4 to Hearth's adaptive. */
  theme_notice?: 'band_rows';
}

export type SettingsPage =
  | { kind: 'appearance' }
  | { kind: 'notify' }
  | { kind: 'connection' }
  | { kind: 'app'; appId: string };

export type SidePanelKind = 'add' | 'appearance' | null;
