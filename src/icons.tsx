// The small line icons Hearth's own settings pages and toolbar use (home/icons.tsx and settings/icons.tsx),
// drawn with the same strokes so they sit beside the originals at 16–18px.

import type { ReactNode } from 'react';

const S = (children: ReactNode, extra?: Record<string, unknown>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...extra}
  >
    {children}
  </svg>
);

export const ChevronIcon = () => S(<path d="m9 6 6 6-6 6" />);
export const CloseIcon = () => S(<path d="M6 6l12 12M18 6 6 18" />);
export const BellIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 1 1 10 0v3.2c0 .5.2 1 .6 1.4L19 17h-4z" />
    <path d="M10 20a2 2 0 0 0 4 0" />
  </svg>
);
export const GearIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </svg>
);
/** A link / address, for a web app's row. */
export const GlobeIcon = () => S(<><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>);
/** A document, for an app this plugin hosts. */
export const PageIcon = () => S(<><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5" /></>);
/** A key, for a data source's secret. */
export const KeyIcon = () => S(<><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8M17 5l2 2M14.5 7.5 17 10" /></>);
/** A grid of cards, for a widget. */
export const TilesIcon = () => S(<><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="14" y="4" width="6" height="7" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="13" y="14" width="7" height="6" rx="1.5" /></>);
/** A phone, for Bark. */
export const PhoneIcon = () => S(<><rect x="7" y="2.5" width="10" height="19" rx="2.5" /><path d="M11 18.5h2" /></>);
/** A moon, for quiet hours. */
export const MoonIcon = () => S(<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />);
/** A bell with a slash, for a muted app. */
export const BellOffIcon = () => S(<><path d="M15 17H5l1.4-1.4A2 2 0 0 0 7 14.2V11a5 5 0 0 1 .6-2.4M10.3 6.3A5 5 0 0 1 17 11v3.2c0 .5.2 1 .6 1.4L19 17" /><path d="M10 20a2 2 0 0 0 4 0" /><path d="M4 4l16 16" /></>);
export const CopyIcon = () => S(<><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>);
export const ExternalIcon = () => S(<><path d="M14 4h6v6" /><path d="M20 4 11 13" /><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" /></>);
export const PlusIcon = () => S(<path d="M12 5v14M5 12h14" />);
export const TrashIcon = () => S(<><path d="M4 7h16" /><path d="M10 11v6M14 11v6" /><path d="M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13" /><path d="M9 7V4h6v3" /></>);
export const RefreshIcon = () => S(<><path d="M20 11a8 8 0 1 0-2.3 6" /><path d="M20 5v6h-6" /></>);
export const SendIcon = () => S(<path d="m4 12 16-7-5 15-3.5-5.5zM11.5 14.5 20 5" />);
