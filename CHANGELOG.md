# Changelog

All notable changes to this project are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.1] - 2026-12-17

### Security

- **Agent Watch loopback endpoints now require DSH Host admission.** `/api/builtin/dsh-watch/*` is admitted through DSH's own `connection.admit`, which applies the same Host/Origin source checks and session-cookie verification as every authenticated DSH route. When the `connection` service is unavailable the endpoints stay closed (503); there is deliberately no fallback that only inspects the loopback address, the `Host` header or the `Origin` header. Previously a local process or any web page in the user's browser could read live session titles and change the reminder rules.
- **Origin policy on the watch endpoints.** Sandboxed widget pages (`Origin: null`) may only read the snapshot; rule changes and test notifications are same-origin only. Preflight is refused for state-changing methods. A DNS-rebinding style `Host` header is refused even with a valid cookie.
- **The notification intake no longer sends `Access-Control-Allow-Origin: *`.** `POST /api/notify` can trigger a Bark push, so it is now limited to the Host app's own pages and the sandboxed widget iframes it embeds. Any other web page is refused with `403` before the `notify_key` is even looked at.
- Added `test/watch-access.test.js` (12 cases) and `test/notify-access.test.js` (7 cases) covering the above, including fail-closed behaviour when admission throws or is missing.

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
