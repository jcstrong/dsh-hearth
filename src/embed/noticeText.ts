// The words of each notice, as the formal Hearth writes them (web/src/widget/EmbedNotice.tsx).

export type NoticeKind = 'blocked' | 'unreachable' | 'mixed' | 'invalid' | 'no-address';

export const NOTICE_TEXT: Record<NoticeKind, { title: string; desc: string }> = {
  blocked: {
    title: '该页面不允许被嵌入',
    desc: '目标服务设置了 X-Frame-Options 或 CSP，卡片和预览都显示不了。可以打开应用，或者让 Agent 做一个原生组件。',
  },
  unreachable: { title: '暂时无法显示', desc: '连接超时，或者服务没有响应。' },
  mixed: {
    title: 'HTTP 页面被拦截',
    desc: '主屏通过 HTTPS 打开，要嵌入的页面却是 HTTP，浏览器不会加载它。给这个应用填一个 HTTPS 远程地址后，卡片会改用那个地址。',
  },
  invalid: { title: '无法显示', desc: '嵌入地址不是有效的 http(s) 地址。' },
  'no-address': { title: '无法显示', desc: '这个应用没有可以打开的地址。' },
};
