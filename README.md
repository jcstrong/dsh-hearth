# dsh-hearth

Hearth home screen plugin for [DeepSeek Harness (DSH)](https://github.com/deepseek-ai): a horizontal Bento dashboard for local self-hosted web apps, 5-size Agent widgets, Space Quick Look previews, built-in Agent Watch (`dsh-watch`), optional formal Hearth sync, write-only data source proxies, and Bark notifications.

![DSH Hearth preview](docs/preview.svg)

## Features

- **Horizontal Bento Home Screen**: Dedicated `Hearth` entry in the DSH left sidebar with real-time unread badge, drag-and-drop layout editing, OKLCH palettes, and light/dark/night modes.
- **5-Size Widgets & Quick Look**: Supports `icon` (1×1), `s` (2×2), `m` (4×2), `l` (4×4), and `xl` (8×4) cards with template widgets, sandboxed HTML widget pages (`sandbox="allow-scripts"`), and interactive Space Quick Look previews.
- **Native DSH Agent Tools & Built-in Skill**:
  - `hearth_app_list`
  - `hearth_app_publish`
  - `hearth_widget_set`
  - `hearth_task_open`
  - `hearth_integration_set`
  - `hearth_notify`
  - `hearth_connect_remote`
- **Built-in Agent Watch (`dsh-watch`)**: Monitors running DSH sessions, approval prompts, questions, and background jobs, delivering live status cards and Bark alerts.
- **Write-Only Data Source Secrets & Read-Only Proxy**: Secrets are never returned by any API or Agent tool; widgets read upstream APIs through a same-origin `GET`/`HEAD`-only proxy.
- **Notification Center & Bark Push**: Per-app mute, multi-window quiet hours (DND), deduplication keys, live sidebar badge via SSE, and Bark mobile push (`https://api.day.app` or self-hosted).
- **Formal Hearth Connection**: Optionally connect to an existing formal Hearth server to sync apps, layouts, notifications, and SSE updates in real time.

## Installation (Local Directory)

1. Clone this repository:
   ```bash
   git clone https://github.com/jcstrong/dsh-hearth.git
   ```
2. In DeepSeek Harness, open **Plugins** → **Add plugin** and select the cloned `dsh-hearth` directory.

## Requirements

- DeepSeek Harness `^0.3.0-rc.1`
- Node.js runtime with built-in `node:sqlite` (bundled with DSH)

## License

[Apache-2.0](LICENSE)
