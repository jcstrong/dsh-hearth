// Built-in out-of-the-box DSH Hearth app: "Agent 值守" (dsh-watch)
// One-sentence purpose:
//   盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。
// Ships with:
//   1. Self-hosted local web app (/apps/dsh-watch/index.html)
//   2. 4-size Bento widget page (s / m / l / xl) using /w/_kit/kit.css OKLCH tokens
//   3. Interactive Space Quick Look preview (as_preview=true) with 1-click DSH session jump & live rule toggles
//   4. Idempotent auto-seeding that respects user deletion and supports one-click restore

import {
  BUILTIN_WATCH_APP_ID,
  TEST_NOTIFICATION_AUTO_READ_MS,
  WATCH_TAGLINE,
} from './watch.js';

// v5: every watch page calls the Host through the authenticated path (see WATCH_API in the page script).
export const BUILTIN_WATCH_VERSION = 5;

export const BUILTIN_WATCH_META = {
  id: BUILTIN_WATCH_APP_ID,
  name: 'Agent 值守',
  description: WATCH_TAGLINE,
  size: 'm',
  notify_note: '仅当 DSH 会话等待你审批或回复时推送至通知中心与 Bark；等待解除或会话结束后自动标记已读。',
};

// Server-side escape for constants interpolated straight into markup.
const escHtml = (s) => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

const SHARED_FORMAT_JS = `
function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
function apiBase() {
  var m = /^https?:\\/\\/[^/]+/.exec(location.href);
  return m ? m[0] : '';
}

// Every watch call goes through the DSH-authenticated path; the loopback endpoints never answer an
// unadmitted request. Inside DSH the page is a sandboxed iframe whose origin is "null" and which has
// no DSH cookie of its own, so it asks its DSH parent (already signed in) to call the Host for it.
// Opened in a system browser the page is same-origin with this server, and the browser attaches the
// DSH sign-in cookie for this hostname by itself, so the direct request is admitted by the Host.
var _rpcSeq = 0;
var _rpcPending = {};
var HOST_BRIDGE = (function () {
  try {
    if (window.parent && window.parent !== window) {
      window.addEventListener('message', function (ev) {
        var d = ev && ev.data;
        if (!d || d.type !== 'hearth-watch:rpc-result' || !d.reqId) return;
        var cb = _rpcPending[d.reqId];
        if (!cb) return;
        delete _rpcPending[d.reqId];
        cb(d);
      });
      return true;
    }
  } catch (e) {}
  return false;
})();
function hostCall(action, payload) {
  return new Promise(function (resolve) {
    if (!HOST_BRIDGE) return resolve({ ok: false, standalone: true });
    var id = 'w_' + (++_rpcSeq);
    var timer = setTimeout(function () {
      delete _rpcPending[id];
      resolve({ ok: false, timeout: true });
    }, 15000);
    _rpcPending[id] = function (res) {
      clearTimeout(timer);
      resolve(res);
    };
    window.parent.postMessage({ type: 'hearth-watch:action', reqId: id, action: action, payload: payload || {} }, '*');
  });
}
// Authenticated watch API: { snapshot(), updateRules(patch), testNotify() }.
// WATCH_API.denied holds the HTTP status when the DSH Host does not admit the caller (401/403/503).
var WATCH_API = (function () {
  var denied = null;
  function direct(path, options) {
    return fetch(apiBase() + path, Object.assign({ cache: 'no-store', credentials: 'same-origin' }, options || {}))
      .then(function (res) {
        if (!res.ok) {
          var err = new Error('HTTP ' + res.status);
          err.status = res.status;
          denied = res.status;
          throw err;
        }
        return res.json();
      });
  }
  return {
    get denied() { return denied; },
    snapshot: function () {
      if (HOST_BRIDGE) {
        return hostCall('snapshot', {}).then(function (r) {
          if (r.ok && r.data) return r.data;
          var err = new Error(r.message || 'bridge');
          err.status = r.status || 0;
          throw err;
        });
      }
      return direct('/api/builtin/dsh-watch/snapshot');
    },
    updateRules: function (patch) {
      if (HOST_BRIDGE) {
        return hostCall('update-rules', patch).then(function (r) {
          if (r.ok && r.data) return r.data;
          var err = new Error(r.message || 'bridge');
          err.status = r.status || 0;
          throw err;
        });
      }
      return direct('/api/builtin/dsh-watch/rules', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patch || {}),
      });
    },
    testNotify: function () {
      if (HOST_BRIDGE) {
        return hostCall('test-notify', {}).then(function (r) {
          if (r.ok && r.data) return r.data;
          var err = new Error(r.message || 'bridge');
          err.status = r.status || 0;
          throw err;
        });
      }
      return direct('/api/builtin/dsh-watch/test', { method: 'POST' });
    },
  };
})();
function deniedMessage(status) {
  if (status === 403) return 'DSH 拒绝了此页面的请求来源（跨站或沙箱页面不允许修改值守设置）。';
  return '此浏览器尚未登录 DeepSeek Harness，无法读取会话状态。请先在浏览器中打开 DSH 的启动地址完成登录，再刷新本页。';
}
function renderDenied(el, status) {
  if (!el) return;
  el.innerHTML =
    '<div class="hd"><span class="dot bad"></span><span class="ttl">Agent 值守</span></div>' +
    '<div class="sub">' + esc(deniedMessage(status)) + '</div>';
}
// UI-only requests the DSH parent performs on this page's behalf (open a session, open settings).
function callHost(action, payload) {
  return hostCall(action, payload);
}
function fmtDur(ms) {
  var sec = Math.max(0, Math.floor((ms || 0) / 1000));
  if (sec < 60) return sec + 's';
  var min = Math.floor(sec / 60);
  var s = sec % 60;
  if (min < 60) return s > 0 ? (min + 'm ' + s + 's') : (min + 'm');
  var h = Math.floor(min / 60);
  var rm = min % 60;
  return rm > 0 ? (h + 'h ' + rm + 'm') : (h + 'h');
}
function fmtRel(ts) {
  if (!ts) return '';
  var d = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (d < 45) return '刚刚';
  if (d < 3600) return Math.floor(d / 60) + '分钟前';
  if (d < 86400) return Math.floor(d / 3600) + '小时前';
  var dt = new Date(ts);
  return (dt.getMonth() + 1) + '/' + dt.getDate();
}
function fmtSched(iso) {
  if (!iso) return '—';
  var t = Date.parse(iso);
  if (!isFinite(t)) return '—';
  var diff = t - Date.now();
  var dt = new Date(t);
  var hh = String(dt.getHours()).padStart(2, '0');
  var mm = String(dt.getMinutes()).padStart(2, '0');
  if (diff <= 0) return '即将执行';
  if (diff < 3600000) return Math.max(1, Math.round(diff / 60000)) + '分钟后';
  if (diff < 86400000) return hh + ':' + mm;
  return (dt.getMonth() + 1) + '/' + dt.getDate() + ' ' + hh + ':' + mm;
}
function stateInfo(st) {
  switch (st) {
    case 'waiting_approval': return { label: '等审批', tone: 'warn' };
    case 'waiting_question': return { label: '等回复', tone: 'warn' };
    case 'blocked': return { label: '已受阻', tone: 'bad' };
    case 'error': return { label: '出错', tone: 'bad' };
    case 'running': return { label: '运行中', tone: 'ok' };
    case 'recent_done': return { label: '刚完成', tone: 'ok' };
    default: return { label: '空闲', tone: 'muted' };
  }
}
`;

export function buildWatchWidgetHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Agent 值守</title>
<style>
  body { overflow: hidden; }
  .w {
    width: 100%; height: 100%;
    padding: var(--pad);
    display: flex; flex-direction: column; justify-content: space-between; gap: 10px;
  }
  .hd { display: flex; align-items: center; gap: 7px; min-width: 0; }
  .dot { width: 7px; height: 7px; border-radius: 50%; flex: none; background: var(--t3); }
  .dot.ok { background: var(--ok); }
  .dot.warn { background: var(--warn-dot, var(--warn)); }
  .dot.bad { background: var(--bad); }
  .ttl { font-size: 12.5px; font-weight: 600; color: var(--t2); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tag {
    margin-left: auto; flex: none;
    font-size: 10.5px; font-weight: 500; color: var(--t2);
    background: var(--card-2); padding: 2px 7px; border-radius: 999px; white-space: nowrap;
  }
  .tag.warn { color: var(--warn); }
  .tag.ok { color: var(--ok); }
  .tag.bad { color: var(--bad); }

  .hero-line { display: flex; align-items: baseline; gap: 5px; min-width: 0; }
  .hero { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; line-height: 1.05; color: var(--t1); }
  .hero.warn { color: var(--warn); }
  .hero.ok { color: var(--ok); }
  .hero.bad { color: var(--bad); }
  .unit { font-size: 12.5px; font-weight: 500; color: var(--t2); white-space: nowrap; }
  .sub { font-size: 11.5px; color: var(--t3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; line-height: 1.35; }
  .sub2 { font-size: 11.5px; color: var(--t2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .pills { display: flex; align-items: center; gap: 5px; flex-wrap: nowrap; overflow: hidden; }
  .pill {
    font-size: 10.5px; color: var(--t2); background: var(--card-2);
    padding: 2px 7px; border-radius: 999px; white-space: nowrap; flex: none;
  }
  .pill.ok { color: var(--ok); }
  .pill.warn { color: var(--warn); }

  /* M: 436x212 two-column */
  .m-grid {
    flex: 1; min-height: 0;
    display: grid; grid-template-columns: 158px minmax(0, 1fr); gap: 14px; align-items: stretch;
  }
  .m-left {
    display: flex; flex-direction: column; justify-content: space-between; min-width: 0;
    padding-right: 12px; border-right: 1px solid var(--line-2);
  }
  .m-right {
    display: flex; flex-direction: column; justify-content: space-between; min-width: 0; gap: 6px;
  }
  .rows { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
  .row {
    display: flex; align-items: center; gap: 7px; min-width: 0;
    font-size: 12px; padding: 5px 8px; border-radius: 8px; background: var(--card-2);
  }
  .row .rk { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--t1); font-weight: 500; }
  .row .rv { flex: none; font-size: 11px; color: var(--t3); white-space: nowrap; font-weight: 500; }
  .row .rv.warn { color: var(--warn); }
  .row .rv.ok { color: var(--ok); }
  .row .rv.bad { color: var(--bad); }
  .hint { font-size: 10.5px; color: var(--t3); display: flex; justify-content: space-between; gap: 8px; }

  /* S: 212x212 */
  .s-focus { display: flex; flex-direction: column; gap: 5px; min-width: 0; }
  .s-focus .hero { font-size: 34px; }
  .s-foot {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    padding-top: 8px; border-top: 1px solid var(--line-2);
    font-size: 11px; color: var(--t3);
  }
  .s-foot b { color: var(--t2); font-weight: 600; }

  /* L (436x436) & XL (660x436) */
  .kpis { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
  .kpi { background: var(--card-2); border-radius: 10px; padding: 9px 10px; min-width: 0; }
  .kpi-v { font-size: 20px; font-weight: 700; line-height: 1.1; color: var(--t1); letter-spacing: -0.02em; }
  .kpi-v.warn { color: var(--warn); }
  .kpi-v.ok { color: var(--ok); }
  .kpi-k { font-size: 11px; color: var(--t3); margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  .sec { display: flex; flex-direction: column; gap: 6px; min-height: 0; }
  .sec-h { display: flex; align-items: center; justify-content: space-between; font-size: 11px; font-weight: 600; color: var(--t3); }
  .srow {
    display: flex; align-items: center; gap: 8px; min-width: 0;
    padding: 7px 9px; border-radius: 9px; background: var(--card-2);
  }
  .srow-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
  .srow-t { font-size: 12px; font-weight: 500; color: var(--t1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .srow-m { font-size: 10.5px; color: var(--t3); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .srow-r { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 3px; }
  .badge { font-size: 10.5px; font-weight: 600; color: var(--t2); white-space: nowrap; }
  .badge.warn { color: var(--warn); }
  .badge.ok { color: var(--ok); }
  .badge.bad { color: var(--bad); }
  .pbar { width: 44px; height: 4px; border-radius: 999px; background: var(--track); overflow: hidden; }
  .pbar > i { display: block; height: 100%; border-radius: 999px; background: var(--accent); }
  .pbar > i.warn { background: var(--warn-dot, var(--warn)); }
  .pbar > i.bad { background: var(--bad); }

  .xl-body { flex: 1; min-height: 0; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 14px; }
  .xl-col { display: flex; flex-direction: column; gap: 10px; min-height: 0; min-width: 0; }
  .rule-bar {
    margin-top: auto; padding-top: 8px; border-top: 1px solid var(--line-2);
    font-size: 11px; color: var(--t3); display: flex; align-items: center; justify-content: space-between; gap: 8px;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .empty-row { font-size: 11.5px; color: var(--t3); padding: 8px 9px; border-radius: 8px; background: var(--card-2); }
</style>
</head>
<body>
<div id="root" class="w"></div>
<script>
${SHARED_FORMAT_JS}
var TAGLINE = ${JSON.stringify(WATCH_TAGLINE)};
var params = new URLSearchParams(location.search);
var SIZE = params.get('size') || 'm';
document.documentElement.dataset.size = SIZE;

function topHeadline(data) {
  var sum = data.summary || {};
  var rules = data.rules || {};
  if (sum.waiting_count > 0) {
    var first = (data.pending && data.pending[0]) || null;
    return {
      tone: 'warn',
      hero: String(sum.waiting_count),
      unit: '待你处理',
      pill: first && first.kind === 'approval' ? '等审批' : '等回复',
      sub: first ? (first.session_title + ' · ' + first.summary) : '有会话正在等待确认',
    };
  }
  if (sum.running_count > 0) {
    var run = (data.sessions || []).find(function(s) { return s.state === 'running'; });
    return {
      tone: 'ok',
      hero: String(sum.running_count),
      unit: '运行中',
      pill: '值守中',
      sub: run ? (run.title + ' · ' + fmtDur(run.running_ms)) : 'Agent 正在执行任务',
    };
  }
  if (!rules.enabled) {
    return {
      tone: 'muted',
      hero: '暂停',
      unit: '',
      pill: '已暂停',
      sub: '按空格快览可随时恢复提醒',
    };
  }
  if (sum.active_schedule_count > 0 && sum.next_schedule) {
    return {
      tone: 'ok',
      hero: String(sum.active_schedule_count),
      unit: '个定时',
      pill: '值守中',
      sub: '下次 ' + fmtSched(sum.next_schedule.scheduled_at) + ' · ' + sum.next_schedule.title,
    };
  }
  return {
    tone: 'ok',
    hero: String(sum.total_session_count || 0),
    unit: '个会话',
    pill: '值守中',
    sub: '只在等你审批或回复时提醒，处理后自动已读',
  };
}

function buildPriorityRows(data, limit) {
  var out = [];
  var pending = data.pending || [];
  for (var i = 0; i < pending.length && out.length < limit; i++) {
    var p = pending[i];
    out.push({
      tone: 'warn',
      title: p.session_title || 'DSH 会话',
      right: (p.kind === 'approval' ? '等审批 ' : '等回复 ') + fmtDur(p.wait_ms),
    });
  }
  var sessions = data.sessions || [];
  for (var j = 0; j < sessions.length && out.length < limit; j++) {
    var s = sessions[j];
    if (s.state === 'waiting_approval' || s.state === 'waiting_question') continue;
    var si = stateInfo(s.state);
    var r = si.label;
    if (s.state === 'running') r = '跑 ' + fmtDur(s.running_ms);
    else if (s.state === 'recent_done') r = '刚完 ' + fmtDur(s.last_done_ms);
    else if (s.updated_at) r = fmtRel(s.updated_at);
    out.push({ tone: si.tone, title: s.title, right: r });
  }
  var scheds = (data.schedules || []).filter(function(x) { return x.status === 'active'; });
  for (var k = 0; k < scheds.length && out.length < limit; k++) {
    out.push({ tone: 'ok', title: '定时 · ' + scheds[k].title, right: fmtSched(scheds[k].scheduled_at) });
  }
  return out;
}

function renderS(data) {
  var h = topHeadline(data);
  var sum = data.summary || {};
  var ch = data.channels || {};
  var leftFoot = sum.active_schedule_count > 0
    ? ('定时 <b>' + sum.active_schedule_count + '</b>')
    : ('会话 <b>' + (sum.total_session_count || 0) + '</b>');
  var rightFoot = ch.bark_count > 0 ? 'Bark 已连' : '空格快览';
  return (
    '<div class="hd">' +
      '<span class="dot ' + h.tone + '"></span>' +
      '<span class="ttl">Agent 值守</span>' +
      '<span class="tag ' + h.tone + '">' + esc(h.pill) + '</span>' +
    '</div>' +
    '<div class="s-focus">' +
      '<div class="hero-line">' +
        '<span class="hero ' + (h.tone === 'warn' || h.tone === 'bad' ? h.tone : '') + '">' + esc(h.hero) + '</span>' +
        (h.unit ? '<span class="unit">' + esc(h.unit) + '</span>' : '') +
      '</div>' +
      '<div class="sub">' + esc(h.sub) + '</div>' +
    '</div>' +
    '<div class="s-foot"><span>' + leftFoot + '</span><span>' + esc(rightFoot) + '</span></div>'
  );
}

function renderM(data) {
  var h = topHeadline(data);
  var ch = data.channels || {};
  var rules = data.rules || {};
  var rows = buildPriorityRows(data, 3);
  var rowsHtml = rows.length
    ? rows.map(function(r) {
        return '<div class="row"><span class="dot ' + r.tone + '"></span><span class="rk">' + esc(r.title) + '</span><span class="rv ' + r.tone + '">' + esc(r.right) + '</span></div>';
      }).join('')
    : '<div class="empty-row">暂无活跃会话，发起任务后自动追踪</div>';
  return (
    '<div class="m-grid">' +
      '<div class="m-left">' +
        '<div class="hd">' +
          '<span class="dot ' + h.tone + '"></span>' +
          '<span class="ttl">Agent 值守</span>' +
        '</div>' +
        '<div class="s-focus">' +
          '<div class="hero-line">' +
            '<span class="hero ' + (h.tone === 'warn' || h.tone === 'bad' ? h.tone : '') + '">' + esc(h.hero) + '</span>' +
            (h.unit ? '<span class="unit">' + esc(h.unit) + '</span>' : '') +
          '</div>' +
          '<div class="sub">' + esc(h.sub) + '</div>' +
        '</div>' +
        '<div class="pills">' +
          '<span class="pill ' + (rules.enabled ? 'ok' : '') + '">' + (rules.enabled ? '值守中' : '已暂停') + '</span>' +
          '<span class="pill">' + (ch.bark_count > 0 ? ('Bark ' + ch.bark_count) : '站内通知') + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="m-right">' +
        '<div class="rows">' + rowsHtml + '</div>' +
        '<div class="hint"><span>只在等你审批 / 回复时提醒</span><span>Space 快览</span></div>' +
      '</div>' +
    '</div>'
  );
}

function sessionRowHtml(s) {
  var si = stateInfo(s.state);
  var metaParts = [];
  if (s.workspace) metaParts.push(s.workspace);
  if (s.pending) metaParts.push(s.pending.tool_name + '：' + s.pending.summary);
  else if (s.goal) metaParts.push('Goal ' + s.goal.rounds_started + '/' + s.goal.max_rounds);
  else if (s.running_jobs > 0) metaParts.push(s.running_jobs + ' 后台任务');
  else if (s.state === 'running') metaParts.push('已运行 ' + fmtDur(s.running_ms));
  else if (s.updated_at) metaParts.push(fmtRel(s.updated_at));
  var pct = typeof s.context_pct === 'number' ? s.context_pct : null;
  var pTone = pct != null && pct >= 85 ? 'bad' : pct != null && pct >= 65 ? 'warn' : '';
  return (
    '<div class="srow">' +
      '<span class="dot ' + si.tone + '"></span>' +
      '<div class="srow-main">' +
        '<div class="srow-t">' + esc(s.title) + '</div>' +
        '<div class="srow-m">' + esc(metaParts.join(' · ') || '空闲') + '</div>' +
      '</div>' +
      '<div class="srow-r">' +
        '<span class="badge ' + si.tone + '">' + esc(s.state === 'running' ? fmtDur(s.running_ms) : si.label) + '</span>' +
        (pct != null ? '<div class="pbar" title="上下文占用 ' + pct + '%"><i class="' + pTone + '" style="width:' + pct + '%"></i></div>' : '') +
      '</div>' +
    '</div>'
  );
}

function renderL(data) {
  var h = topHeadline(data);
  var sum = data.summary || {};
  var ch = data.channels || {};
  var sessions = (data.sessions || []).slice(0, 3);
  var scheds = (data.schedules || []).filter(function(x) { return x.status === 'active'; }).slice(0, 2);
  var events = (data.timeline || []).slice(0, 2);

  var bottomTitle = scheds.length > 0 ? '即将执行的定时任务' : '最近值守动态';
  var bottomRows = scheds.length > 0
    ? scheds.map(function(t) {
        return '<div class="row"><span class="dot ok"></span><span class="rk">' + esc(t.title) + '</span><span class="rv">' + esc(fmtSched(t.scheduled_at)) + '</span></div>';
      }).join('')
    : events.length > 0
      ? events.map(function(ev) {
          return '<div class="row"><span class="dot ' + (ev.tone || 'ok') + '"></span><span class="rk">' + esc(ev.title) + '</span><span class="rv">' + esc(fmtRel(ev.time)) + '</span></div>';
        }).join('')
      : '<div class="empty-row">按空格快览可测试提醒或调整规则</div>';

  return (
    '<div class="hd">' +
      '<span class="dot ' + h.tone + '"></span>' +
      '<span class="ttl">Agent 值守</span>' +
      '<span class="tag ' + (ch.bark_count > 0 ? 'ok' : '') + '">' + (ch.bark_count > 0 ? ('Bark 已连 · ' + ch.bark_count) : '站内通知') + '</span>' +
    '</div>' +
    '<div class="sub">' + TAGLINE + '</div>' +
    '<div class="kpis">' +
      '<div class="kpi"><div class="kpi-v ' + (sum.waiting_count > 0 ? 'warn' : '') + '">' + (sum.waiting_count || 0) + '</div><div class="kpi-k">待你处理</div></div>' +
      '<div class="kpi"><div class="kpi-v ' + (sum.running_count > 0 ? 'ok' : '') + '">' + (sum.running_count || 0) + '</div><div class="kpi-k">运行中</div></div>' +
      '<div class="kpi"><div class="kpi-v">' + (sum.active_schedule_count || 0) + '</div><div class="kpi-k">定时任务</div></div>' +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-h"><span>实时会话</span><span>Space 快览跳转</span></div>' +
      (sessions.length ? sessions.map(sessionRowHtml).join('') : '<div class="empty-row">暂无会话记录</div>') +
    '</div>' +
    '<div class="sec">' +
      '<div class="sec-h"><span>' + bottomTitle + '</span></div>' +
      bottomRows +
    '</div>'
  );
}

function renderXL(data) {
  var h = topHeadline(data);
  var sum = data.summary || {};
  var ch = data.channels || {};
  var rules = data.rules || {};
  var sessions = (data.sessions || []).slice(0, 5);
  var scheds = (data.schedules || []).filter(function(x) { return x.status === 'active'; }).slice(0, 3);
  var events = (data.timeline || []).slice(0, 4);

  var activeRules = [];
  if (rules.notify_approval) activeRules.push('审批');
  if (rules.notify_question) activeRules.push('提问');
  if (rules.auto_read) activeRules.push('处理后自动已读');
  if (rules.notify_error) activeRules.push('出错');
  if (rules.notify_goal) activeRules.push('Goal');

  return (
    '<div class="hd">' +
      '<span class="dot ' + h.tone + '"></span>' +
      '<span class="ttl">Agent 值守</span>' +
      '<span class="sub" style="margin-left:6px">' + TAGLINE + '</span>' +
      '<span class="tag ' + (h.tone) + '">' + esc(h.pill) + '</span>' +
    '</div>' +
    '<div class="xl-body">' +
      '<div class="xl-col">' +
        '<div class="kpis">' +
          '<div class="kpi"><div class="kpi-v ' + (sum.waiting_count > 0 ? 'warn' : '') + '">' + (sum.waiting_count || 0) + '</div><div class="kpi-k">待你处理</div></div>' +
          '<div class="kpi"><div class="kpi-v ' + (sum.running_count > 0 ? 'ok' : '') + '">' + (sum.running_count || 0) + '</div><div class="kpi-k">运行中</div></div>' +
          '<div class="kpi"><div class="kpi-v">' + ((sum.active_goal_count || 0) + (sum.running_job_count || 0)) + '</div><div class="kpi-k">Goal / 后台</div></div>' +
        '</div>' +
        '<div class="sec">' +
          '<div class="sec-h"><span>实时会话（' + (sum.total_session_count || 0) + '）</span><span>上下文占用</span></div>' +
          (sessions.length ? sessions.map(sessionRowHtml).join('') : '<div class="empty-row">暂无会话</div>') +
        '</div>' +
      '</div>' +
      '<div class="xl-col">' +
        '<div class="sec">' +
          '<div class="sec-h"><span>定时任务</span><span>' + (sum.active_schedule_count || 0) + ' 启用</span></div>' +
          (scheds.length
            ? scheds.map(function(t) {
                return '<div class="row"><span class="dot ok"></span><span class="rk">' + esc(t.title) + '</span><span class="rv">' + esc(fmtSched(t.scheduled_at)) + '</span></div>';
              }).join('')
            : '<div class="empty-row">暂未创建 DSH 定时任务</div>') +
        '</div>' +
        '<div class="sec">' +
          '<div class="sec-h"><span>最近值守动态</span><span>Space 快览操作</span></div>' +
          (events.length
            ? events.map(function(ev) {
                return '<div class="row"><span class="dot ' + (ev.tone || 'ok') + '"></span><span class="rk">' + esc(ev.title) + '</span><span class="rv">' + esc(fmtRel(ev.time)) + '</span></div>';
              }).join('')
            : '<div class="empty-row">尚无等待记录，按空格快览可试发一条提醒</div>') +
        '</div>' +
        '<div class="rule-bar">' +
          '<span>' + (rules.enabled ? ('规则：' + (activeRules.join(' · ') || '未勾选')) : '通知已暂停') + '</span>' +
          '<span>' + (ch.bark_count > 0 ? ('Bark ' + ch.bark_count + '台') : '仅站内') + '</span>' +
        '</div>' +
      '</div>' +
    '</div>'
  );
}

function render(data) {
  var root = document.getElementById('root');
  if (SIZE === 's') root.innerHTML = renderS(data);
  else if (SIZE === 'l') root.innerHTML = renderL(data);
  else if (SIZE === 'xl') root.innerHTML = renderXL(data);
  else root.innerHTML = renderM(data);
}

async function poll() {
  try {
    render(await WATCH_API.snapshot());
  } catch (e) {
    var status = WATCH_API.denied;
    if (status === 401 || status === 403 || status === 503) {
      renderDenied(document.getElementById('root'), status);
      return;
    }
    document.getElementById('root').innerHTML =
      '<div class="hd"><span class="dot bad"></span><span class="ttl">Agent 值守</span></div>' +
      '<div class="sub">正在连接 DSH 运行态…</div>';
  }
}

poll();
setInterval(function() {
  if (document.visibilityState === 'visible') poll();
}, 4000);
</script>
</body>
</html>`;
}

export function buildWatchPreviewHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Agent 值守 · 快览</title>
<style>
  body { overflow: hidden; background: var(--card); }
  .pv-wrap {
    width: 100%; height: 100%;
    display: flex; flex-direction: column;
    padding: 16px 18px 14px; gap: 12px;
  }
  .top { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; }
  .top-l { min-width: 0; }
  .top-t { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 700; color: var(--t1); }
  .top-sub { font-size: 12px; color: var(--t2); margin-top: 3px; line-height: 1.45; }
  .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--t3); }
  .dot.ok { background: var(--ok); }
  .dot.warn { background: var(--warn-dot, var(--warn)); }
  .dot.bad { background: var(--bad); }

  .top-r { display: flex; align-items: center; gap: 6px; flex: none; }
  .btn {
    height: 29px; padding: 0 11px; border-radius: 8px;
    border: 1px solid var(--line-2); background: var(--card-2); color: var(--t1);
    font: inherit; font-size: 12px; font-weight: 500; cursor: pointer;
    display: inline-flex; align-items: center; gap: 5px;
  }
  .btn:hover { border-color: var(--accent); }
  .btn.pri { background: var(--accent); color: var(--on-accent); border-color: transparent; }
  .btn:disabled { opacity: .55; cursor: default; }

  .alert-box {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 12px; border-radius: 10px;
    background: var(--card-2); border: 1px solid var(--warn-dot, var(--warn));
  }
  .alert-info { min-width: 0; }
  .alert-t { font-size: 12.5px; font-weight: 600; color: var(--warn); }
  .alert-b { font-size: 12px; color: var(--t2); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .tabs {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    border-bottom: 1px solid var(--line-2); padding-bottom: 8px;
  }
  .tab-group { display: flex; gap: 4px; }
  .tab {
    height: 28px; padding: 0 11px; border-radius: 8px; border: 0;
    background: transparent; color: var(--t2); font: inherit; font-size: 12.5px; font-weight: 500;
    cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
  }
  .tab.on { background: var(--card-2); color: var(--t1); font-weight: 600; }
  .cnt {
    font-size: 11px; padding: 1px 6px; border-radius: 999px;
    background: var(--track); color: var(--t2);
  }
  .tab.on .cnt { background: var(--accent-soft); color: var(--accent); }
  .status-line { font-size: 11.5px; color: var(--t3); white-space: nowrap; }

  .body { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 7px; padding-right: 2px; }
  .body::-webkit-scrollbar { width: 6px; }
  .body::-webkit-scrollbar-thumb { background: var(--line-2); border-radius: 999px; }

  .item {
    display: flex; align-items: center; gap: 10px;
    padding: 10px 12px; border-radius: 10px; background: var(--card-2);
    border: 1px solid transparent; text-align: left; width: 100%; font: inherit; color: inherit;
  }
  .item.clickable { cursor: pointer; }
  .item.clickable:hover { border-color: var(--line-2); }
  .item-main { flex: 1; min-width: 0; }
  .item-t { font-size: 13px; font-weight: 600; color: var(--t1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .item-m { font-size: 11.5px; color: var(--t3); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .item-r { flex: none; display: flex; align-items: center; gap: 10px; }
  .pill { font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 999px; background: var(--card); color: var(--t2); }
  .pill.ok { color: var(--ok); }
  .pill.warn { color: var(--warn); }
  .pill.bad { color: var(--bad); }
  .jump { font-size: 11.5px; color: var(--accent); font-weight: 500; }

  .ctx-wrap { display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--t3); }
  .pbar { width: 46px; height: 5px; border-radius: 999px; background: var(--track); overflow: hidden; }
  .pbar > i { display: block; height: 100%; background: var(--accent); border-radius: 999px; }
  .pbar > i.warn { background: var(--warn-dot, var(--warn)); }
  .pbar > i.bad { background: var(--bad); }

  .rule-row {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 10px 12px; border-radius: 10px; background: var(--card-2);
  }
  .rule-t { font-size: 13px; font-weight: 600; color: var(--t1); }
  .rule-d { font-size: 11.5px; color: var(--t3); margin-top: 2px; }
  .sw {
    width: 38px; height: 22px; border-radius: 999px; border: 0; padding: 2px;
    background: var(--track); cursor: pointer; position: relative; flex: none;
    transition: background .15s ease;
  }
  .sw[aria-checked="true"] { background: var(--accent); }
  .sw::after {
    content: ""; display: block; width: 18px; height: 18px; border-radius: 50%;
    background: var(--card); transition: transform .15s ease;
  }
  .sw[aria-checked="true"]::after { transform: translateX(16px); }

  .segs { display: inline-flex; gap: 4px; background: var(--card); padding: 3px; border-radius: 8px; }
  .seg {
    border: 0; background: transparent; color: var(--t2); font: inherit; font-size: 11.5px;
    padding: 3px 8px; border-radius: 6px; cursor: pointer; font-weight: 500;
  }
  .seg.on { background: var(--accent); color: var(--on-accent); }

  .feedback {
    font-size: 12px; color: var(--t2); padding: 8px 11px; border-radius: 8px;
    background: var(--card-2); border-left: 3px solid var(--ok);
  }
  .empty { text-align: center; padding: 34px 16px; color: var(--t3); font-size: 12.5px; line-height: 1.6; }
</style>
</head>
<body>
<div class="pv-wrap">
  <div class="top">
    <div class="top-l">
      <div class="top-t"><span id="hDot" class="dot ok"></span><span>Agent 值守</span></div>
      <div class="top-sub">${escHtml(WATCH_TAGLINE)}</div>
    </div>
    <div class="top-r">
      <button type="button" class="btn" id="btnNotifyCfg">Bark / 免打扰</button>
      <button type="button" class="btn pri" id="btnTest">发测试提醒</button>
    </div>
  </div>
  <div id="alertHost"></div>
  <div id="fbHost"></div>
  <div class="tabs">
    <div class="tab-group" role="tablist">
      <button type="button" class="tab on" data-tab="sessions">会话雷达 <span class="cnt" id="cntSessions">0</span></button>
      <button type="button" class="tab" data-tab="schedules">定时任务 <span class="cnt" id="cntSchedules">0</span></button>
      <button type="button" class="tab" data-tab="rules">提醒规则</button>
      <button type="button" class="tab" data-tab="timeline">最近动态 <span class="cnt" id="cntTimeline">0</span></button>
    </div>
    <span class="status-line" id="channelLine">加载中…</span>
  </div>
  <div class="body" id="body"></div>
</div>
<script>
${SHARED_FORMAT_JS}
var TAGLINE = ${JSON.stringify(WATCH_TAGLINE)};
var TEST_AUTO_READ_MS = ${TEST_NOTIFICATION_AUTO_READ_MS};
var state = { tab: 'sessions', data: null, feedback: '' };

async function saveRules(patch) {
  try {
    var updated = await WATCH_API.updateRules(patch);
    if (updated && state.data) state.data.rules = updated;
    showFeedback('提醒规则已保存');
  } catch (e) {
    showFeedback(deniedMessage(WATCH_API.denied || e.status));
  }
  await refresh();
}

async function sendTest() {
  var btn = document.getElementById('btnTest');
  btn.disabled = true;
  try {
    var out = await WATCH_API.testNotify();
    if (out && out.throttled) {
      showFeedback(out.message || '请稍后再试');
    } else if (out) {
      var barkOk = Array.isArray(out.bark) ? out.bark.filter(function(b) { return b.ok; }).length : 0;
      var msg = out.suppressed_dnd
        ? '已入站内通知中心（当前处于免打扰时段，Bark 静默）'
        : out.suppressed_muted
          ? '已入站内通知中心（当前应用已静音）'
          : barkOk > 0
            ? '已送达通知中心并推送至 ' + barkOk + ' 台 Bark 设备！'
            : '已送达通知中心，侧栏红点已更新（点击右上角「Bark / 免打扰」可绑定手机推送）';
      if (out.auto_read_in_ms) msg += '，约 ' + Math.round(out.auto_read_in_ms / 1000) + ' 秒后自动标记已读';
      showFeedback(msg);
      await refresh();
    }
  } catch (e) {
    var msg = e && e.message ? e.message : String(e);
    if (/Failed to fetch|NetworkError/i.test(msg)) {
      msg = '无法连接 DSH Hearth 本地服务（若刚重载插件，请关闭预览后重新打开或刷新页面）';
    }
    if (WATCH_API.denied) msg = deniedMessage(WATCH_API.denied);
    showFeedback('发送失败：' + msg);
  } finally {
    btn.disabled = false;
  }
}

function showFeedback(text) {
  state.feedback = text;
  renderFeedback();
  setTimeout(function() {
    if (state.feedback === text) {
      state.feedback = '';
      renderFeedback();
    }
  }, 5000);
}

function renderFeedback() {
  var host = document.getElementById('fbHost');
  host.innerHTML = state.feedback ? '<div class="feedback">' + esc(state.feedback) + '</div>' : '';
}

function openSession(sessionId) {
  if (!sessionId) return;
  callHost('open-session', { sessionId: sessionId });
}

function renderAll() {
  var d = state.data;
  if (!d) return;
  var sum = d.summary || {};
  var ch = d.channels || {};
  var rules = d.rules || {};

  var dot = document.getElementById('hDot');
  dot.className = 'dot ' + (sum.waiting_count > 0 ? 'warn' : sum.running_count > 0 ? 'ok' : rules.enabled ? 'ok' : '');

  document.getElementById('cntSessions').textContent = String((d.sessions || []).length);
  document.getElementById('cntSchedules').textContent = String((d.schedules || []).length);
  document.getElementById('cntTimeline').textContent = String((d.timeline || []).length);
  document.getElementById('channelLine').textContent =
    (rules.enabled ? '值守中' : '已暂停') + ' · ' +
    (ch.bark_count > 0 ? ('Bark ' + ch.bark_count + '台') : '仅站内') +
    (ch.dnd_enabled ? ' · 免打扰开' : '');

  var alertHost = document.getElementById('alertHost');
  if (d.pending && d.pending.length > 0) {
    var p = d.pending[0];
    alertHost.innerHTML =
      '<div class="alert-box">' +
        '<div class="alert-info">' +
          '<div class="alert-t">' + (p.kind === 'approval' ? '等待你审批授权' : 'Agent 正在等你回复') + ' · 已等 ' + fmtDur(p.wait_ms) + '</div>' +
          '<div class="alert-b">' + esc(p.session_title + ' — ' + p.summary) + '</div>' +
        '</div>' +
        '<button type="button" class="btn pri" data-jump="' + esc(p.session_id) + '">立即处理 →</button>' +
      '</div>';
    var jb = alertHost.querySelector('[data-jump]');
    if (jb) jb.addEventListener('click', function() { openSession(jb.getAttribute('data-jump')); });
  } else {
    alertHost.innerHTML = '';
  }

  var body = document.getElementById('body');
  if (state.tab === 'sessions') {
    var list = d.sessions || [];
    if (!list.length) {
      body.innerHTML = '<div class="empty">当前没有活跃或最近的 DSH 会话。<br/>发起任意对话任务后，这里会实时追踪状态并在需要你时发出提醒。</div>';
      return;
    }
    body.innerHTML = list.map(function(s) {
      var si = stateInfo(s.state);
      var meta = [];
      if (s.workspace) meta.push(s.workspace);
      if (s.pending) meta.push(s.pending.tool_name + '：' + s.pending.summary);
      else if (s.goal) meta.push('Goal ' + s.goal.rounds_started + '/' + s.goal.max_rounds + ' · ' + s.goal.objective);
      else if (s.error_msg) meta.push(s.error_msg);
      else if (s.running_jobs > 0) meta.push(s.running_jobs + ' 个后台任务运行中');
      else if (s.state === 'running') meta.push('已持续 ' + fmtDur(s.running_ms));
      else if (s.updated_at) meta.push('更新于 ' + fmtRel(s.updated_at));
      var pct = typeof s.context_pct === 'number' ? s.context_pct : null;
      var pTone = pct != null && pct >= 85 ? 'bad' : pct != null && pct >= 65 ? 'warn' : '';
      return (
        '<button type="button" class="item clickable" data-sid="' + esc(s.id) + '">' +
          '<span class="dot ' + si.tone + '"></span>' +
          '<div class="item-main">' +
            '<div class="item-t">' + esc(s.title) + '</div>' +
            '<div class="item-m">' + esc(meta.join(' · ') || '空闲') + '</div>' +
          '</div>' +
          '<div class="item-r">' +
            (pct != null ? '<div class="ctx-wrap"><span>' + pct + '%</span><div class="pbar"><i class="' + pTone + '" style="width:' + pct + '%"></i></div></div>' : '') +
            '<span class="pill ' + si.tone + '">' + esc(s.state === 'running' ? ('运行 ' + fmtDur(s.running_ms)) : si.label) + '</span>' +
            '<span class="jump">跳转 →</span>' +
          '</div>' +
        '</button>'
      );
    }).join('');
    body.querySelectorAll('[data-sid]').forEach(function(el) {
      el.addEventListener('click', function() { openSession(el.getAttribute('data-sid')); });
    });
  } else if (state.tab === 'schedules') {
    var scheds = d.schedules || [];
    if (!scheds.length) {
      body.innerHTML = '<div class="empty">还没有 DSH 定时任务。<br/>你可以随时让 DSH Agent 创建定时提醒或周期巡检，它们会自动汇总在这里。</div>';
      return;
    }
    body.innerHTML = scheds.map(function(t) {
      var tone = t.status === 'active' ? 'ok' : t.status === 'paused' ? 'warn' : 'muted';
      var stLabel = t.execution_active ? '执行中' : t.status === 'active' ? '启用' : t.status === 'paused' ? '已暂停' : '已结束';
      var sub = '下次：' + fmtSched(t.scheduled_at) + (t.last_delivered_at ? (' · 上次：' + fmtRel(Date.parse(t.last_delivered_at))) : '');
      return (
        '<div class="item">' +
          '<span class="dot ' + tone + '"></span>' +
          '<div class="item-main">' +
            '<div class="item-t">' + esc(t.title) + '</div>' +
            '<div class="item-m">' + esc(sub) + '</div>' +
          '</div>' +
          '<div class="item-r">' +
            '<span class="pill ' + tone + '">' + esc(stLabel) + '</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');
  } else if (state.tab === 'rules') {
    var delaySec = (d.wait_notify_delay_ms || 1500) / 1000;
    body.innerHTML =
      ruleSwitchHtml('enabled', '启用值守提醒', '关闭后暂停所有自动通知；卡片与快览仍可查看', rules.enabled) +
      ruleSwitchHtml('notify_approval', '等待审批时提醒', '工具请求授权并等待超过 ' + delaySec + ' 秒才推送，瞬间自动放行的不打扰', rules.notify_approval) +
      ruleSwitchHtml('notify_question', '等待回复时提醒', 'Agent 向你提问并等待超过 ' + delaySec + ' 秒才推送', rules.notify_question) +
      ruleSwitchHtml('auto_read', '处理后自动标记已读', '审批通过、问题回复或会话结束后，相关通知自动已读，不留红点', rules.auto_read) +
      ruleSwitchHtml('notify_error', '会话出错时提醒（可选）', '默认关闭；开启后运行出错会推送错误摘要，需手动已读', rules.notify_error) +
      ruleSwitchHtml('notify_goal', 'Goal 完成或受阻时提醒（可选）', '默认关闭；开启后持久目标完成或受阻时推送，需手动已读', rules.notify_goal);

    body.querySelectorAll('[data-rule]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var key = btn.getAttribute('data-rule');
        var patch = {};
        patch[key] = !rules[key];
        saveRules(patch);
      });
    });
  } else {
    var tl = d.timeline || [];
    if (!tl.length) {
      body.innerHTML = '<div class="empty">本次启动后还没有等待记录。<br/>点击右上角「发测试提醒」可体验通知中心、侧栏红点与 Bark 推送（约 ' + Math.round(TEST_AUTO_READ_MS / 1000) + ' 秒后自动已读）。</div>';
      return;
    }
    body.innerHTML = tl.map(function(ev) {
      var canJump = Boolean(ev.sessionId);
      return (
        '<div class="item' + (canJump ? ' clickable' : '') + '"' + (canJump ? (' data-sid="' + esc(ev.sessionId) + '"') : '') + '>' +
          '<span class="dot ' + (ev.tone || 'ok') + '"></span>' +
          '<div class="item-main">' +
            '<div class="item-t">' + esc(ev.title) + '</div>' +
            '<div class="item-m">' + esc(ev.detail || '') + '</div>' +
          '</div>' +
          '<div class="item-r">' + (ev.resolved ? '<span class="pill ok">已处理</span>' : '') + '<span class="status-line">' + esc(fmtRel(ev.time)) + '</span></div>' +
        '</div>'
      );
    }).join('');
    body.querySelectorAll('[data-sid]').forEach(function(el) {
      el.addEventListener('click', function() { openSession(el.getAttribute('data-sid')); });
    });
  }
}

function ruleSwitchHtml(key, title, desc, checked) {
  return (
    '<div class="rule-row">' +
      '<div><div class="rule-t">' + esc(title) + '</div><div class="rule-d">' + esc(desc) + '</div></div>' +
      '<button type="button" class="sw" role="switch" aria-checked="' + (checked ? 'true' : 'false') + '" data-rule="' + key + '"></button>' +
    '</div>'
  );
}

document.querySelectorAll('.tab').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(function(b) { b.classList.remove('on'); });
    btn.classList.add('on');
    state.tab = btn.getAttribute('data-tab');
    renderAll();
  });
});

document.getElementById('btnTest').addEventListener('click', sendTest);
document.getElementById('btnNotifyCfg').addEventListener('click', function() {
  callHost('open-notify-settings', {});
});

async function refresh() {
  try {
    state.data = await WATCH_API.snapshot();
    renderAll();
  } catch (e) {
    if (WATCH_API.denied) {
      document.getElementById('body').innerHTML =
        '<div class="empty">' + esc(deniedMessage(WATCH_API.denied)) + '</div>';
    }
  }
}

refresh();
setInterval(function() {
  if (document.visibilityState === 'visible') refresh();
}, 3000);
</script>
</body>
</html>`;
}

export function buildWatchWebAppHtml() {
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Agent 值守 · Hearth for DSH</title>
<link id="kitCss" rel="stylesheet" href="/w/_kit/kit.css?mode=light" />
<style>
  html, body { height: auto; min-height: 100%; background: var(--canvas); color: var(--t1); }
  .page { max-width: 980px; margin: 0 auto; padding: 28px 20px 56px; display: flex; flex-direction: column; gap: 18px; }

  .hero-bar { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
  .brand { display: flex; align-items: flex-start; gap: 13px; min-width: 0; }
  .badge-ic {
    width: 42px; height: 42px; border-radius: 12px; background: var(--accent-soft); color: var(--accent);
    display: grid; place-items: center; flex: none;
  }
  h1 { margin: 0; font-size: 22px; font-weight: 750; letter-spacing: -0.02em; display: flex; align-items: center; gap: 8px; }
  .live-chip {
    font-size: 11px; font-weight: 600; padding: 2px 8px; border-radius: 999px;
    background: var(--card); border: 1px solid var(--line-2); color: var(--ok);
  }
  .lead { margin: 4px 0 0; font-size: 13.5px; color: var(--t2); line-height: 1.5; }
  .actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }

  .btn {
    height: 34px; padding: 0 13px; border-radius: 10px;
    border: 1px solid var(--line-2); background: var(--card); color: var(--t1);
    font: inherit; font-size: 13px; font-weight: 500; cursor: pointer; text-decoration: none;
    display: inline-flex; align-items: center; gap: 6px;
  }
  .btn:hover { border-color: var(--accent); }
  .btn.pri { background: var(--accent); color: var(--on-accent); border-color: transparent; }
  .btn:disabled { opacity: .55; cursor: default; }

  .alert {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 13px 16px; border-radius: var(--r, 12px);
    background: var(--card); border: 1.5px solid var(--warn-dot, var(--warn));
  }
  .alert-t { font-size: 13.5px; font-weight: 700; color: var(--warn); }
  .alert-b { font-size: 13px; color: var(--t2); margin-top: 3px; }

  .toast {
    padding: 10px 14px; border-radius: 10px; background: var(--card);
    border: 1px solid var(--line-2); border-left: 3px solid var(--ok);
    font-size: 13px; color: var(--t1);
  }

  .stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
  @media (max-width: 720px) { .stats { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
  .stat {
    background: var(--card); border: 1px solid var(--line); border-radius: var(--r, 12px);
    padding: 15px 16px; box-shadow: var(--shadow);
  }
  .stat-k { font-size: 12px; color: var(--t3); }
  .stat-v { font-size: 28px; font-weight: 750; letter-spacing: -0.025em; margin-top: 4px; line-height: 1.1; }
  .stat-v.warn { color: var(--warn); }
  .stat-v.ok { color: var(--ok); }
  .stat-s { font-size: 11.5px; color: var(--t2); margin-top: 5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

  .grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; align-items: start; }
  @media (max-width: 820px) { .grid { grid-template-columns: 1fr; } }
  .col { display: flex; flex-direction: column; gap: 16px; min-width: 0; }

  .card {
    background: var(--card); border: 1px solid var(--line); border-radius: var(--r, 12px);
    padding: 16px 18px; box-shadow: var(--shadow); display: flex; flex-direction: column; gap: 12px;
  }
  .card-hd { display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; }
  .card-t { font-size: 14.5px; font-weight: 700; color: var(--t1); }
  .card-sub { font-size: 12px; color: var(--t3); }

  .filters { display: flex; gap: 4px; flex-wrap: wrap; }
  .chip {
    border: 0; background: var(--card-2); color: var(--t2); font: inherit; font-size: 12px; font-weight: 500;
    padding: 4px 10px; border-radius: 999px; cursor: pointer;
  }
  .chip.on { background: var(--accent); color: var(--on-accent); }

  .list { display: flex; flex-direction: column; gap: 8px; }
  .row {
    display: flex; align-items: center; gap: 11px;
    padding: 11px 13px; border-radius: 10px; background: var(--card-2);
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; flex: none; background: var(--t3); }
  .dot.ok { background: var(--ok); }
  .dot.warn { background: var(--warn-dot, var(--warn)); }
  .dot.bad { background: var(--bad); }
  .row-m { flex: 1; min-width: 0; }
  .row-t { font-size: 13.5px; font-weight: 600; color: var(--t1); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row-d { font-size: 12px; color: var(--t3); margin-top: 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .row-r { flex: none; display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
  .pill { font-size: 11.5px; font-weight: 600; padding: 2px 8px; border-radius: 999px; background: var(--card); color: var(--t2); }
  .pill.ok { color: var(--ok); }
  .pill.warn { color: var(--warn); }
  .pill.bad { color: var(--bad); }

  .ctx { display: flex; align-items: center; gap: 6px; font-size: 11px; color: var(--t3); }
  .pbar { width: 52px; height: 5px; border-radius: 999px; background: var(--track); overflow: hidden; }
  .pbar > i { display: block; height: 100%; background: var(--accent); border-radius: 999px; }
  .pbar > i.warn { background: var(--warn-dot, var(--warn)); }
  .pbar > i.bad { background: var(--bad); }

  .rule-row {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 10px 12px; border-radius: 10px; background: var(--card-2);
  }
  .rule-t { font-size: 13px; font-weight: 600; }
  .rule-d { font-size: 11.5px; color: var(--t3); margin-top: 2px; }
  .sw {
    width: 38px; height: 22px; border-radius: 999px; border: 0; padding: 2px;
    background: var(--track); cursor: pointer; flex: none; transition: background .15s ease;
  }
  .sw[aria-checked="true"] { background: var(--accent); }
  .sw::after {
    content: ""; display: block; width: 18px; height: 18px; border-radius: 50%;
    background: var(--card); transition: transform .15s ease;
  }
  .sw[aria-checked="true"]::after { transform: translateX(16px); }
  .segs { display: inline-flex; gap: 4px; background: var(--card); padding: 3px; border-radius: 8px; margin-top: 7px; }
  .seg { border: 0; background: transparent; color: var(--t2); font: inherit; font-size: 11.5px; padding: 3px 8px; border-radius: 6px; cursor: pointer; font-weight: 500; }
  .seg.on { background: var(--accent); color: var(--on-accent); }

  .guide { display: flex; flex-direction: column; gap: 8px; font-size: 12.5px; color: var(--t2); line-height: 1.55; }
  .guide-step { display: flex; gap: 8px; align-items: flex-start; }
  .guide-n {
    width: 19px; height: 19px; border-radius: 999px; flex: none;
    background: var(--accent-soft); color: var(--accent);
    font-size: 11px; font-weight: 700; display: grid; place-items: center; margin-top: 1px;
  }
  .empty { padding: 18px 12px; text-align: center; font-size: 12.5px; color: var(--t3); background: var(--card-2); border-radius: 10px; }
</style>
</head>
<body>
<div class="page">
  <header class="hero-bar">
    <div class="brand">
      <div class="badge-ic" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 3a9 9 0 1 0 9 9" />
          <path d="M12 7v5l3 2" />
          <circle cx="19" cy="5" r="2.2" fill="currentColor" stroke="none" />
        </svg>
      </div>
      <div>
        <h1>Agent 值守 <span class="live-chip" id="liveChip">同步中</span></h1>
        <p class="lead">${escHtml(WATCH_TAGLINE)}</p>
      </div>
    </div>
    <div class="actions">
      <button type="button" class="btn" id="btnMode">切换明暗</button>
      <a class="btn" id="btnDsh" href="#" target="_blank" rel="noopener" style="display:none">回到 DSH</a>
      <button type="button" class="btn pri" id="btnTest">发一条测试提醒</button>
    </div>
  </header>

  <div id="alertSlot"></div>
  <div id="toastSlot"></div>

  <section class="stats" id="statsSlot"></section>

  <div class="grid">
    <div class="col">
      <section class="card">
        <div class="card-hd">
          <div>
            <div class="card-t">DSH 会话监控</div>
            <div class="card-sub">按优先级排列：待审批/提问 &gt; 运行中 &gt; 最近活跃</div>
          </div>
          <div class="filters" id="filterBar">
            <button type="button" class="chip on" data-f="all">全部</button>
            <button type="button" class="chip" data-f="active">运行 / 待处理</button>
            <button type="button" class="chip" data-f="goal">带 Goal</button>
          </div>
        </div>
        <div class="list" id="sessionsSlot"></div>
      </section>

      <section class="card">
        <div class="card-hd">
          <div>
            <div class="card-t">定时任务排班</div>
            <div class="card-sub">来自 DSH Schedule 服务的后台周期任务</div>
          </div>
          <span class="card-sub" id="schedCount"></span>
        </div>
        <div class="list" id="schedulesSlot"></div>
      </section>
    </div>

    <div class="col">
      <section class="card">
        <div class="card-hd">
          <div>
            <div class="card-t">值守提醒规则</div>
            <div class="card-sub">自动走 Hearth 通知中心、去重、免打扰与 Bark 通道</div>
          </div>
        </div>
        <div class="list" id="rulesSlot"></div>
      </section>

      <section class="card">
        <div class="card-hd">
          <div class="card-t">最近值守动态</div>
          <span class="card-sub" id="tlCount"></span>
        </div>
        <div class="list" id="timelineSlot"></div>
      </section>

      <section class="card">
        <div class="card-hd"><div class="card-t">30 秒上手 Hearth</div></div>
        <div class="guide">
          <div class="guide-step"><span class="guide-n">1</span><span>在 Hearth 主屏<b>右键卡片</b>可切换 S / M / L / XL 四档实时面板尺寸。</span></div>
          <div class="guide-step"><span class="guide-n">2</span><span>选中卡片按 <b>Space 空格键</b>打开交互快览，点任意会话可一键跳回对应 DSH 对话。</span></div>
          <div class="guide-step"><span class="guide-n">3</span><span>在 Hearth 设置 › <b>通知与 Bark</b> 中绑定手机，离开工位也能即时收到审批与提问推送；处理完成后红点自动清除。</span></div>
        </div>
      </section>
    </div>
  </div>
</div>
<script>
${SHARED_FORMAT_JS}
var TAGLINE = ${JSON.stringify(WATCH_TAGLINE)};
var TEST_AUTO_READ_MS = ${TEST_NOTIFICATION_AUTO_READ_MS};
var curMode = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
function applyMode(m) {
  curMode = m;
  document.getElementById('kitCss').href = '/w/_kit/kit.css?mode=' + encodeURIComponent(m) + '&t=' + Date.now();
}
applyMode(curMode);
document.getElementById('btnMode').addEventListener('click', function() {
  applyMode(curMode === 'light' ? 'dark' : 'light');
});

var filter = 'all';
var lastData = null;

function showToast(msg) {
  var slot = document.getElementById('toastSlot');
  slot.innerHTML = '<div class="toast">' + esc(msg) + '</div>';
  setTimeout(function() { if (slot.textContent === msg) slot.innerHTML = ''; }, 5000);
}

async function updateRules(patch) {
  try {
    await WATCH_API.updateRules(patch);
    showToast('已更新值守提醒规则');
    await poll();
  } catch (e) {
    showToast('保存失败：' + (WATCH_API.denied ? deniedMessage(WATCH_API.denied) : (e && e.message ? e.message : e)));
  }
}

document.getElementById('btnTest').addEventListener('click', async function() {
  var btn = this;
  btn.disabled = true;
  try {
    var out = await WATCH_API.testNotify();
    if (out.throttled) showToast(out.message || '请稍后再试');
    else {
      var ok = Array.isArray(out.bark) ? out.bark.filter(function(b) { return b.ok; }).length : 0;
      var note = out.auto_read_in_ms ? '，约 ' + Math.round(out.auto_read_in_ms / 1000) + ' 秒后自动标记已读' : '';
      showToast(ok > 0
        ? '测试提醒已送达 Hearth 通知中心，并推送至 ' + ok + ' 台 Bark 设备' + note
        : '测试提醒已送达 Hearth 通知中心（回到 DSH 左侧栏可见未读红点）' + note);
      await poll();
    }
  } catch (e) {
    var msg = e && e.message ? e.message : String(e);
    if (/Failed to fetch|NetworkError/i.test(msg)) {
      msg = '无法连接 DSH Hearth 本地服务（若刚重载插件，请从 Hearth 主屏重新打开此页）';
    }
    if (WATCH_API.denied) msg = deniedMessage(WATCH_API.denied);
    showToast('发送失败：' + msg);
  } finally {
    btn.disabled = false;
  }
});

document.getElementById('filterBar').querySelectorAll('.chip').forEach(function(btn) {
  btn.addEventListener('click', function() {
    document.querySelectorAll('#filterBar .chip').forEach(function(b) { b.classList.remove('on'); });
    btn.classList.add('on');
    filter = btn.getAttribute('data-f');
    if (lastData) render(lastData);
  });
});

function render(d) {
  lastData = d;
  var sum = d.summary || {};
  var ch = d.channels || {};
  var rules = d.rules || {};

  var chip = document.getElementById('liveChip');
  chip.textContent = rules.enabled ? '实时值守中' : '提醒已暂停';
  chip.style.color = rules.enabled ? 'var(--ok)' : 'var(--t3)';

  var dshLink = document.getElementById('btnDsh');
  if (d.dsh_url) {
    dshLink.href = d.dsh_url;
    dshLink.style.display = 'inline-flex';
  }

  var alertSlot = document.getElementById('alertSlot');
  if (d.pending && d.pending.length) {
    var p = d.pending[0];
    alertSlot.innerHTML =
      '<div class="alert">' +
        '<div>' +
          '<div class="alert-t">' + (p.kind === 'approval' ? '需要你审批确认' : 'Agent 正在等你回复') + ' · 已等待 ' + fmtDur(p.wait_ms) + '</div>' +
          '<div class="alert-b">' + esc(p.session_title + ' — ' + p.summary) + '</div>' +
        '</div>' +
        (d.dsh_url ? '<a class="btn pri" href="' + esc(d.dsh_url) + '" target="_blank" rel="noopener">回 DSH 处理 →</a>' : '') +
      '</div>';
  } else {
    alertSlot.innerHTML = '';
  }

  document.getElementById('statsSlot').innerHTML =
    '<div class="stat"><div class="stat-k">待你处理</div><div class="stat-v ' + (sum.waiting_count > 0 ? 'warn' : '') + '">' + (sum.waiting_count || 0) + '</div><div class="stat-s">' + (sum.waiting_count > 0 ? '审批或提问等待响应' : '当前无阻塞请求') + '</div></div>' +
    '<div class="stat"><div class="stat-k">运行中会话</div><div class="stat-v ' + (sum.running_count > 0 ? 'ok' : '') + '">' + (sum.running_count || 0) + '</div><div class="stat-s">共追踪 ' + (sum.total_session_count || 0) + ' 个会话</div></div>' +
    '<div class="stat"><div class="stat-k">定时任务</div><div class="stat-v">' + (sum.active_schedule_count || 0) + '</div><div class="stat-s">' + (sum.next_schedule ? ('下次 ' + fmtSched(sum.next_schedule.scheduled_at)) : '暂无待执行任务') + '</div></div>' +
    '<div class="stat"><div class="stat-k">通知通道</div><div class="stat-v">' + (ch.bark_count > 0 ? (ch.bark_count + '台') : '站内') + '</div><div class="stat-s">' + (ch.bark_count > 0 ? '已连接 Bark 手机推送' : '未绑定 Bark · 仅站内通知') + (ch.dnd_enabled ? ' · 免打扰开' : '') + '</div></div>';

  var list = (d.sessions || []).filter(function(s) {
    if (filter === 'active') return s.state === 'running' || s.state === 'waiting_approval' || s.state === 'waiting_question' || s.state === 'blocked';
    if (filter === 'goal') return Boolean(s.goal);
    return true;
  });
  var sSlot = document.getElementById('sessionsSlot');
  if (!list.length) {
    sSlot.innerHTML = '<div class="empty">当前筛选条件下没有会话</div>';
  } else {
    sSlot.innerHTML = list.map(function(s) {
      var si = stateInfo(s.state);
      var parts = [];
      if (s.workspace) parts.push(s.workspace);
      if (s.pending) parts.push(s.pending.tool_name + '：' + s.pending.summary);
      else if (s.goal) parts.push('Goal ' + s.goal.rounds_started + '/' + s.goal.max_rounds + ' · ' + s.goal.objective);
      else if (s.error_msg) parts.push(s.error_msg);
      else if (s.running_jobs > 0) parts.push(s.running_jobs + ' 个后台任务');
      else if (s.state === 'running') parts.push('持续运行 ' + fmtDur(s.running_ms));
      else if (s.updated_at) parts.push('最近活跃 ' + fmtRel(s.updated_at));
      var pct = typeof s.context_pct === 'number' ? s.context_pct : null;
      var pTone = pct != null && pct >= 85 ? 'bad' : pct != null && pct >= 65 ? 'warn' : '';
      return (
        '<div class="row">' +
          '<span class="dot ' + si.tone + '"></span>' +
          '<div class="row-m">' +
            '<div class="row-t">' + esc(s.title) + '</div>' +
            '<div class="row-d">' + esc(parts.join(' · ') || '空闲') + '</div>' +
          '</div>' +
          '<div class="row-r">' +
            '<span class="pill ' + si.tone + '">' + esc(s.state === 'running' ? ('运行 ' + fmtDur(s.running_ms)) : si.label) + '</span>' +
            (pct != null ? '<div class="ctx"><span>上下文 ' + pct + '%</span><div class="pbar"><i class="' + pTone + '" style="width:' + pct + '%"></i></div></div>' : '') +
          '</div>' +
        '</div>'
      );
    }).join('');
  }

  var scheds = d.schedules || [];
  document.getElementById('schedCount').textContent = scheds.length ? (scheds.length + ' 项') : '';
  document.getElementById('schedulesSlot').innerHTML = scheds.length
    ? scheds.map(function(t) {
        var tone = t.status === 'active' ? 'ok' : t.status === 'paused' ? 'warn' : 'muted';
        var st = t.execution_active ? '执行中' : t.status === 'active' ? '启用' : t.status === 'paused' ? '已暂停' : '已结束';
        return '<div class="row"><span class="dot ' + tone + '"></span><div class="row-m"><div class="row-t">' + esc(t.title) + '</div><div class="row-d">下次执行：' + esc(fmtSched(t.scheduled_at)) + (t.last_delivered_at ? (' · 上次：' + esc(fmtRel(Date.parse(t.last_delivered_at)))) : '') + '</div></div><div class="row-r"><span class="pill ' + tone + '">' + esc(st) + '</span></div></div>';
      }).join('')
    : '<div class="empty">暂未创建 DSH 定时任务</div>';

  var delaySec = (d.wait_notify_delay_ms || 1500) / 1000;
  var rSlot = document.getElementById('rulesSlot');
  rSlot.innerHTML =
    ruleHtml('enabled', '启用值守提醒', '全局总开关，关闭后暂停自动发通知', rules.enabled) +
    ruleHtml('notify_approval', '等待审批提醒', '工具请求授权并等待超过 ' + delaySec + ' 秒才通知，瞬间自动放行的不打扰', rules.notify_approval) +
    ruleHtml('notify_question', '等待回复提醒', 'Agent 向你提问并等待超过 ' + delaySec + ' 秒才通知', rules.notify_question) +
    ruleHtml('auto_read', '处理后自动标记已读', '审批通过、问题回复或会话结束后，相关通知自动已读，不留红点', rules.auto_read) +
    ruleHtml('notify_error', '运行出错提醒（可选）', '默认关闭；开启后执行报错时推送摘要，需手动已读', rules.notify_error) +
    ruleHtml('notify_goal', 'Goal 里程碑提醒（可选）', '默认关闭；开启后持久目标完成或受阻时通知，需手动已读', rules.notify_goal);

  rSlot.querySelectorAll('[data-rule]').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var k = btn.getAttribute('data-rule');
      var patch = {};
      patch[k] = !rules[k];
      updateRules(patch);
    });
  });

  var tl = d.timeline || [];
  document.getElementById('tlCount').textContent = tl.length ? (tl.length + ' 条') : '';
  document.getElementById('timelineSlot').innerHTML = tl.length
    ? tl.slice(0, 10).map(function(ev) {
        return '<div class="row"><span class="dot ' + (ev.tone || 'ok') + '"></span><div class="row-m"><div class="row-t">' + esc(ev.title) + '</div><div class="row-d">' + esc(ev.detail || '') + '</div></div><div class="row-r">' + (ev.resolved ? '<span class="pill ok">已处理</span>' : '') + '<span class="card-sub">' + esc(fmtRel(ev.time)) + '</span></div></div>';
      }).join('')
    : '<div class="empty">尚无等待记录，可点击右上角「发一条测试提醒」体验完整链路（约 ' + Math.round(TEST_AUTO_READ_MS / 1000) + ' 秒后自动已读）</div>';
}

function ruleHtml(key, t, d, checked) {
  return '<div class="rule-row"><div><div class="rule-t">' + esc(t) + '</div><div class="rule-d">' + esc(d) + '</div></div><button type="button" class="sw" role="switch" aria-checked="' + (checked ? 'true' : 'false') + '" data-rule="' + key + '"></button></div>';
}

async function poll() {
  try {
    render(await WATCH_API.snapshot());
  } catch (e) {
    if (WATCH_API.denied) {
      var el = document.getElementById('liveChip');
      if (el) {
        el.textContent = '未连接 DSH';
        el.style.color = 'var(--bad)';
      }
      var banner = document.getElementById('alertSlot');
      if (banner && !banner.dataset.denied) {
        banner.dataset.denied = '1';
        banner.innerHTML =
          '<div class="alert">' +
            '<div>' +
              '<div class="alert-t">需要登录 DeepSeek Harness</div>' +
              '<div class="alert-b">' + esc(deniedMessage(WATCH_API.denied)) + '</div>' +
            '</div>' +
          '</div>';
      }
      renderDenied(document.getElementById('sessionsSlot'), WATCH_API.denied);
      document.getElementById('statsSlot').innerHTML = '';
    }
  }
}

poll();
setInterval(function() { if (document.visibilityState === 'visible') poll(); }, 3000);
</script>
</body>
</html>`;
}

export function installBuiltinWatchApp(store, { force = false } = {}) {
  const deleted = Boolean(store.getSetting('builtin.dsh-watch.deleted', false));
  const seededVersion = Number(store.getSetting('builtin.dsh-watch.seeded_version', 0));
  const existing = store.getApp(BUILTIN_WATCH_APP_ID);

  if (!force) {
    if (deleted) return { seeded: false, reason: 'user_deleted' };
    if (existing && seededVersion >= BUILTIN_WATCH_VERSION) return { seeded: false, reason: 'up_to_date', app: existing };
    if (!existing && seededVersion >= BUILTIN_WATCH_VERSION) return { seeded: false, reason: 'already_seeded' };
  }

  // Clear deleted tombstone when explicitly restoring
  if (force && deleted) {
    store.setSetting('builtin.dsh-watch.deleted', false);
  }

  const preserveSize = existing?.size || BUILTIN_WATCH_META.size;
  const pub = store.publishApp({
    id: BUILTIN_WATCH_META.id,
    name: existing?.name || BUILTIN_WATCH_META.name,
    description: BUILTIN_WATCH_META.description,
    size: preserveSize,
    notify_note: BUILTIN_WATCH_META.notify_note,
    html: buildWatchWebAppHtml(),
  });
  // The watch reads this DSH Host's live sessions; it cannot run anywhere else, so it stays out
  // of the merge with a formal Hearth.
  store.setAppLocalOnly(BUILTIN_WATCH_APP_ID, true);

  store.upsertWidget(BUILTIN_WATCH_APP_ID, {
    name: 'main',
    source: 'page',
    sizes: ['s', 'm', 'l', 'xl'],
    as_preview: false,
    refresh: 0,
    html: buildWatchWidgetHtml(),
  }, { silent: true });

  const app = store.upsertWidget(BUILTIN_WATCH_APP_ID, {
    name: 'preview',
    source: 'page',
    as_preview: true,
    refresh: 0,
    html: buildWatchPreviewHtml(),
  }, { silent: false });

  store.setSetting('builtin.dsh-watch.seeded_version', BUILTIN_WATCH_VERSION);
  return { seeded: true, app, notify_key: pub.notify_key };
}
