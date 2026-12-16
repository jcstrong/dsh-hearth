import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const here = path.dirname(fileURLToPath(import.meta.url));
const pkg = JSON.parse(fs.readFileSync(path.join(here, 'package.json'), 'utf8'));
const hearthWebDir = path.resolve(here, '../../hearth/web');
const req = createRequire(path.join(hearthWebDir, 'package.json'));
const { rolldown } = req('rolldown');
const postcss = req('postcss');

// Hearth's own stylesheets, verbatim, scoped strictly inside `.hearth-root` at build time.
// Nothing is re-authored: the board, the drawers, the menu, the preview and the settings
// window all read the same rules the original app does.
const cssFiles = [
  'src/design/base.css',
  'src/styles/topbar.css',
  'src/styles/tile.css',
  'src/styles/widget.css',
  'src/styles/menu.css',
  'src/styles/toast.css',
  'src/styles/preview.css',
  'src/styles/edit.css',
  'src/home/overlay.css',
  'src/home/home.css',
  'src/icon/icon.css',
  'src/edit/edit.css',
  'src/edit/add.css',
  'src/panels/panels.css',
  'src/settings/settings.css',
  'src/widget/widget-frame.css',
  'src/widget/embed-card.css',
  'src/widget/crop-frame.css',
  'src/icon/icon.css',
  'src/notify/notify.css',
];

function scopeSelector(sel) {
  const s = sel.trim();
  if (!s) return s;
  // The universal reset is narrowed to descendants so the host's own elements keep their rules.
  if (s === '*') return '.hearth-root *, .hearth-root *::before, .hearth-root *::after';
  if (s === '*::before' || s === '*::after') return `.hearth-root ${s}`;
  if (/^:root\b/.test(s)) return s.replace(/^:root\b/, '.hearth-root');
  if (/^html:has\(/.test(s)) return s.replace(/^html:has\(/, '.hearth-root:has(');
  if (/^(html|body)\b/.test(s)) return s.replace(/^(html|body)\b/, '.hearth-root');
  if (s.includes(':root')) return s.replace(/:root/g, '.hearth-root');
  return `.hearth-root ${s}`;
}

const rawCss = cssFiles
  .map((rel) => `/* === ${rel} === */\n${fs.readFileSync(path.join(hearthWebDir, rel), 'utf8')}`)
  .join('\n\n');

const scopePlugin = {
  postcssPlugin: 'dsh-hearth-scope',
  Rule(rule) {
    if (rule.parent && rule.parent.type === 'atrule' && /keyframes/i.test(rule.parent.name)) return;
    rule.selectors = rule.selectors.map(scopeSelector);
  },
};

const processed = await postcss([scopePlugin]).process(rawCss, { from: undefined });

// Only what the DSH host requires: Hearth's fixed-position layers become absolute inside the
// panel, and the two features this build leaves out (icon library, phone layouts) are covered.
const adapterCss = `
.hearth-root {
  width: 100%;
  height: 100%;
  min-width: 0;
  min-height: 0;
  position: relative;
  overflow: hidden;
  box-sizing: border-box;
  background: var(--canvas);
  color: var(--t1);
  font-family: var(--font);
  font-size: 14px;
  font-variant-numeric: tabular-nums;
  outline: none;
}
.hearth-root:focus, .hearth-root:focus-visible { outline: none; }
.hearth-root .app { width: 100%; height: 100%; min-height: 0; position: relative; }
.hearth-root .app.editing { min-height: 0; }
.hearth-root .home[data-flow=horizontal] { height: 100%; min-height: 0; }

/* Topbar expandable icon buttons:
   - .connect-formal-btn: icon-only at rest, expands when pointer or focus is in .home-head
   - .agent-create-btn:   icon-only at rest, expands ONLY when hovering or focusing the button itself */
.hearth-root .tb-expand-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 36px;
  min-width: 36px;
  padding: 0 9px;
  gap: 0;
  border-radius: 10px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--t2);
  font-size: 13px;
  font-weight: 500;
  overflow: hidden;
  transition: background .18s cubic-bezier(.2,.8,.2,1), color .18s cubic-bezier(.2,.8,.2,1), border-color .18s cubic-bezier(.2,.8,.2,1), padding .2s cubic-bezier(.2,.8,.2,1), gap .2s cubic-bezier(.2,.8,.2,1);
}
.hearth-root .tb-expand-btn svg { width: 18px; height: 18px; flex: none; }
.hearth-root .tb-expand-lbl {
  display: inline-block;
  max-width: 0;
  opacity: 0;
  overflow: hidden;
  white-space: nowrap;
  transition: max-width .22s cubic-bezier(.2,.8,.2,1), opacity .16s ease;
}
.hearth-root .home-head:hover .connect-formal-btn,
.hearth-root .home-head:focus-within .connect-formal-btn {
  padding: 0 12px;
  gap: 6px;
  background: var(--card-2);
  border-color: var(--line-2);
  color: var(--t1);
}
.hearth-root .connect-formal-btn:hover,
.hearth-root .connect-formal-btn:focus-visible {
  background: var(--accent);
  border-color: transparent;
  color: var(--on-accent);
}
.hearth-root .home-head:hover .connect-formal-btn .tb-expand-lbl,
.hearth-root .home-head:focus-within .connect-formal-btn .tb-expand-lbl {
  max-width: 140px;
  opacity: 1;
}
.hearth-root .agent-create-btn:hover,
.hearth-root .agent-create-btn:focus-visible {
  padding: 0 12px;
  gap: 6px;
  background: var(--accent);
  color: var(--on-accent);
}
.hearth-root .agent-create-btn:hover .tb-expand-lbl,
.hearth-root .agent-create-btn:focus-visible .tb-expand-lbl {
  max-width: 180px;
  opacity: 1;
}

/* ---- Hearth's viewport-fixed layers, re-anchored to the panel ---- */
.hearth-root .bell { top: 60px; right: 16px; max-height: calc(100% - 76px); }
.hearth-root .toast { left: 50%; bottom: 20px; max-width: min(560px, calc(100% - 24px)); }
.hearth-root .drawer { position: absolute; z-index: 15; }
.hearth-root .app[data-panel=side] .drawer { top: 60px; right: 12px; bottom: 12px; }
.hearth-root .drag-ghost { position: absolute; z-index: 35; }
.hearth-root .drag-ghost > .t { position: relative; inset: auto; width: 100%; height: 100%; }
.hearth-root .pv-scrim, .hearth-root .pvx-scrim, .hearth-root .st-scrim { position: absolute; inset: 0; }
.hearth-root .pv-hint { position: absolute; }
.hearth-root .st { width: min(880px, calc(100% - 48px)); height: min(640px, calc(100% - 48px)); }
.hearth-root .st-side { background: var(--menu); }
.hearth-root .menu { max-width: calc(100% - 24px); }
.hearth-root .app[data-panel=side][data-side=right] .scroll-wrap { margin-right: 384px; }
.hearth-root .search { min-width: 180px; }
.hearth-root .search svg { width: 15px; height: 15px; flex: none; }
.hearth-root .st-card { border-color: var(--line-2); }
.hearth-root .bell-row { border-top-color: var(--line-2); }
.hearth-root .menu hr { border-top-color: var(--line-2); }

/* ---- edit mode ---- */
.hearth-root .editing .board .slot.drag .t { visibility: hidden; }
.hearth-root .drag-ghost .t { visibility: visible; }
.hearth-root .app.editing .board .spacer-box { cursor: grab; }
.hearth-root .spacer-box .del { top: -7px; left: -7px; }
.hearth-root .drag-ghost .spacer-box .del { display: none; }
/* A widget card is a static preview while editing: its iframe must not swallow the drag. */
.hearth-root .app.editing .board .slot .wf { pointer-events: none; }
/* The empty room edit mode appends for dropping is not part of the dot grid. */
.hearth-root .app.editing .board { background-repeat: repeat; }

/* ---- this build has no icon library: the glyph is the app's plate ---- */
.hearth-root .st .appicon-box, .hearth-root .st .mg, .hearth-root .st .emoji { width: 38px; height: 38px; }
.hearth-root .st .mg { font-size: 18px; }
.hearth-root .st-fav .mg { width: 28px; height: 28px; font-size: 13px; }

/* ---- quiet scrollbars on Hearth's own surfaces ---- */
.hearth-root .st-side, .hearth-root .st-body, .hearth-root .dr-body, .hearth-root .bell-list {
  scrollbar-width: thin; scrollbar-color: var(--line-2) transparent;
}
`;

const finalCss = `${processed.css}\n${adapterCss}`;

const bundle = await rolldown({
  input: path.join(here, 'src/client.tsx'),
  external: ['react', 'react/jsx-runtime', 'react-dom', 'react-dom/client'],
  platform: 'browser',
  // The formal front end's components import their stylesheets next to them; those sheets are
  // the ones scoped into cssFiles above, so the imports themselves carry nothing here.
  plugins: [{
    name: 'dsh-hearth-css-imports',
    resolveId(source) {
      // (A virtual id that still ends in .css would be handed to the native CSS loader.)
      if (source.endsWith('.css')) return { id: `\0dsh-hearth-css:${source}.js`, meta: {} };
      return null;
    },
    load(id) {
      if (id.startsWith('\0dsh-hearth-css:')) return '';
      return null;
    },
  }],
  transform: {
    jsx: 'react-jsx',
    define: {
      __HEARTH_LITE_SCOPED_CSS__: JSON.stringify(finalCss),
    },
  },
});

const { output } = await bundle.generate({
  format: 'cjs',
  minify: true,
});
await bundle.close();

const innerCode = output[0].code;
const wrapped = `window.__ModuleLoader__.load({id:${JSON.stringify(pkg.name)},factory:function(require){var module={exports:{}};var exports=module.exports;\n${innerCode}\nreturn module.exports;}});\n`;
const outPath = path.join(here, 'client.js');
fs.writeFileSync(outPath, wrapped, 'utf8');

const clientBuf = Buffer.from(wrapped, 'utf8');
const cssBuf = Buffer.from(finalCss, 'utf8');
console.log(JSON.stringify({
  clientJsBytes: clientBuf.length,
  clientJsGzipBytes: gzipSync(clientBuf).length,
  scopedCssBytes: cssBuf.length,
  scopedCssGzipBytes: gzipSync(cssBuf).length,
}, null, 2));
