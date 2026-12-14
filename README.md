# dsh-hearth

Hearth home screen plugin for DeepSeek Harness (DSH): a horizontal Bento dashboard for local self-hosted web apps, 5-size Agent widgets, Space Quick Look previews, drag-and-drop layout editing, built-in Agent Watch (`dsh-watch`), optional formal Hearth sync, write-only data source proxies, and Bark push notifications.

![DSH Hearth preview](docs/preview.svg)

## Features

- **Horizontal Bento Home Screen**: Dedicated `Hearth` entry in the DSH left sidebar with real-time unread badge, drag-and-drop layout editing, OKLCH palettes, and light/dark/night themes.
- **5-Size Widgets & Space Quick Look**: Supports `icon` (1×1), `s` (2×2), `m` (4×2), `l` (4×4), and `xl` (8×4) cards with template widgets, sandboxed HTML widget pages (`sandbox="allow-scripts"`), and interactive Space Quick Look previews.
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
- **Formal Hearth Sync**: Optionally connect to an existing formal Hearth server to sync apps, layouts, notifications, and SSE updates in real time.

## Installation

### Option 1: Via DSH Plugin Market (Discover)

1. In DeepSeek Harness, open **Plugins** and enable **Custom plugin indexes** (`@deepseek-ai/dsh-experimental-plugin-market-bundle`).
2. Switch to the **Discover** tab and click **Add index source**.
3. Enter this repository URL (reads `index.json` on the default branch):
   ```text
   https://github.com/jcstrong/dsh-hearth
   ```
4. Click **Install** on **DSH Hearth**.

### Option 2: Direct from GitHub

In DeepSeek Harness, open **Plugins** → **Add plugin** and enter:

```text
github:jcstrong/dsh-hearth
```

Or via CLI:

```bash
dsh plugin --profile desktop add github:jcstrong/dsh-hearth
```

### Option 3: Local Directory

```bash
git clone https://github.com/jcstrong/dsh-hearth.git
```

In DeepSeek Harness, open **Plugins** → **Add plugin** and select the cloned `dsh-hearth` directory.

## Requirements & Boundaries

- DeepSeek Harness `^0.3.0-rc.1`
- Node.js runtime with built-in `node:sqlite` (bundled with DSH)
- Local hosting listens on `127.0.0.1` only (default port `17720`, configurable via `port` or `DSH_HEARTH_PORT`) while DSH is running. Disabling the plugin stops the local server while preserving data in `$DSH_HOME/hearth`.

## License

Apache-2.0 — see [LICENSE](LICENSE).
