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
  source: 'template' | 'page';
  sizes: WidgetSize[];
  as_preview?: boolean;
  refresh?: number;
  template_data?: Record<string, unknown>;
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

export interface RemoteConnectionInfo {
  mode: 'local' | 'remote';
  url: string;
  host_name?: string;
  version?: string;
  connected_at?: number;
}

export interface BootPayload {
  site: { name: string };
  apps: HearthApp[];
  layout: HearthLayout;
  theme: HearthTheme;
  unread: number;
  dnd: DndState;
  bark_devices: BarkDevice[];
  local_base_url: string;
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
