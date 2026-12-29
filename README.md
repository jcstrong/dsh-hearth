# dsh-hearth

Hearth home screen plugin for DeepSeek Harness (DSH): a horizontal Bento dashboard for local self-hosted web apps, 5-size Agent widgets, Space Quick Look previews, drag-and-drop layout editing, built-in Agent Watch (`dsh-watch`), optional formal Hearth sync, write-only data source proxies, and Bark push notifications.

![DSH Hearth home screen inside DeepSeek Harness (light)](docs/screenshots/v0-preview-light.png)

![DSH Hearth home screen in night mode](docs/screenshots/v0-preview-dark.png)

| Appearance settings | Edit mode |
|---|---|
| ![Appearance settings](docs/screenshots/v0-aligned-appearance.png) | ![Edit mode: drag-and-drop layout](docs/screenshots/v0-edit-mode.png) |

## Features

- **Horizontal Bento Home Screen**: Dedicated `Hearth` entry in the DSH left sidebar with real-time unread badge, drag-and-drop layout editing, OKLCH palettes, and light/dark/night themes.
- **5-Size Widgets & Space Quick Look**: Supports `icon` (1×1), `s` (2×2), `m` (4×2), `l` (4×4), and `xl` (6×4) cards with template widgets, sandboxed HTML widget pages (`sandbox="allow-scripts"`), and interactive Space Quick Look previews. Hearth constrains safety, theme tokens, canvas and the data channel only — the layout of a widget page is the agent's to design.
- **Built-in Agent Watch (`dsh-watch`)**: Monitors running DSH sessions, approval requests, user questions, and background jobs, surfacing live cards and Bark mobile alerts.
- **Native DSH Agent Tools & Built-in Skill**:
  - `hearth_app_list`
  - `hearth_app_publish`
  - `hearth_widget_set`
  - `hearth_task_open`
  - `hearth_integration_set`
  - `hearth_notify`
  - `hearth_connect_remote`
- **Write-Only Data Source Secrets & Read-Only Proxy**: Secrets are never returned by any API or Agent tool; widgets read upstream APIs through a same-origin `GET`/`HEAD`-only proxy locked to the configured upstream origin.
- **Notification Center & Bark Push**: Per-app mute, multi-window quiet hours (DND), deduplication keys, live sidebar badge via SSE, and Bark mobile push (`https://api.day.app` or self-hosted, with custom notification icon support).
- **Formal Hearth Sync Mode**: Connect to an existing formal Hearth server and it holds the one set to maintain: apps made here are pushed there on the first connect — to the end of its board, with their card size, cards, previews and data sources — and from then on the app registry, theme, home screen name, quiet hours and Bark devices are the formal Hearth's, changed in real time from either side, with cards and previews drawn exactly as the formal Hearth draws them. After the first sync the plugin asks once whether this panel keeps the same layout as the formal Hearth (edits write straight back, with the formal Hearth's conflict check) or arranges an independent copy of it; the DSH-only Agent Watch card stays on this panel. Notifications go to the formal center under its keys.

## Installation

### Option 1: From npm (recommended)

The package is published on npm as [`dsh-hearth`](https://www.npmjs.com/package/dsh-hearth).

In DeepSeek Harness, open **Plugins** → **Add plugin**, type `dsh-hearth`, and click **Install**.

Or via CLI:

```bash
dsh plugin --profile desktop add dsh-hearth
```

Registry installs get version checks and one-click updates from the **Plugins** page. To try a release published within the last 24 hours right away, name the version explicitly (e.g. `dsh-hearth@0.1.1`), because pnpm skips releases younger than 24 hours by default.

### Option 2: Via DSH Plugin Market (Discover)

1. In DeepSeek Harness, open **Plugins** and enable **Custom plugin indexes** (`@deepseek-ai/dsh-experimental-plugin-market-bundle`).
2. Switch to the **Discover** tab and click **Add index source**.
3. Enter this repository URL (reads `index.json` on the default branch):
   ```text
   https://github.com/jcstrong/dsh-hearth
   ```
4. Click **Install** on **DSH Hearth**.

The same index is also reachable directly as `https://raw.githubusercontent.com/jcstrong/dsh-hearth/main/index.json`. Community indexes (`dsh-plugin-catalog` for dsh-market, `dshopen.org`) pick the package up from npm automatically.

### Option 3: Direct from GitHub

In DeepSeek Harness, open **Plugins** → **Add plugin** and enter:

```text
github:jcstrong/dsh-hearth
```

Or via CLI:

```bash
dsh plugin --profile desktop add github:jcstrong/dsh-hearth
```

### Option 4: Local Directory

```bash
git clone https://github.com/jcstrong/dsh-hearth.git
```

In DeepSeek Harness, open **Plugins** → **Add plugin** and select the cloned `dsh-hearth` directory.

## Requirements & Boundaries

- DeepSeek Harness `^0.4.0-rc.1`
- Node.js runtime with built-in `node:sqlite` (bundled with DSH)
- Local hosting listens on `127.0.0.1` only (default port `17720`, configurable via `port` or `DSH_HEARTH_PORT`) while DSH is running. Disabling the plugin stops the local server while preserving data in `$DSH_HOME/hearth`.

## License

Apache-2.0 — see [LICENSE](LICENSE).
