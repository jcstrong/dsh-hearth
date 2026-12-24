# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- **Widget layout is the agent's.** The skill's per-size "适用场景" column and the tool descriptions no longer prescribe a layout: `hearth_task_open` now returns Hearth's hard constraints (safety, theme tokens, canvas, data channel, fallbacks) plus an explicit delegation of layout to the agent, and the kit classes are listed as an optional menu rather than a skeleton. The `xl` grid span is corrected from 8×4 to 6×4 in the tool description, skill and README.
- **`hearth_widget_set` gained `dry_run`.** Connected to a formal Hearth, a dry run lints and temporarily installs the page without writing; the reply now carries `status`, `change_id`, `preview_url` and the server's lint `warnings` (previously dropped), so agents can clear lint before the real write. `RemoteHearthAdapter.writeWidget` is the new entry; `upsertWidget` keeps returning the app alone.
- Added `test/widget-dry-run.test.js` covering the dry run (lint warning surfaced, nothing written) and the real write against a formal Hearth binary.
- **The formal Hearth holds the one set.** While connected, the board layout, theme, home screen name, quiet hours and Bark devices are the formal Hearth's — read from and written to it, changed in real time from either side — instead of a second set of the plugin's own. After a first sync the plugin asks once whether this panel keeps the same layout as the formal Hearth (`follow`, the default until answered: edits write straight back and the formal Hearth's conflict check surfaces as a 409 the board reloads on) or arranges an independent copy (`independent`, which starts as a copy of the formal board and can be re-copied from it). The DSH-only Agent Watch card is laid over the formal board at the end and never written to it. When the formal Hearth cannot be reached the last copy is shown (`stale`) and saves are refused. The "copy the formal layout once" action is now only the starting point of an independent layout.
- **The first sync carries an app's whole configuration.** Apps made in the plugin take the end of the formal board with the card size they have here, and their data sources go with their secrets (write-only there too), so their cards keep reading through the formal Hearth's proxy.
- `hearth_connect_remote` gained `action=set_layout_mode` (`layout_mode`: `follow` | `independent`); its `connect` reply carries `layout_mode` and an `ask_user` prompt until the user has answered. `hearth_app_publish` places a new app at the end of the formal board with its `size`.
- A second block of an app is keyed `app:<id>#<8 of a-z0-9>`, the key a formal Hearth accepts, so a board is written back as it is.
- `test/sync-mode.test.js` and `test/sync-routes.test.js` are rewritten for the above around the new `test/_formal.js`.

## [0.1.1] - 2026-12-17

### Security

- **Agent Watch loopback endpoints now require DSH Host admission.** `/api/builtin/dsh-watch/*` is admitted through DSH's own `connection.admit`, which applies the same Host/Origin source checks and session-cookie verification as every authenticated DSH route. When the `connection` service is unavailable the endpoints stay closed (503); there is deliberately no fallback that only inspects the loopback address, the `Host` header or the `Origin` header. Previously a local process or any web page in the user's browser could read live session titles and change the reminder rules.
- **Origin policy on the watch endpoints.** Sandboxed widget pages (`Origin: null`) may only read the snapshot; rule changes and test notifications are same-origin only. Preflight is refused for state-changing methods. A DNS-rebinding style `Host` header is refused even with a valid cookie.
- **The notification intake no longer sends `Access-Control-Allow-Origin: *`.** `POST /api/notify` can trigger a Bark push, so it is now limited to the Host app's own pages and the sandboxed widget iframes it embeds. Any other web page is refused with `403` before the `notify_key` is even looked at.
- Added `test/watch-access.test.js` (13 cases) and `test/notify-access.test.js` (7 cases) covering the above, including fail-closed behaviour when admission throws or is missing.

### Changed

- **Sync mode with a formal Hearth.** While connected, the app registry is shared: apps made here are pushed to the formal Hearth on the first connect and every app read/write goes there, so both sides hold the same apps drawn the same way. The board layout, settings (theme, name, DND, Bark devices) and the DSH-only built-ins stay this plugin's own.
- **Adaptive row strategy.** The horizontal band now follows Hearth's row strategy (adaptive 6/4 rows by panel height); a saved fixed 4–8 row count is kept. A theme saved under the old fixed-4 default moves once to adaptive.
- **Agent Watch notifies only on a real wait.** A notification is raised when a session actually waits for approval or a reply, and retired automatically once the wait is handled or the session ends. Stale waits from a previous run are swept on restart so the badge starts clean.
- Embedded page regions (formal Hearth's framed crops) are drawn the way the formal Hearth draws them.

### Fixed

- The read-only integration proxy rejects scheme-bearing and protocol-relative paths, locks requests to the configured upstream origin and never follows redirects.
- Static and widget file paths are validated against a slug allow-list and a directory boundary.
- Malformed JSON bodies to `/api/notify` and the watch rule endpoint return `400` instead of `500`.

## [0.1.0] - 2026-12-15

- Initial release: horizontal Bento home screen in the DSH sidebar, 5-size Agent widgets, Space Quick Look, drag-and-drop layout editing, built-in Agent Watch, write-only data source proxies and a notification center with Bark push. 7 native agent tools and a built-in skill.
