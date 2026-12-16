// DSH Agent Watch ("Agent 值守") runtime observer & notification engine
// Hooks into DSH Cordis Host services & events (strictly read-only / non-blocking waterfall observers)
// and bridges live DSH state + alerts into DSH Hearth's widgets, Quick Look, Notification Center, and Bark.
//
// Quiet-by-design notification policy:
//   * Only a wait (approval / question) raises a notification — never session start, end, or a long run.
//   * A wait shorter than WAIT_NOTIFY_DELAY_MS stays silent (auto-resolved by policy, or answered instantly).
//   * Once the wait is over — answered, cancelled, or its session ended — its notifications are marked
//     read automatically, so the sidebar badge never lingers for something already handled.

import path from 'node:path';

export const BUILTIN_WATCH_APP_ID = 'dsh-watch';

export const WATCH_TAGLINE = '盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。';

// A wait is only worth interrupting the user for once it has lasted this long.
export const WAIT_NOTIFY_DELAY_MS = 1500;
// A user-triggered test notification retires itself so testing never leaves a badge behind.
export const TEST_NOTIFICATION_AUTO_READ_MS = 10000;

const WAIT_CATEGORY = 'wait';
// Wait + test notifications are only meaningful while something is still waiting: after a restart
// nothing is waiting any more, and "" covers notifications written before categories existed.
const STARTUP_SWEEP_CATEGORIES = ['wait', 'test', ''];

export const DEFAULT_WATCH_RULES = {
  enabled: true,
  notify_approval: true,
  notify_question: true,
  auto_read: true,
  notify_error: false,
  notify_goal: false,
};

export function normalizeWatchRules(raw = {}) {
  const pick = (key) => (raw[key] !== undefined ? Boolean(raw[key]) : DEFAULT_WATCH_RULES[key]);
  return {
    enabled: pick('enabled'),
    notify_approval: pick('notify_approval'),
    notify_question: pick('notify_question'),
    auto_read: pick('auto_read'),
    notify_error: pick('notify_error'),
    notify_goal: pick('notify_goal'),
  };
}

function formatDurationShort(ms) {
  const sec = Math.max(0, Math.floor(ms / 1000));
  if (sec < 60) return `${sec}s`;
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  if (m < 60) return s > 0 ? `${m}m ${s}s` : `${m}m`;
  const h = Math.floor(m / 60);
  const rm = m % 60;
  return rm > 0 ? `${h}h ${rm}m` : `${h}h`;
}

function shortWorkspace(cwd) {
  if (!cwd || typeof cwd !== 'string') return '';
  const cleaned = cwd.replace(/\/+$/, '');
  return path.basename(cleaned) || cleaned;
}

function extractErrorText(err) {
  if (!err) return '未知错误';
  if (typeof err === 'string') return err.slice(0, 140);
  if (typeof err === 'object') {
    const msg = err.message || err.code || err.reason;
    if (msg) return String(msg).slice(0, 140);
  }
  return String(err).slice(0, 140);
}

function summarizeApprovalReason(req) {
  if (req?.displayReason?.zh) return String(req.displayReason.zh).slice(0, 120);
  if (req?.displayReason?.en) return String(req.displayReason.en).slice(0, 120);
  if (req?.reason) return String(req.reason).slice(0, 120);
  if (req?.toolName) return `工具 ${req.toolName} 需要确认授权`;
  return '操作需要你的确认授权';
}

function summarizeQuestion(request) {
  const first = Array.isArray(request?.questions) ? request.questions[0] : null;
  if (!first) return 'Agent 正在等待你的回复';
  if (first.intent?.display?.question?.zh) return String(first.intent.display.question.zh).slice(0, 120);
  if (first.question) return String(first.question).slice(0, 120);
  if (first.header) return String(first.header).slice(0, 120);
  return 'Agent 正在等待你的回复';
}

export class DshWatchService {
  constructor(ctx, store, { onWatchEvent } = {}) {
    this.ctx = ctx;
    this.store = store;
    this.onWatchEvent = onWatchEvent || (() => {});

    // Live runtime tracking maps
    this.runningMap = new Map(); // sessionId -> { startedAt }
    this.pendingMap = new Map(); // token -> wait entry (see beginWait)
    this.recentDoneMap = new Map(); // sessionId -> { finishedAt, durationMs, errored }
    this.liveJobsMap = new Map(); // jobId -> JobView
    this.timeline = []; // newest-first max 40 items
    this.seqCounter = 0;
    this.lastTestAt = 0;
    this.titleCache = new Map(); // sessionId -> { title, ts }
    this.disposers = [];
    this.timers = new Set();

    this.attachListeners();
  }

  getRules() {
    const saved = this.store.getSetting('watch.rules', DEFAULT_WATCH_RULES);
    return normalizeWatchRules(saved);
  }

  updateRules(patch = {}) {
    const cur = this.getRules();
    const next = normalizeWatchRules({ ...cur, ...patch });
    this.store.setSetting('watch.rules', next);
    this.onWatchEvent('watch.changed', { rules: next });
    return next;
  }

  pushTimeline(entry) {
    const item = {
      id: ++this.seqCounter,
      time: Date.now(),
      ...entry,
    };
    this.timeline.unshift(item);
    if (this.timeline.length > 40) this.timeline.length = 40;
    this.onWatchEvent('watch.changed', { event_id: item.id });
    return item;
  }

  isWatchAppInstalled() {
    try {
      return Boolean(this.store.getApp(BUILTIN_WATCH_APP_ID));
    } catch {
      return false;
    }
  }

  resolveSessionTitleSync(sessionId) {
    if (!sessionId) return 'DSH 会话';
    try {
      const sessions = this.ctx.get('sessions');
      const sessionTitle = this.ctx.get('sessionTitle');
      const liveSession = sessions?.get?.(sessionId);
      if (liveSession && sessionTitle?.get) {
        const snap = sessionTitle.get(liveSession);
        if (snap?.title) {
          this.titleCache.set(sessionId, { title: snap.title, ts: Date.now() });
          return snap.title;
        }
      }
      const cached = this.titleCache.get(sessionId);
      if (cached?.title) return cached.title;
      if (liveSession?.header?.cwd) {
        return `${shortWorkspace(liveSession.header.cwd)} · ${String(sessionId).slice(0, 6)}`;
      }
    } catch {}
    return `会话 ${String(sessionId).slice(0, 8)}`;
  }

  isSubagentSession(sessionId) {
    try {
      const sessions = this.ctx.get('sessions');
      const s = sessions?.get?.(sessionId);
      if (!s) return false;
      return Boolean(s.header?.parentSession || s.header?.origin === 'subagent');
    } catch {
      return false;
    }
  }

  getDshWebUrl() {
    try {
      const webApp = this.ctx.get('webApp');
      if (webApp?.getAdvertisedUrl) return String(webApp.getAdvertisedUrl() || '');
    } catch {}
    return '';
  }

  // ---- timers owned by this service (never keep the Host alive) ----
  later(fn, ms) {
    const t = setTimeout(() => {
      this.timers.delete(t);
      fn();
    }, ms);
    if (typeof t.unref === 'function') t.unref();
    this.timers.add(t);
    return t;
  }

  cancel(timer) {
    if (!timer) return;
    clearTimeout(timer);
    this.timers.delete(timer);
  }

  // ---- notifications ----
  async notifyWatch({ title, body, level = 'active', category = '', sessionId = '', dedupeKey = '', dedupeWindowSec = 120 }) {
    try {
      if (!this.isWatchAppInstalled()) return null;
      const app = this.store.getApp(BUILTIN_WATCH_APP_ID);
      const url = this.getDshWebUrl() || app?.local_url || '';
      return await this.store.sendNotification({
        appId: BUILTIN_WATCH_APP_ID,
        title,
        body,
        level,
        dedupeKey,
        dedupeWindowSec,
        url,
        category,
        sessionId,
      });
    } catch {
      return null;
    }
  }

  // Retire one notification of a wait that is over (no-op when auto-read is turned off).
  retireNotification(id) {
    if (!id || !this.getRules().auto_read) return;
    try {
      this.store.markNotificationsRead({ ids: [id] });
    } catch {}
  }

  // A session ended: nothing it was waiting for is actionable any more.
  retireSessionWaits(sessionId) {
    if (!sessionId || !this.getRules().auto_read) return;
    try {
      this.store.markNotificationsRead({ appId: BUILTIN_WATCH_APP_ID, sessionId, categories: [WAIT_CATEGORY] });
    } catch {}
  }

  // After a restart no wait survives, so last run's wait / test notifications must not keep the badge lit.
  sweepStaleNotifications() {
    try {
      return this.store.markNotificationsRead({ appId: BUILTIN_WATCH_APP_ID, categories: STARTUP_SWEEP_CATEGORIES });
    } catch {
      return { updated: 0, unread: this.store.getUnreadCount() };
    }
  }

  async sendTestNotification() {
    const now = Date.now();
    if (now - this.lastTestAt < 2000) {
      return {
        throttled: true,
        message: '操作太频繁，请 2 秒后再试',
      };
    }
    this.lastTestAt = now;
    if (!this.isWatchAppInstalled()) {
      throw Object.assign(new Error('Agent 值守应用未安装，请先恢复或添加。'), { status: 404, code: 'app_not_found' });
    }
    const app = this.store.getApp(BUILTIN_WATCH_APP_ID);
    const out = await this.store.sendNotification({
      appId: BUILTIN_WATCH_APP_ID,
      title: 'Agent 值守 · 提醒通道正常',
      body: '当有 DSH 会话等你审批或回复时，提醒会像这样送达站内通知中心与 Bark；处理完成后自动标记已读。',
      level: 'active',
      url: this.getDshWebUrl() || app?.local_url || '',
      category: 'test',
    });
    const fresh = Boolean(out && out.id && !out.deduplicated);
    if (fresh) {
      const id = Number(out.id);
      this.later(() => {
        try {
          this.store.markNotificationsRead({ ids: [id] });
        } catch {}
      }, TEST_NOTIFICATION_AUTO_READ_MS);
    }
    this.pushTimeline({
      kind: 'test',
      tone: 'ok',
      title: '已发送一条测试提醒',
      detail: out.suppressed_dnd
        ? '当前处于免打扰时段，已静默入箱'
        : out.suppressed_muted
          ? '该应用当前已静音，仅站内留存'
          : (out.bark && out.bark.length > 0)
            ? `已同步推送至 ${out.bark.filter((b) => b.ok).length}/${out.bark.length} 台 Bark 设备`
            : '已送达站内通知中心（可在设置中绑定 Bark 手机推送）',
    });
    return { ...out, auto_read_in_ms: fresh ? TEST_NOTIFICATION_AUTO_READ_MS : 0 };
  }

  // ---- waits (approval / question) ----
  beginWait(kind, sessionId, toolName, summary) {
    const token = `${kind}:${++this.seqCounter}`;
    const entry = {
      id: token,
      kind,
      sessionId,
      sessionTitle: this.resolveSessionTitleSync(sessionId),
      toolName,
      summary,
      detail: kind === 'approval' ? `${toolName}：${summary}` : summary,
      since: Date.now(),
      timer: null,
      notificationId: null,
      timelineId: null,
      resolved: false,
    };
    this.pendingMap.set(token, entry);
    // The live "waiting" state is shown at once; a notification only follows if the wait persists.
    entry.timer = this.later(() => this.announceWait(token), WAIT_NOTIFY_DELAY_MS);
    this.onWatchEvent('watch.changed', { pending: token });
    return token;
  }

  announceWait(token) {
    const p = this.pendingMap.get(token);
    if (!p || p.resolved) return;
    p.timer = null;

    const item = this.pushTimeline({
      kind: p.kind,
      tone: 'warn',
      sessionId: p.sessionId,
      title: `${p.kind === 'approval' ? '等待审批' : '等待回复'} · ${p.sessionTitle}`,
      detail: p.detail,
      resolved: false,
    });
    p.timelineId = item.id;

    const rules = this.getRules();
    const shouldNotify = rules.enabled && (p.kind === 'approval' ? rules.notify_approval : rules.notify_question);
    if (!shouldNotify) return;

    void this.notifyWatch({
      category: WAIT_CATEGORY,
      sessionId: p.sessionId,
      level: 'timeSensitive',
      title: `${p.kind === 'approval' ? '等你审批' : 'Agent 提问'} · ${p.sessionTitle}`,
      body: p.detail,
    })
      .then((out) => {
        if (!out || out.deduplicated || !out.id) return;
        // The wait ended while the push was in flight: retire the late notification right away.
        if (p.resolved || this.pendingMap.get(token) !== p) this.retireNotification(out.id);
        else p.notificationId = Number(out.id);
      })
      .catch(() => {});
  }

  resolveWait(token) {
    const p = this.pendingMap.get(token);
    if (!p) return;
    p.resolved = true;
    this.cancel(p.timer);
    this.pendingMap.delete(token);

    const waited = formatDurationShort(Date.now() - p.since);
    if (p.timelineId) {
      const item = this.timeline.find((t) => t.id === p.timelineId);
      if (item) {
        item.tone = 'ok';
        item.resolved = true;
        item.resolved_at = Date.now();
        item.title = `${p.kind === 'approval' ? '已审批' : '已回复'} · ${p.sessionTitle}`;
        item.detail = `${p.detail} · 等待 ${waited}`;
      }
    }
    this.retireNotification(p.notificationId);
    this.onWatchEvent('watch.changed', { cleared: token });
  }

  attachListeners() {
    const safeOn = (event, handler, opts) => {
      try {
        const d = opts !== undefined ? this.ctx.on(event, handler, opts) : this.ctx.on(event, handler);
        if (typeof d === 'function') this.disposers.push(d);
      } catch {}
    };

    // 1. Live agent status (running <-> idle)
    safeOn('agent/status', ({ agent, status } = {}) => {
      const sid = agent?.id;
      if (!sid) return;
      this.handleStatusTransition(sid, status === 'running');
    });

    safeOn('api-session/status', (sessionId, running) => {
      if (!sessionId) return;
      this.handleStatusTransition(sessionId, Boolean(running));
    });

    // 2. Approval request observer (prepended waterfall — NEVER blocks or alters outcome)
    safeOn('approval/request', async (req, next) => {
      const token = this.beginWait(
        'approval',
        req?.agent?.id || '',
        req?.toolName ? String(req.toolName) : '操作',
        summarizeApprovalReason(req),
      );
      try {
        return await next();
      } finally {
        this.resolveWait(token);
      }
    }, { prepend: true });

    // 3. User-question observer (prepended waterfall — NEVER blocks or alters answer)
    safeOn('user-questions/request', async (request, next) => {
      const token = this.beginWait('question', request?.agent?.id || '', '提问', summarizeQuestion(request));
      try {
        return await next();
      } finally {
        this.resolveWait(token);
      }
    }, { prepend: true });

    // 4. Agent error observer (timeline only unless the user opts into error notifications)
    safeOn('agent/error', ({ agent, error } = {}) => {
      const sid = agent?.id;
      if (!sid) return;
      const title = this.resolveSessionTitleSync(sid);
      const msg = extractErrorText(error);
      this.recentDoneMap.set(sid, { finishedAt: Date.now(), durationMs: 0, errored: true, errorMsg: msg });
      this.pushTimeline({
        kind: 'error',
        tone: 'bad',
        sessionId: sid,
        title: `会话出错 · ${title}`,
        detail: msg,
      });
      const rules = this.getRules();
      if (rules.enabled && rules.notify_error && !this.isSubagentSession(sid)) {
        void this.notifyWatch({
          category: 'error',
          sessionId: sid,
          title: `运行出错 · ${title}`,
          body: msg,
          level: 'error',
          dedupeKey: `watch:error:${sid}:${Math.floor(Date.now() / 30000)}`,
          dedupeWindowSec: 60,
        });
      }
    });

    // 5. Goal milestones (complete / blocked) — timeline only unless the user opts in
    safeOn('goal/changed', ({ agent, change } = {}) => {
      const sid = agent?.id;
      const op = change?.operation;
      if (!sid || !op) return;
      const title = this.resolveSessionTitleSync(sid);
      const objective = String(change?.goal?.objective || '').slice(0, 80);
      if (op === 'complete' || op === 'block') {
        const isBlock = op === 'block';
        const detail = isBlock
          ? String(change?.goal?.blockedReason?.message || objective || '目标连续受阻，需要介入')
          : (objective || '持久目标已完成');
        this.pushTimeline({
          kind: isBlock ? 'goal-blocked' : 'goal-complete',
          tone: isBlock ? 'bad' : 'ok',
          sessionId: sid,
          title: `${isBlock ? 'Goal 受阻' : 'Goal 完成'} · ${title}`,
          detail,
        });
        const rules = this.getRules();
        if (rules.enabled && rules.notify_goal) {
          void this.notifyWatch({
            category: 'goal',
            sessionId: sid,
            title: `${isBlock ? 'Goal 受阻' : 'Goal 已完成'} · ${title}`,
            body: detail,
            level: isBlock ? 'timeSensitive' : 'active',
            dedupeKey: `watch:goal:${change?.ref?.id || sid}:${op}:${change?.ref?.revision || 0}`,
            dedupeWindowSec: 300,
          });
        }
      }
    });

    // 6. Schedule catalog changes
    safeOn('schedule/changed', () => {
      this.onWatchEvent('watch.changed', { schedule_changed: true });
    });

    // 7. Background jobs subscription (optional service)
    try {
      this.ctx.inject(['jobs'], (jctx) => {
        if (!jctx.jobs?.events?.subscribe) return;
        jctx.effect(() => jctx.jobs.events.subscribe({ owners: 'all' }, (ev) => {
          if (!ev) return;
          if (ev.type === 'removed' && ev.job?.id) {
            this.liveJobsMap.delete(ev.job.id);
          } else if (ev.job?.id) {
            if (ev.job.status === 'running' || ev.job.status === 'stopping') {
              this.liveJobsMap.set(ev.job.id, ev.job);
            } else {
              this.liveJobsMap.delete(ev.job.id);
            }
          }
        }), 'dsh-hearth: dsh-watch jobs observer');
      });
    } catch {}
  }

  handleStatusTransition(sessionId, running) {
    const now = Date.now();
    if (running) {
      if (!this.runningMap.has(sessionId)) {
        this.runningMap.set(sessionId, { startedAt: now });
        this.onWatchEvent('watch.changed', { sessionId, running: true });
      }
      return;
    }

    const prev = this.runningMap.get(sessionId);
    if (!prev) return;
    this.runningMap.delete(sessionId);
    const durationMs = Math.max(0, now - prev.startedAt);
    const priorErr = this.recentDoneMap.get(sessionId);
    const justErrored = Boolean(priorErr?.errored && (now - priorErr.finishedAt) < 4000);

    if (!justErrored) {
      this.recentDoneMap.set(sessionId, { finishedAt: now, durationMs, errored: false });
    }

    // The session finished: nothing it was waiting for is actionable any more.
    this.retireSessionWaits(sessionId);
    this.onWatchEvent('watch.changed', { sessionId, running: false });
  }

  async buildSnapshot() {
    const now = Date.now();
    const agentsSvc = this.ctx.get('agents');
    const sessionsSvc = this.ctx.get('sessions');
    const sessionQuerySvc = this.ctx.get('sessionQuery');
    const sessionTitleSvc = this.ctx.get('sessionTitle');
    const goalsSvc = this.ctx.get('goals');
    const tokenMeterSvc = this.ctx.get('tokenMeter');
    const scheduleSvc = this.ctx.get('schedule');
    const jobsSvc = this.ctx.get('jobs');

    // Collect live agents & sessions
    const liveAgents = (() => {
      try { return agentsSvc?.list?.() || []; } catch { return []; }
    })();
    const liveAgentById = new Map(liveAgents.map((a) => [a.id, a]));

    const liveSessions = (() => {
      try { return sessionsSvc?.list?.() || []; } catch { return []; }
    })();
    const liveSessionById = new Map(liveSessions.map((s) => [s.id, s]));

    // Discover recent sessions from sessionQuery (live-preferred, newest first)
    let sessionRecords = [];
    try {
      if (sessionQuerySvc?.listSessions) {
        sessionRecords = await sessionQuerySvc.listSessions();
      }
    } catch {}

    // Fallback to liveSessions if sessionQuery unavailable
    if (sessionRecords.length === 0 && liveSessions.length > 0) {
      sessionRecords = liveSessions.map((s) => ({ header: s.header, live: true, persisted: false }));
    }

    // Separate top-level sessions from subagents
    const subagentCountByParent = new Map();
    const topRecords = [];
    for (const rec of sessionRecords) {
      const h = rec?.header;
      if (!h?.id) continue;
      if (h.parentSession || h.origin === 'subagent') {
        if (h.parentSession && (this.runningMap.has(h.id) || rec.live)) {
          subagentCountByParent.set(h.parentSession, (subagentCountByParent.get(h.parentSession) || 0) + 1);
        }
        continue;
      }
      topRecords.push(rec);
    }

    // Prioritize: waiting > running > live > recent persisted (cap at 18 for snappy payload)
    const pendingBySession = new Map();
    const pendingList = [];
    for (const p of this.pendingMap.values()) {
      pendingList.push({
        id: p.id,
        kind: p.kind,
        session_id: p.sessionId,
        session_title: this.resolveSessionTitleSync(p.sessionId),
        tool_name: p.toolName,
        summary: p.summary,
        since: p.since,
        wait_ms: Math.max(0, now - p.since),
      });
      if (p.sessionId && !pendingBySession.has(p.sessionId)) {
        pendingBySession.set(p.sessionId, p);
      }
    }

    const candidateRecords = topRecords.slice(0, 24);
    const missingTitleIds = [];
    const titleMap = new Map();

    for (const rec of candidateRecords) {
      const sid = rec.header.id;
      const liveS = liveSessionById.get(sid);
      let t = '';
      try {
        if (liveS && sessionTitleSvc?.get) {
          t = sessionTitleSvc.get(liveS)?.title || '';
        }
      } catch {}
      if (t) {
        titleMap.set(sid, t);
        this.titleCache.set(sid, { title: t, ts: now });
      } else {
        const cached = this.titleCache.get(sid);
        if (cached && (now - cached.ts) < 60_000) {
          titleMap.set(sid, cached.title);
        } else {
          missingTitleIds.push(sid);
        }
      }
    }

    if (missingTitleIds.length > 0 && sessionQuerySvc?.readTitleSnapshots) {
      try {
        const snaps = await sessionQuerySvc.readTitleSnapshots(missingTitleIds.slice(0, 14));
        for (const r of snaps || []) {
          if (r?.status === 'fulfilled' && r.value?.title?.title) {
            titleMap.set(r.sessionId, r.value.title.title);
            this.titleCache.set(r.sessionId, { title: r.value.title.title, ts: now });
          }
        }
      } catch {}
    }

    // Build structured session summaries
    const sessionItems = [];
    let runningCount = 0;
    let activeGoalCount = 0;
    let totalRunningJobs = 0;

    for (const rec of candidateRecords) {
      const h = rec.header;
      const sid = h.id;
      const liveS = liveSessionById.get(sid);
      const liveA = liveAgentById.get(sid);

      // Skip totally blank live sessions unless they're running or waiting
      let isBlank = false;
      let lastPromptAt = null;
      try {
        if (liveS && sessionQuerySvc?.getListMetadata) {
          const meta = sessionQuerySvc.getListMetadata(liveS);
          isBlank = Boolean(meta?.blank);
          lastPromptAt = meta?.lastPromptAt ?? null;
        }
      } catch {}

      const pending = pendingBySession.get(sid) || null;
      let runInfo = this.runningMap.get(sid) || null;
      if (!runInfo && liveS && agentsSvc?.turnBoundaryOf) {
        try {
          const tb = agentsSvc.turnBoundaryOf(liveS);
          if (tb && tb.openTurnStartSeq !== null) {
            runInfo = { startedAt: now };
            this.runningMap.set(sid, runInfo);
          }
        } catch {}
      }
      const doneInfo = this.recentDoneMap.get(sid) || null;

      if (isBlank && !pending && !runInfo) continue;

      // Goal info (only for live agents)
      let goal = null;
      try {
        if (liveA && goalsSvc?.get) {
          const gv = goalsSvc.get(liveA);
          if (gv) {
            goal = {
              objective: String(gv.objective || '').slice(0, 90),
              phase: gv.phase,
              rounds_started: Number(gv.roundsStarted || 0),
              max_rounds: Number(gv.maxGoalRounds || 0),
              activation: gv.activation,
              blocked_reason: gv.blockedReason?.message || '',
            };
            if (gv.phase === 'active' || gv.phase === 'blocked') activeGoalCount++;
          }
        }
      } catch {}

      // Context window pressure (only for live sessions)
      let contextPct = null;
      let pressureTokens = null;
      let contextWindow = null;
      try {
        if (liveS && tokenMeterSvc?.contextPressure) {
          const cp = tokenMeterSvc.contextPressure(liveS);
          if (Number.isFinite(cp?.pressureTokens) && Number.isFinite(cp?.contextWindow) && cp.contextWindow > 0) {
            pressureTokens = cp.pressureTokens;
            contextWindow = cp.contextWindow;
            contextPct = Math.min(100, Math.round((cp.pressureTokens / cp.contextWindow) * 100));
          }
        }
      } catch {}

      // Running background jobs for this session
      let runningJobs = 0;
      try {
        if (jobsSvc?.list && rec.live) {
          const jlist = jobsSvc.list(sid) || [];
          runningJobs = jlist.filter((j) => j.owner === sid && (j.status === 'running' || j.status === 'stopping')).length;
        } else {
          for (const j of this.liveJobsMap.values()) {
            if (j.owner === sid && (j.status === 'running' || j.status === 'stopping')) runningJobs++;
          }
        }
      } catch {}
      totalRunningJobs += runningJobs;

      let state = 'idle';
      let priority = 10;
      if (pending) {
        state = pending.kind === 'approval' ? 'waiting_approval' : 'waiting_question';
        priority = 100;
      } else if (goal?.phase === 'blocked') {
        state = 'blocked';
        priority = 90;
      } else if (runInfo) {
        state = 'running';
        priority = 80;
        runningCount++;
      } else if (doneInfo?.errored && (now - doneInfo.finishedAt) < 30 * 60 * 1000) {
        state = 'error';
        priority = 70;
      } else if (doneInfo && (now - doneInfo.finishedAt) < 15 * 60 * 1000) {
        state = 'recent_done';
        priority = 50;
      } else if (rec.live) {
        priority = 30;
      }

      const workspace = shortWorkspace(h.cwd);
      const fallbackTitle = workspace ? `${workspace} 会话` : `会话 ${String(sid).slice(0, 8)}`;
      const title = titleMap.get(sid) || fallbackTitle;

      sessionItems.push({
        id: sid,
        title,
        workspace,
        cwd: h.cwd || '',
        live: Boolean(rec.live),
        state,
        priority,
        running_ms: runInfo ? Math.max(0, now - runInfo.startedAt) : 0,
        last_done_ms: doneInfo?.durationMs || 0,
        last_done_at: doneInfo?.finishedAt || null,
        error_msg: doneInfo?.errored ? (doneInfo.errorMsg || '') : '',
        pending: pending ? {
          kind: pending.kind,
          tool_name: pending.toolName,
          summary: pending.summary,
          wait_ms: Math.max(0, now - pending.since),
        } : null,
        goal,
        context_pct: contextPct,
        pressure_tokens: pressureTokens,
        context_window: contextWindow,
        running_jobs: runningJobs,
        subagents: subagentCountByParent.get(sid) || 0,
        updated_at: lastPromptAt || doneInfo?.finishedAt || h.createdAt || now,
        created_at: h.createdAt || now,
      });
    }

    sessionItems.sort((a, b) => (b.priority - a.priority) || (b.updated_at - a.updated_at));
    const cappedSessions = sessionItems.slice(0, 14);

    // Scheduled tasks from ctx.schedule
    let schedules = [];
    try {
      if (scheduleSvc?.catalog) {
        const cat = await scheduleSvc.catalog();
        schedules = (Array.isArray(cat) ? cat : []).slice(0, 12).map((t) => ({
          id: t.id,
          title: t.title || '定时任务',
          kind: t.kind,
          status: t.status,
          scheduled_at: t.scheduledAt || null,
          execution_active: Boolean(t.executionActive),
          last_delivered_at: t.lastDelivery?.deliveredAt || null,
          target_session_id: t.lastDelivery?.targetSessionId || (t.target?.kind !== 'new' ? t.target?.sessionId : null) || null,
        }));
      }
    } catch {}

    const activeSchedules = schedules.filter((s) => s.status === 'active');
    const rules = this.getRules();
    const barkDevices = this.store.listBarkDevicesSafe();
    const dnd = this.store.getDnd();
    const app = this.store.getApp(BUILTIN_WATCH_APP_ID);

    return {
      now,
      app_id: BUILTIN_WATCH_APP_ID,
      app_url: app?.local_url || '',
      dsh_url: this.getDshWebUrl(),
      tagline: WATCH_TAGLINE,
      wait_notify_delay_ms: WAIT_NOTIFY_DELAY_MS,
      test_auto_read_ms: TEST_NOTIFICATION_AUTO_READ_MS,
      summary: {
        waiting_count: pendingList.length,
        running_count: runningCount,
        live_session_count: cappedSessions.filter((s) => s.live).length,
        total_session_count: topRecords.length,
        active_goal_count: activeGoalCount,
        running_job_count: totalRunningJobs,
        active_schedule_count: activeSchedules.length,
        total_schedule_count: schedules.length,
        next_schedule: activeSchedules[0] || null,
        unread_notifications: this.store.getUnreadCount(),
      },
      pending: pendingList,
      sessions: cappedSessions,
      schedules,
      timeline: this.timeline.slice(0, 20),
      rules,
      channels: {
        bark_count: barkDevices.length,
        dnd_enabled: Boolean(dnd?.enabled),
        muted_until: app?.muted_until ?? null,
      },
    };
  }

  dispose() {
    for (const t of this.timers) clearTimeout(t);
    this.timers.clear();
    for (const d of this.disposers) {
      try { d(); } catch {}
    }
    this.disposers = [];
    this.runningMap.clear();
    this.pendingMap.clear();
    this.liveJobsMap.clear();
  }
}
