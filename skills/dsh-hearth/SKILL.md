---
name: dsh-hearth
description: Build, host, and manage local self-hosted web apps, 5-size Bento widget cards, Quick Look previews, write-only data source integrations, and Bark notifications in DSH Hearth.
---

# DSH Hearth（DSH 主屏与微应用底座）

当你协助用户创建本机自托管网页、仪表盘小工具、实时数据卡片、空格快览预览或配置通知时，直接调用以下原生工具（无需配置 MCP）：

- `hearth_app_list`：先查看已有网页，避免重复创建。
- `hearth_app_publish`：创建或更新本机静态网页（静态文件自动托管在 `$DSH_HOME/hearth/apps/<id>/`），支持单文件 `html` 或多文件 `files`；首次创建时返回一次性 `notify_key`。
- `hearth_widget_set`：为已有网页挂接或更新组件（`source="template"` 结构化模板卡，或 `source="page"` 自由 HTML 组件页，或 `as_preview=true` 空格快览交互页）。
- `hearth_task_open`：做组件或改应用前先调用，读取该应用档案、脱敏数据源与代理地址。
- `hearth_integration_set`：为应用登记数据源（API/CLI/Local）并只写式保存密钥。
- `hearth_notify`：代应用发通知（支持 `dedupe_key` 去重、按应用静音、免打扰时段与 Bark 推送）。
- `hearth_connect_remote`：连接已有的正式版 Hearth（`action=connect` + `url`）。

## 连接正式版后的同步模式

连接后应用两边对等合并：首次连接把插件里已有的应用上传到正式版（同名以正式版为准），之后两边共用正式版的应用表，增删改实时一致；主屏布局、主题、免打扰与 Bark 仍是插件自己的。此时：

- `hearth_app_list` 列出的是合并后的应用（`origin="formal"` 来自正式版，`local_only=true` 的「Agent 值守」只在插件里）。
- `hearth_app_publish` 传 `url` 登记链接应用；传 `html` 的单文件网页仍由插件托管，同时上传到正式版（多文件 `files` 只托管本机）。
- `hearth_widget_set` 的 `template` 卡会按正式版的托管页上传。
- `hearth_notify` 发到正式版的通知中心，用的是正式版签发的密钥：插件上传应用时自动取得；对正式版原有的应用会返回 `formal_key_missing`，需要用户在 Hearth 设置里对该应用「重新生成」一次正式版密钥（旧密钥作废）。

## 五档卡片尺寸规范

| 尺寸 | 网格跨度 | 自由组件页逻辑画布 | 适用场景 |
|---|---|---|---|
| `icon` | `1×1` | 主屏原生渲染 | 简洁应用入口 |
| `s` | `2×2` | `212×212` | 单一主数值焦点 + 状态/微指标 |
| `m` | `4×2` | `436×212` | 左右分栏或精简指标列表 |
| `l` | `4×4` | `436×436` | 概览数值 + 明细列表 |
| `xl` | `8×4` | `660×436` | 宽屏双栏驾驶舱 |

## 组件与安全红线

1. **严格引用语义令牌**：`source="page"` 组件页会自动注入 `/w/_kit/kit.css`，请使用 `--t1`、`--t2`、`--t3`、`--card`、`--card-2`、`--line`、`--accent`、`--ok`、`--warn`、`--bad`、`--pad`，禁止硬编码亮暗主题色值，不要做毛玻璃或无限循环装饰动画。
2. **密钥只写不读**：绝不将 API 密钥写入 HTML、前端 JS 或对话回复；通过 `hearth_integration_set` 写入，组件通过只读代理 `GET {local_base_url}/api/apps/{id}/integrations/{name}/proxy/{path}` 读取数据（代理仅放行 `GET`/`HEAD`）。
3. **沙箱约束**：组件页运行在 `<iframe sandbox="allow-scripts">` 中（`Origin: null`），主屏点击整卡会在系统浏览器打开对应网页；交互筛选、列表滚动请放在 `as_preview=true` 的空格快览页中。
4. **不要重复建应用**：给已有网页加组件时，直接对原 `app_id` 调用 `hearth_widget_set`。
