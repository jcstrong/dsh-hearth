import React, { useState } from 'react';
import { addSpacer, appKey, newSpacerKey } from '../../../hearth/web/src/grid/order';
import { hearthApi } from './api';
import { CloseIcon } from './icons';
import { AppearanceForm } from './SettingsModal';
import {
  CREATE_APP_PROMPT,
  getHearthState,
  patchHearthState,
  pushEditDraft,
  refreshBoot,
  showToast,
  useHearthStore,
} from './store';
import type { CardSize, LayoutItem } from './types';

const SIZES: Array<{ id: CardSize; label: string }> = [
  { id: 'icon', label: '图标' },
  { id: 's', label: 'S' },
  { id: 'm', label: 'M' },
  { id: 'l', label: 'L' },
  { id: 'xl', label: 'XL' },
];

export function EditDrawers({ onStartAgentSession }: { onStartAgentSession: (prompt: string) => void }) {
  const editing = useHearthStore((s) => s.editing);
  const sidePanel = useHearthStore((s) => s.sidePanel);
  if (!editing || !sidePanel) return null;

  const close = () => patchHearthState({ sidePanel: null });

  return (
    <aside className="drawer" role="complementary" aria-label={sidePanel === 'add' ? '添加应用' : '外观'}>
      <div className="dr-head">
        <span className="dr-title">{sidePanel === 'add' ? '添加应用' : '外观'}</span>
        <button type="button" className="dr-close" aria-label="关闭面板" onClick={close}>
          <CloseIcon />
        </button>
      </div>
      <div className="dr-body">
        {sidePanel === 'add' ? (
          <AddAppDrawerBody onStartAgentSession={onStartAgentSession} />
        ) : (
          <AppearanceForm />
        )}
      </div>
    </aside>
  );
}

function AddAppDrawerBody({ onStartAgentSession }: { onStartAgentSession: (prompt: string) => void }) {
  const apps = useHearthStore((s) => s.apps);
  const remote = useHearthStore((s) => s.remote);
  const editDraft = useHearthStore((s) => s.editDraft) ?? [];

  const [tab, setTab] = useState<'link' | 'static'>('link');
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [desc, setDesc] = useState('');
  const [workdir, setWorkdir] = useState('');
  const [size, setSize] = useState<CardSize>('icon');
  const [html, setHtml] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const placedAppIds = new Set(editDraft.filter((it) => it.kind === 'app' && it.app_id).map((it) => it.app_id!));
  const hiddenApps = apps.filter((a) => !placedAppIds.has(a.id));
  const canRestoreBuiltinWatch = remote.mode === 'local' && !apps.some((a) => a.id === 'dsh-watch');

  const restoreBuiltinWatch = async () => {
    setSubmitting(true);
    try {
      const res = await hearthApi.restoreBuiltinWatch();
      await refreshBoot();
      if (res.app) appendAppToDraft(res.app.id, res.app.size);
      showToast('已恢复开箱内置应用「Agent 值守」');
    } catch (err) {
      showToast(`恢复失败：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setSubmitting(false);
    }
  };

  const appendAppToDraft = (appId: string, cardSize: CardSize) => {
    const cur = getHearthState().editDraft ?? [];
    const baseKey = appKey(appId);
    let key = baseKey;
    let n = 2;
    while (cur.some((it) => it.key === key)) key = `${baseKey}#${n++}`;
    pushEditDraft([...cur, { key, kind: 'app', app_id: appId, size: cardSize }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'link') {
      if (!url.trim()) {
        showToast('请填写网页地址（URL）');
        return;
      }
      setSubmitting(true);
      try {
        const res = await hearthApi.addLinkApp({
          name: name.trim(),
          url: url.trim(),
          description: desc.trim(),
          workdir: workdir.trim(),
          size,
        });
        await refreshBoot();
        appendAppToDraft(res.app.id, res.app.size);
        setName('');
        setUrl('');
        setDesc('');
        setWorkdir('');
        showToast(`已添加「${res.app.name}」到主屏`);
      } catch (err) {
        showToast(`添加失败：${err instanceof Error ? err.message : String(err)}`);
      } finally {
        setSubmitting(false);
      }
    } else {
      if (!name.trim()) {
        showToast('请填写网页名称');
        return;
      }
      setSubmitting(true);
      try {
        const res = await hearthApi.createApp({
          name: name.trim(),
          description: desc.trim(),
          workdir: workdir.trim(),
          size,
          html: html.trim() || undefined,
        });
        await refreshBoot();
        appendAppToDraft(res.app.id, res.app.size);
        setName('');
        setDesc('');
        setWorkdir('');
        setHtml('');
        showToast(`已创建托管网页「${res.app.name}」`);
      } catch (err) {
        showToast(`创建失败：${err instanceof Error ? err.message : String(err)}`);
      } finally {
        setSubmitting(false);
      }
    }
  };

  const insertSpacer = (spSize: 'icon' | 's') => {
    const cur = getHearthState().editDraft ?? [];
    const next = addSpacer(cur, newSpacerKey(), spSize, cur.length) as LayoutItem[];
    pushEditDraft(next);
    showToast(`已添加 ${spSize === 'icon' ? '1×1' : '2×2'} 留白块`);
  };

  return (
    <div>
      {/* Manual Add Webpage Form */}
      <section className="add-sec">
        <div className="add-h">手动添加网页</div>
        <div className="pn-seg" role="radiogroup" aria-label="添加方式" style={{ marginBottom: 10 }}>
          <button type="button" role="radio" aria-checked={tab === 'link'} onClick={() => setTab('link')}>
            本机 / 外部网址
          </button>
          <button type="button" role="radio" aria-checked={tab === 'static'} onClick={() => setTab('static')}>
            新建托管静态页
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <input
            className="st-inp"
            placeholder={tab === 'link' ? '网页名称（留空默认取域名）' : '网页名称（必填）'}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={80}
          />
          {tab === 'link' && (
            <input
              className="st-inp"
              placeholder="网址，如 http://127.0.0.1:8080 或 https://..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
          )}
          <input
            className="st-inp"
            placeholder="简短描述（可选）"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          />
          <input
            className="st-inp"
            placeholder="源码目录 workdir（可选，供 Agent 后续修改）"
            value={workdir}
            onChange={(e) => setWorkdir(e.target.value)}
          />
          {tab === 'static' && (
            <textarea
              className="st-inp"
              placeholder="初始 HTML（可选，留空生成默认页）"
              value={html}
              onChange={(e) => setHtml(e.target.value)}
            />
          )}
          <div style={{ marginTop: 2 }}>
            <div className="pn-label">初始尺寸</div>
            <div className="pn-seg" role="radiogroup" aria-label="初始尺寸">
              {SIZES.map((s) => (
                <button key={s.id} type="button" role="radio" aria-checked={size === s.id} onClick={() => setSize(s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
          <button type="submit" className="btn pri" disabled={submitting} style={{ justifyContent: 'center', marginTop: 4 }}>
            {submitting ? '正在添加…' : tab === 'link' ? '添加到主屏' : '创建并摆上主屏'}
          </button>
        </form>
      </section>

      {/* Ask Agent Shortcut */}
      <section className="add-sec" style={{ borderTop: '1px solid var(--line-2)', paddingTop: 12 }}>
        <div className="add-h">让 Agent 帮我开发</div>
        <p className="lib-hint" style={{ margin: '0 2px 8px' }}>
          直接唤起 DSH 对话，由 Agent 编写静态网页、挂接实时组件并摆上主屏。
        </p>
        <button
          type="button"
          className="btn"
          style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => onStartAgentSession(CREATE_APP_PROMPT)}
        >
          让 Agent 建网页 / 组件
        </button>
      </section>

      {canRestoreBuiltinWatch && (
        <section className="add-sec" style={{ borderTop: '1px solid var(--line-2)', paddingTop: 12 }}>
          <div className="add-h">开箱内置应用</div>
          <p className="lib-hint" style={{ margin: '0 2px 8px' }}>
            Agent 值守：盯紧在跑的 DSH 会话，只在等你审批或回复时提醒，处理完自动清除红点。
          </p>
          <button
            type="button"
            className="btn"
            disabled={submitting}
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => void restoreBuiltinWatch()}
          >
            恢复「Agent 值守」到主屏
          </button>
        </section>
      )}

      {/* Spacers for 2D free layout */}
      <section className="add-sec" style={{ borderTop: '1px solid var(--line-2)', paddingTop: 12 }}>
        <div className="add-h">留白占位块</div>
        <div className="lib-spacers">
          <button type="button" className="lib-item lib-sp" onClick={() => insertSpacer('icon')}>
            <span className="lib-sw lib-sw-1" aria-hidden="true" />
            <span className="lib-name">1×1 留白</span>
          </button>
          <button type="button" className="lib-item lib-sp" onClick={() => insertSpacer('s')}>
            <span className="lib-sw lib-sw-2" aria-hidden="true" />
            <span className="lib-name">2×2 留白</span>
          </button>
        </div>
      </section>

      {/* Hidden Apps */}
      {hiddenApps.length > 0 && (
        <section className="add-sec" style={{ borderTop: '1px solid var(--line-2)', paddingTop: 12 }}>
          <div className="add-h">
            <span>已移出主屏</span>
            <span className="cnt">{hiddenApps.length}</span>
          </div>
          <ul className="lib-list">
            {hiddenApps.map((a) => (
              <li key={a.id}>
                <button type="button" className="lib-item" onClick={() => appendAppToDraft(a.id, a.size)}>
                  <span className="lib-logo" style={{ background: 'var(--card-2)', fontSize: 11, fontWeight: 600 }}>
                    {a.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="lib-name">{a.name}</span>
                  <span className="lib-act">+ 放回</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Duplicate existing app as another card instance */}
      {apps.length > 0 && hiddenApps.length < apps.length && (
        <section className="add-sec" style={{ borderTop: '1px solid var(--line-2)', paddingTop: 12 }}>
          <div className="add-h">我的应用</div>
          <p className="lib-hint" style={{ margin: '0 2px 6px' }}>同一网页可同时放一个图标块和一张实时数据卡。</p>
          <ul className="lib-list">
            {apps.filter((a) => placedAppIds.has(a.id)).map((a) => (
              <li key={a.id}>
                <button type="button" className="lib-item" onClick={() => appendAppToDraft(a.id, 'icon')}>
                  <span className="lib-logo" style={{ background: 'var(--card-2)', fontSize: 11, fontWeight: 600 }}>
                    {a.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="lib-name">{a.name}</span>
                  <span className="lib-act">+ 副本</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
