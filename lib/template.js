// Hearth-unified 5-size template widget renderer (s / m / l / xl)
// Uses exact semantic CSS variables supplied by /w/_kit/kit.css (zero hardcoded UI colors).

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderTemplateHtml(app, widget, size, kitHref) {
  const tpl = widget.template_data || {};
  const label = String(tpl.label ?? app.name);
  const metric = tpl.metric !== undefined && tpl.metric !== null ? String(tpl.metric) : '—';
  const unit = tpl.unit ? String(tpl.unit) : '';
  const sub = tpl.sub ? String(tpl.sub) : '';
  const badge = tpl.badge ? String(tpl.badge) : '';
  const status = ['ok', 'warn', 'bad'].includes(tpl.status) ? tpl.status : 'ok';
  const progress = typeof tpl.progress === 'number' && Number.isFinite(tpl.progress)
    ? Math.max(0, Math.min(100, tpl.progress))
    : null;
  const items = Array.isArray(tpl.items) ? tpl.items : [];
  const sz = ['s', 'm', 'l', 'xl'].includes(size) ? size : 'm';

  const maxRows = sz === 's' ? 2 : sz === 'm' ? 3 : sz === 'l' ? 7 : 8;
  const rowsHtml = items.slice(0, maxRows).map((it) => {
    const tone = ['ok', 'warn', 'bad'].includes(it.status) ? ` data-tone="${it.status}"` : '';
    return `<div class="row"><span class="rk">${esc(it.label ?? '')}</span><span class="rv"${tone}>${esc(it.value ?? '')}</span></div>`;
  }).join('');

  const dotColor = status === 'bad' ? 'var(--bad)' : status === 'warn' ? 'var(--warn-dot)' : 'var(--ok)';
  const isWide = sz === 'm' || sz === 'xl';

  return `<!doctype html>
<html data-size="${sz}"><head><meta charset="utf-8"><link rel="stylesheet" href="${esc(kitHref)}">
<style>
  body { overflow: hidden; }
  .wrap {
    width: 100%; height: 100%;
    padding: var(--pad);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
  }
  .hd { display: flex; align-items: center; gap: 7px; min-width: 0; }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: ${dotColor}; flex: none; }
  .name { font-size: 12.5px; font-weight: 600; color: var(--t2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .tag { margin-left: auto; font-size: 11px; color: var(--t3); background: var(--card-2); padding: 2px 7px; border-radius: 999px; white-space: nowrap; flex: none; }
  .body {
    flex: 1; min-height: 0;
    display: ${isWide && rowsHtml ? 'grid' : 'flex'};
    ${isWide && rowsHtml ? 'grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 14px; align-items: center;' : 'flex-direction: column; justify-content: flex-start; gap: 14px;'}
  }
  .focus { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
  .hero-line { display: flex; align-items: baseline; gap: 4px; min-width: 0; }
  .hero { font-size: ${sz === 's' ? '30px' : sz === 'xl' ? '44px' : '36px'}; font-weight: 700; letter-spacing: -0.025em; line-height: 1.08; color: var(--t1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .unit { font-size: 13px; color: var(--t2); font-weight: 500; }
  .sub { font-size: 12px; color: var(--t3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .bar { width: 100%; height: 6px; border-radius: 999px; background: var(--track); overflow: hidden; margin-top: 6px; }
  .bar > i { display: block; height: 100%; border-radius: 999px; background: ${dotColor}; }
  .rows { display: flex; flex-direction: column; gap: ${sz === 'l' || sz === 'xl' ? '8px' : '5px'}; min-width: 0; ${!isWide && rowsHtml ? 'border-top: 1px solid var(--line-2); padding-top: 10px;' : ''} }
  .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; min-width: 0; }
  .rk { color: var(--t2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .rv { color: var(--t1); font-weight: 500; white-space: nowrap; flex: none; }
  .rv[data-tone="ok"] { color: var(--ok); }
  .rv[data-tone="warn"] { color: var(--warn); }
  .rv[data-tone="bad"] { color: var(--bad); }
</style></head>
<body>
  <div class="wrap">
    <div class="hd">
      <span class="dot"></span>
      <span class="name">${esc(label)}</span>
      ${badge ? `<span class="tag">${esc(badge)}</span>` : ''}
    </div>
    <div class="body">
      <div class="focus">
        <div class="hero-line">
          <span class="hero">${esc(metric)}</span>
          ${unit ? `<span class="unit">${esc(unit)}</span>` : ''}
        </div>
        ${sub ? `<div class="sub">${esc(sub)}</div>` : ''}
        ${progress !== null ? `<div class="bar"><i style="width:${progress}%"></i></div>` : ''}
      </div>
      ${rowsHtml ? `<div class="rows">${rowsHtml}</div>` : ''}
    </div>
  </div>
</body></html>`;
}

export function injectKitCss(html, kitHref) {
  const link = `<link rel="stylesheet" href="${esc(kitHref)}">`;
  if (/<head(\s[^>]*)?>/i.test(html)) {
    return html.replace(/<head(\s[^>]*)?>/i, (m) => `${m}\n${link}`);
  }
  return `${link}\n${html}`;
}
