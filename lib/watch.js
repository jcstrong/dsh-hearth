// DSH Agent Watch ("Agent 值守") runtime observer & notification engine
// Hooks into DSH Cordis Host services & events (strictly read-only / non-blocking waterfall observers)
// and bridges live DSH state + alerts into DSH Hearth's widgets, Quick Look, Notification Center, and Bark.

import path from 'node:path';

export const BUILTIN_WATCH_APP_ID = 'dsh-watch';

export const DEFAULT_WATCH_RULES = {
  enabled: true,
  notify_approval: true,
  notify_question: true,
  notify_long_done: true,
  long_done_sec: 30,
  notify_error: true,
  notify_goal: true,
};

export function normalizeWatchRules(raw = {}) {
  const secRaw = Number(raw.long_done_sec);
  const long_done_sec = Number.isFinite(secRaw)
    ? Math.max(5, Math.min(3600, Math.round(secRaw)))
    : DEFAULT_WATCH_RULES.long_done_sec;
  return {
    enabled: raw.enabled !== undefined ? Boolean(raw.enabled) : DEFAULT_WATCH_RULES.enabled,
    notify_approval: raw.notify_approval !== undefined ? Boolean(raw.notify_approval) : DEFAULT_WATCH_RULES.notify_approval,
    notify_question: raw.notify_question !== undefined ? Boolean(raw.notify_question) : DEFAULT_WATCH_RULES.notify_question,
    notify_long_done: raw.notify_long_done !== undefined ? Boolean(raw.notify_long_done) : DEFAULT_WATCH_RULES.notify_long_done,
    long_done_sec,
    notify_error: raw.notify_error !== undefined ? Boolean(raw.notify_error) : DEFAULT_WATCH_RULES.notify_error,
    notify_goal: raw.notify_goal !== undefined ? Boolean(raw.notify_goal) : DEFAULT_WATCH_RULES.notify_goal,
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
    this.pendingMap = new Map(); // token -> { id, kind: 'approval'|'question', sessionId, summary, detail, since }
    this.recentDoneMap = new Map(); // sessionId -> { finishedAt, durationMs, errored }
    this.liveJobsMap = new Map(); // jobId -> JobView
    this.timeline = []; // newest-first max 40 items
    this.seqCounter = 0;
    this.lastTestAt = 0;
    this.titleCache = new Map(); // sessionId -> { title, ts }
    this.disposers = [];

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

  async notifyWatch({ title, body, level = 'active', dedupeKey = '', dedupeWindowSec = 120 }) {
    try {
      if (!this.isWatchAppInstalled()) return null;
      const rules = this.getRules();
      if (!rules.enabled) return null;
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
      });
    } catch {
      return null;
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
      body: '当 DSH 会话等你审批、提问或跑完长任务时，提醒会像这样即时送达站内中心与 Bark。',
      level: 'active',
      url: this.getDshWebUrl() || app?.local_url || '',
    });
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
    return out;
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
      const sid = req?.agent?.id || '';
      const token = `approval:${++this.seqCounter}`;
      const title = this.resolveSessionTitleSync(sid);
      const summary = summarizeApprovalReason(req);
      const toolName = req?.toolName ? String(req.toolName) : '操作';
      const entry = {
        id: token,
        kind: 'approval',
        sessionId: sid,
        sessionTitle: title,
        toolName,
        summary,
        since: Date.now(),
      };
      this.pendingMap.set(token, entry);
      this.pushTimeline({
        kind: 'approval',
        tone: 'warn',
        sessionId: sid,
        title: `等待审批 · ${title}`,
        detail: `${toolName}：${summary}`,
      });

      const rules = this.getRules();
      if (rules.enabled && rules.notify_approval) {
        void this.notifyWatch({
          title: `等你审批 · ${title}`,
          body: `${toolName}：${summary}`,
          level: 'timeSensitive',
          dedupeKey: `watch:approval:${sid}:${req?.callId || toolName}`,
          dedupeWindowSec: 60,
        });
      }

      try {
        const outcome = await next();
        return outcome;
      } finally {
        this.pendingMap.delete(token);
        this.onWatchEvent('watch.changed', { cleared: token });
      }
    }, { prepend: true });

    // 3. User-question observer (prepended waterfall — NEVER blocks or alters answer)
    safeOn('user-questions/request', async (request, next) => {
      const sid = request?.agent?.id || '';
      const token = `question:${++this.seqCounter}`;
      const title = this.resolveSessionTitleSync(sid);
      const summary = summarizeQuestion(request);
      const entry = {
        id: token,
        kind: 'question',
        sessionId: sid,
        sessionTitle: title,
        toolName: '提问',
        summary,
        since: Date.now(),
      };
      this.pendingMap.set(token, entry);
      this.pushTimeline({
        kind: 'question',
        tone: 'warn',
        sessionId: sid,
        title: `等待回复 · ${title}`,
        detail: summary,
      });

      const rules = this.getRules();
      if (rules.enabled && rules.notify_question) {
        void this.notifyWatch({
          title: `Agent 提问 · ${title}`,
          body: summary,
          level: 'timeSensitive',
          dedupeKey: `watch:question:${sid}:${request?.wait?.callId || summary.slice(0, 32)}`,
          dedupeWindowSec: 60,
        });
      }

      try {
        const answer = await next();
        return answer;
      } finally {
        this.pendingMap.delete(token);
        this.onWatchEvent('watch.changed', { cleared: token });
      }
    }, { prepend: true });

    // 4. Agent error observer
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
          title: `运行出错 · ${title}`,
          body: msg,
          level: 'error',
          dedupeKey: `watch:error:${sid}:${Math.floor(Date.now() / 30000)}`,
          dedupeWindowSec: 60,
        });
      }
    });

    // 5. Goal milestones (complete / blocked)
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

    const isSub = this.isSubagentSession(sessionId);
    const title = this.resolveSessionTitleSync(sessionId);
    const rules = this.getRules();

    if (!isSub && !justErrored && durationMs >= 5000) {
      this.pushTimeline({
        kind: 'done',
        tone: 'ok',
        sessionId,
        title: `会话完成 · ${title}`,
        detail: `本轮耗时 ${formatDurationShort(durationMs)}`,
      });
    }

    if (!isSub && !justErrored && rules.enabled && rules.notify_long_done && durationMs >= rules.long_done_sec * 1000) {
      void this.notifyWatch({
        title: `任务已完成 · ${title}`,
        body: `耗时 ${formatDurationShort(durationMs)}，可回 DSH 查看输出。`,
        level: 'active',
        dedupeKey: `watch:done:${sessionId}:${Math.floor(now / 15000)}`,
        dedupeWindowSec: 60,
      });
    } else {
      this.onWatchEvent('watch.changed', { sessionId, running: false });
    }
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
      tagline: '盯紧在跑的 DSH 会话与定时任务，等你审批、提问或跑完时第一时间推到通知中心与手机。',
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
    for (const d of this.disposers) {
      try { d(); } catch {}
    }
    this.disposers = [];
    this.runningMap.clear();
    this.pendingMap.clear();
    this.liveJobsMap.clear();
  }
}
