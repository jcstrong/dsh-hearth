---
name: dsh-hearth
description: Build, host, and manage local self-hosted web apps, 5-size Bento widget cards, Quick Look previews, write-only data source integrations, and Bark notifications in DSH Hearth.
---

# DSH Hearth（DSH 主屏与微应用底座）

当你协助用户创建本机自托管网页、仪表盘小工具、实时数据卡片、空格快览预览或配置通知时，直接调用以下原生工具（无需配置 MCP）：

- `hearth_app_list`：先查看已有网页，避免重复创建。
- `hearth_app_publish`：创建或更新本机静态网页（静态文件自动托管在 `$DSH_HOME/hearth/apps/<id>/`），支持单文件 `html` 或多文件 `files`；首次创建时返回一次性 `notify_key`。
- `hearth_widget_set`：为已有网页挂接或更新组件（`source="template"` 结构化模板卡，或 `source="page"` 自由 HTML 组件页，或 `as_preview=true` 空格快览交互页）；连接正式版时先传 `dry_run=true`，回复里会带回 lint 告警与写入前后的计划，清零后再正式写入。
- `hearth_task_open`：做组件或改应用前先调用，读取该应用档案、脱敏数据源、代理地址与 Hearth 的硬约束清单。
- `hearth_integration_set`：为应用登记数据源（API/CLI/Local）并只写式保存密钥。
- `hearth_notify`：代应用发通知（支持 `dedupe_key` 去重、按应用静音、免打扰时段与 Bark 推送）。
- `hearth_connect_remote`：连接已有的正式版 Hearth（`action=connect` + `url`）；回复里若带 `layout_mode: null`，先向用户确认主屏布局是「与正式版一致（`follow`）」还是「独立布局（`independent`）」，再用 `action=set_layout_mode` + `layout_mode` 记录。

## 连接正式版后：一切以正式版为准

连接后正式版 Hearth 持有唯一的一份数据，两边只需要维护这一套：应用表、主屏布局、主题、主屏名称、免打扰时段与 Bark 设备都在正式版上，任何一边的改动实时同步到另一边。此时：

- 首次连接把插件里已有的应用上传到正式版，排到正式版主屏的**末尾**，带上卡片尺寸、组件、快览预览与数据源（含密钥，仍只写不读）；与正式版同名的应用以正式版为准。
- 主屏布局有两种模式，用户选过一次后记住：`follow`（与正式版一致，未回答前的默认）——主屏就是正式版主屏，这边的排布与尺寸改动直接写回正式版；`independent`（独立布局）——这块面板自己排布，以正式版当时的布局为起点，不影响正式版。
- 「Agent 值守」（`dsh-watch`，`local_only=true`）是 DSH 专属卡片，只在这块面板上显示并排在最后，不上传到正式版。
- `hearth_app_list` 列出的是正式版的应用（`origin="formal"`）加上 `local_only` 的「Agent 值守」。
- `hearth_app_publish` 传 `url` 登记链接应用；传 `html` 的单文件网页仍由插件托管，同时上传到正式版（多文件 `files` 只托管本机）。新建的应用同样排到正式版主屏末尾，并带上 `size`。
- `hearth_widget_set` 的 `template` 卡会按正式版的托管页上传。
- `hearth_notify` 发到正式版的通知中心，用的是正式版签发的密钥：插件上传应用时自动取得；对正式版原有的应用会返回 `formal_key_missing`，需要用户在 Hearth 设置里对该应用「重新生成」一次正式版密钥（旧密钥作废）。
- 正式版不可达时，面板显示上次同步的内容并拒绝保存（返回 `remote_unreachable`），恢复后即可继续。

## 五档卡片尺寸

| 尺寸 | 网格跨度 | 自由组件页逻辑画布 |
|---|---|---|
| `icon` | `1×1` | 主屏原生渲染 |
| `s` | `2×2` | `212×212` |
| `m` | `4×2` | `436×212` |
| `l` | `4×4` | `436×436` |
| `xl` | `6×4` | `660×436` |

## 版式由你决定

Hearth 只做安全检查与平台规范（沙箱与只读代理、密钥只写、主题令牌、逻辑画布、无滚动、兜底态），不规定组件版式，也没有「标准版式」——卡片长什么样取决于你（用户使用的 Agent 与模型）。kit 的预置类（`.w` `.wh` `.hero` `.lead` `.capn` `.bar` `.stats` `.spark` `.list` `.row` `.chip` `.cnt` `.cells` `.dot` `.kpis` `.kpi` `.panel` `.split` `.skel`）是可选原语，不是骨架：可用、可改、可不用，自定义类名与样式只需只用 kit 变量，内联 SVG / canvas 也可以。用户给的参照物（已有裁片、截图、网页）提供的是信息内容，不是版式。动手写 HTML 前，先在回复里用不超过 5 行写明：这张卡最重要的 1 条信息、次要信息与取舍、采用的视觉手段及其理由；若用户给了参照物，说明哪些是信息、哪些版式不沿用。

## 组件与安全红线

1. **严格引用语义令牌**：`source="page"` 组件页会自动注入 `/w/_kit/kit.css`，请使用 `--t1`、`--t2`、`--t3`、`--card`、`--card-2`、`--line`、`--accent`、`--ok`、`--warn`、`--bad`、`--pad`，禁止硬编码亮暗主题色值，不要做毛玻璃或无限循环装饰动画。
2. **密钥只写不读**：绝不将 API 密钥写入 HTML、前端 JS 或对话回复；通过 `hearth_integration_set` 写入，组件通过只读代理 `GET /api/apps/{id}/integrations/{name}/proxy/{path}` 读取数据（代理仅放行 `GET`/`HEAD`）。代理地址必须写成**根相对路径**（以 `/` 开头，不带主机和端口，不要写 `http://127.0.0.1:...`）：主屏可能从任意地址（127.0.0.1、Tailscale 域名、局域网名）打开，沙箱组件没有源、也带不上 DSH 的登录凭据，`fetch` 与 `<img>` 指向这类根相对路径时会由已登录的 DSH 页面代为读取。`local_base_url`（回环地址）只用于在本机 shell 里 `curl`。
3. **沙箱约束**：组件页运行在 `<iframe sandbox="allow-scripts">` 中（`Origin: null`），主屏点击整卡会在系统浏览器打开对应网页；交互筛选、列表滚动请放在 `as_preview=true` 的空格快览页中。
4. **不要重复建应用**：给已有网页加组件时，直接对原 `app_id` 调用 `hearth_widget_set`。
5. **兜底态与只读**：加载中、空数据、401 待填密钥与取数失败都要有简洁占位态，不报错、不重试风暴；主屏卡片里不要放 `<button>` / `<input>` / `<form>`，也不要出现滚动条。
