import React, { useEffect, useRef, useState } from 'react';
import { BAND_ROWS_OPTIONS, CARDS, ICONS, MODES, NIGHT_HINT } from '../../../hearth/web/src/settings/look';
import { parseIntInRange } from '../../../hearth/web/src/panels/format';
import { hearthApi } from './api';
import {
  BellIcon,
  BellOffIcon,
  CloseIcon,
  CopyIcon,
  ExternalIcon,
  GearIcon,
  GlobeIcon,
  KeyIcon,
  MoonIcon,
  PageIcon,
  PhoneIcon,
  RefreshIcon,
  SendIcon,
  TilesIcon,
  TrashIcon,
} from './icons';
import { Footnote, Lead, LeadRight, SectionHead, SubRow, Toggle } from './parts';
import {
  enterEditMode,
  INSTALL_FORMAL_HEARTH_PROMPT,
  openAppExternal,
  patchHearthState,
  refreshBoot,
  showToast,
  useHearthStore,
} from './store';
import type { CardSize, DndWindow, HearthApp, HearthPalette, HearthThemeParams, LayoutMode, RemoteConnectionInfo } from './types';

const RADIUS = { min: 8, max: 32, presets: [12, 20, 28] };
const GAP = { min: 8, max: 24, presets: [12, 16, 20] };
const DEBOUNCE_MS = 300;

const SIZES: Array<{ id: CardSize; label: string }> = [
  { id: 'icon', label: '图标' },
  { id: 's', label: 'S' },
  { id: 'm', label: 'M' },
  { id: 'l', label: 'L' },
  { id: 'xl', label: 'XL' },
];

// Shared between Settings › 通用与外观 and the edit-mode「外观」side drawer — same layout and
// controls as Hearth's original panels/AppearancePanel.tsx (presets + debounced numeric field,
// server-computed swatches, NIGHT_HINT), minus the vertical-flow switch this plugin drops.
export function AppearanceForm() {
  const theme = useHearthStore((s) => s.theme);
  const [error, setError] = useState<string | null>(null);

  if (!theme) return <p className="pn-note">正在加载…</p>;
  const p = theme.params;
  const schemes = theme.palettes.filter((x) => x.kind === 'scheme');
  const neutrals = theme.palettes.filter((x) => x.kind === 'neutral');

  const send = async (patch: Partial<HearthThemeParams>) => {
    try {
      await hearthApi.updateTheme(patch);
      await refreshBoot();
      setError(null);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      showToast(`保存主题失败：${msg}`);
    }
  };

  return (
    <div className="pn-form">
      <div className="pn-field">
        <div className="pn-label">模式</div>
        <Seg
          label="模式"
          value={p.mode}
          options={MODES.map((m) => ({ value: m.value, label: m.value === 'system' ? '跟随 DSH' : m.label }))}
          onPick={(mode) => void send({ mode })}
        />
        <p className="st-note">{NIGHT_HINT}</p>
      </div>

      <div className="pn-field">
        <div className="pn-label">配色</div>
        <Swatches
          label="配色"
          value={p.scheme}
          options={schemes.map((x) => ({ value: x.id, label: x.name, palette: x }))}
          onPick={(scheme) => void send({ scheme })}
        />
      </div>

      <div className="pn-field">
        <div className="pn-label">中性色</div>
        <Swatches
          label="中性色"
          value={p.neutral}
          options={[
            { value: 'auto', label: '随方案' },
            ...neutrals.map((x) => ({ value: x.id, label: x.name, palette: x })),
          ]}
          onPick={(neutral) => void send({ neutral })}
        />
      </div>

      <div className="pn-field">
        <div className="pn-label">卡片</div>
        <Seg label="卡片" value={p.card} options={CARDS} onPick={(card) => void send({ card })} />
      </div>

      <div className="pn-field">
        <div className="pn-label">圆角</div>
        <div className="pn-row">
          <Seg
            label="圆角"
            value={String(p.radius)}
            options={RADIUS.presets.map((n) => ({ value: String(n), label: String(n) }))}
            onPick={(v) => void send({ radius: Number(v) })}
          />
          <NumberField label="圆角（像素）" value={p.radius} min={RADIUS.min} max={RADIUS.max} onCommit={(radius) => void send({ radius })} />
        </div>
      </div>

      <div className="pn-field">
        <div className="pn-label">间距</div>
        <div className="pn-row">
          <Seg
            label="间距"
            value={String(p.gap)}
            options={GAP.presets.map((n) => ({ value: String(n), label: String(n) }))}
            onPick={(v) => void send({ gap: Number(v) })}
          />
          <NumberField label="间距（像素）" value={p.gap} min={GAP.min} max={GAP.max} onCommit={(gap) => void send({ gap })} />
        </div>
      </div>

      <div className="pn-field">
        <div className="pn-label">图标</div>
        <Seg label="图标风格" value={p.icons} options={ICONS} onPick={(icons) => void send({ icons })} />
      </div>

      <div className="pn-field">
        <div className="pn-label">横向行数</div>
        <Seg
          label="横向行数"
          value={String(p.band_rows ?? 0)}
          options={BAND_ROWS_OPTIONS.map((o) => ({ value: String(o.value), label: o.label }))}
          onPick={(v) => void send({ band_rows: Number(v) })}
        />
        <p className="st-note">自适应按面板高度取 6 行或 4 行；已保存的卡片落在第 7–8 行时取 8 行。</p>
      </div>

      {error && (
        <div className="pn-error" role="alert">
          <b>{error}</b>
        </div>
      )}
    </div>
  );
}

function Seg<T extends string>({
  label,
  value,
  options,
  onPick,
}: {
  label: string;
  value: T;
  options: Array<{ value: T; label: string }>;
  onPick: (v: T) => void;
}) {
  return (
    <div className="pn-seg" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} onClick={() => onPick(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function Swatches({
  label,
  value,
  options,
  onPick,
}: {
  label: string;
  value: string;
  options: Array<{ value: string; label: string; palette?: HearthPalette }>;
  onPick: (v: string) => void;
}) {
  return (
    <div className="pn-sw" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} onClick={() => onPick(o.value)}>
          <i aria-hidden="true">
            {o.palette?.swatch ? (
              <>
                <b style={{ background: o.palette.swatch.light }} />
                <b style={{ background: o.palette.swatch.dark }} />
              </>
            ) : (
              <b className="pn-auto" />
            )}
          </i>
          {o.label}
        </button>
      ))}
    </div>
  );
}

function NumberField({
  label,
  value,
  min,
  max,
  onCommit,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onCommit: (n: number) => void;
}) {
  const [typed, setTyped] = useState<string | null>(null);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const commit = (text: string) => {
    window.clearTimeout(timer.current);
    const n = parseIntInRange(text, min, max);
    if (n !== null && n !== value) onCommit(n);
  };
  const invalid = typed !== null && typed.trim() !== '' && parseIntInRange(typed, min, max) === null;

  return (
    <label className="pn-num">
      <input
        type="number"
        inputMode="numeric"
        aria-label={label}
        aria-invalid={invalid || undefined}
        min={min}
        max={max}
        step={1}
        value={typed ?? String(value)}
        onChange={(e) => {
          const text = e.target.value;
          setTyped(text);
          window.clearTimeout(timer.current);
          timer.current = window.setTimeout(() => commit(text), DEBOUNCE_MS);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && typed !== null) commit(typed);
        }}
        onBlur={() => {
          if (typed !== null) commit(typed);
          setTyped(null);
        }}
      />
      <span className={invalid ? 'pn-range bad' : 'pn-range'}>
        {min}–{max}
      </span>
    </label>
  );
}

function SmallGlyph({ app }: { app: HearthApp }) {
  const g = app.glyph || { bgLight: '#E8EEF9', fgLight: '#2F6FEB', bgDark: '#23324D', fgDark: '#82B1FF' };
  const initials = (app.name || app.id).trim().slice(0, 2).toUpperCase();
  return (
    <div
      className="mg"
      style={{
        '--mg-bg-l': g.bgLight,
        '--mg-fg-l': g.fgLight,
        '--mg-bg-d': g.bgDark,
        '--mg-fg-d': g.fgDark,
      } as React.CSSProperties}
    >
      {initials}
    </div>
  );
}

export function SettingsModal({ onStartAgentSession }: { onStartAgentSession: (prompt: string) => void }) {
  const settingsPage = useHearthStore((s) => s.settingsPage);
  const apps = useHearthStore((s) => s.apps);
  const siteName = useHearthStore((s) => s.siteName);
  const barkDevices = useHearthStore((s) => s.barkDevices);
  const dnd = useHearthStore((s) => s.dnd);
  const localBaseUrl = useHearthStore((s) => s.localBaseUrl);
  const remote = useHearthStore((s) => s.remote);

  if (!settingsPage) return null;

  const close = () => patchHearthState({ settingsPage: null });
  const currentApp = settingsPage.kind === 'app' ? apps.find((a) => a.id === settingsPage.appId) || null : null;

  const pageTitle =
    settingsPage.kind === 'appearance'
      ? '通用'
      : settingsPage.kind === 'notify'
        ? '通知'
        : settingsPage.kind === 'connection'
          ? '连接正式版 Hearth'
          : currentApp
            ? currentApp.name
            : '网页不存在';

  return (
    <div className="st-scrim" role="presentation" onClick={close}>
      <div
        className="st"
        role="dialog"
        aria-modal="true"
        aria-label="DSH Hearth 设置"
        onClick={(e) => e.stopPropagation()}
      >
        <nav className="st-side" aria-label="设置分组">
          <div className="st-side-head">
            <h2>设置</h2>
          </div>
          <div className="st-grp">Hearth</div>
          <button
            type="button"
            className="st-nav"
            aria-current={settingsPage.kind === 'appearance' ? 'page' : undefined}
            onClick={() => patchHearthState({ settingsPage: { kind: 'appearance' } })}
          >
            <span className="st-ni"><GearIcon /></span>
            <span>通用与外观</span>
          </button>
          <button
            type="button"
            className="st-nav"
            aria-current={settingsPage.kind === 'notify' ? 'page' : undefined}
            onClick={() => patchHearthState({ settingsPage: { kind: 'notify' } })}
          >
            <span className="st-ni"><BellIcon /></span>
            <span>通知与 Bark</span>
          </button>
          <button
            type="button"
            className="st-nav"
            aria-current={settingsPage.kind === 'connection' ? 'page' : undefined}
            onClick={() => patchHearthState({ settingsPage: { kind: 'connection' } })}
          >
            <span className="st-ni"><GlobeIcon /></span>
            <span>连接正式版</span>
          </button>

          {apps.length > 0 && <div className="st-grp">已托管网页 ({apps.length})</div>}
          {apps.map((a) => (
            <button
              key={a.id}
              type="button"
              className="st-nav"
              aria-current={settingsPage.kind === 'app' && settingsPage.appId === a.id ? 'page' : undefined}
              onClick={() => patchHearthState({ settingsPage: { kind: 'app', appId: a.id } })}
            >
              <span className="st-ni">{a.kind === 'link' ? <GlobeIcon /> : <PageIcon />}</span>
              <span>{a.name}</span>
            </button>
          ))}
        </nav>

        <section className="st-main">
          <div className="st-head">
            <h2>{pageTitle}</h2>
            <button type="button" className="st-hbtn" aria-label="关闭设置" title="关闭" onClick={close}>
              <CloseIcon />
            </button>
          </div>
          <div className="st-body">
            {settingsPage.kind === 'appearance' && <GeneralSection siteName={siteName} />}
            {settingsPage.kind === 'notify' && (
              <NotifyBarkSection barkDevices={barkDevices} dnd={dnd} apps={apps} />
            )}
            {settingsPage.kind === 'connection' && (
              <ConnectionSection remote={remote} onStartAgentSession={onStartAgentSession} />
            )}
            {settingsPage.kind === 'app' && currentApp && (
              <AppSettingsSection
                app={currentApp}
                localBaseUrl={localBaseUrl}
                onStartAgentSession={onStartAgentSession}
                onDeleted={() => patchHearthState({ settingsPage: { kind: 'appearance' } })}
              />
            )}
            {settingsPage.kind === 'app' && !currentApp && (
              <div className="st-card">
                <div className="st-rowb">
                  <div className="st-tx">
                    <div className="st-tt"><span className="st-nm">该网页已被删除</span></div>
                  </div>
                  <button type="button" className="btn sm" onClick={() => patchHearthState({ settingsPage: { kind: 'appearance' } })}>
                    返回通用设置
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function GeneralSection({ siteName }: { siteName: string }) {
  const [nameInput, setNameInput] = useState(siteName);
  useEffect(() => setNameInput(siteName), [siteName]);
  // The name is the formal Hearth's while connected, and it caps the name at 40 characters.
  const connected = useHearthStore((s) => s.remote.mode === 'remote');

  const saveSiteName = async () => {
    const trimmed = nameInput.trim();
    if (!trimmed || trimmed === siteName) return;
    try {
      await hearthApi.updateSite({ name: trimmed });
      await refreshBoot();
      showToast('已保存');
    } catch (e) {
      showToast(`保存失败：${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const openSideAppearance = () => {
    patchHearthState({ settingsPage: null });
    enterEditMode('appearance');
  };

  return (
    <>
      <section>
        <SectionHead title="主屏" meta="失焦或回车保存" />
        <div className="st-card st-form">
          <div className="st-frow">
            <label htmlFor="hl-site-name">主屏名称</label>
            <div className="st-field">
              <input
                id="hl-site-name"
                className="st-inp"
                value={nameInput}
                maxLength={connected ? 40 : 48}
                onChange={(e) => setNameInput(e.target.value)}
                onBlur={() => void saveSiteName()}
                onKeyDown={(e) => { if (e.key === 'Enter') void saveSiteName(); }}
              />
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHead
          title="外观"
          right={
            <button type="button" className="btn sm" onClick={openSideAppearance}>
              在主屏旁实时调整
            </button>
          }
        />
        <div className="st-card" style={{ padding: '14px 16px' }}>
          <AppearanceForm />
        </div>
      </section>
    </>
  );
}

function NotifyBarkSection({
  barkDevices,
  dnd,
  apps,
}: {
  barkDevices: Array<{ name: string; server: string; key_hint: string }>;
  dnd: { enabled: boolean; windows: DndWindow[] };
  apps: HearthApp[];
}) {
  const [formOpen, setFormOpen] = useState(barkDevices.length === 0);
  const [devName, setDevName] = useState('');
  const [devKey, setDevKey] = useState('');
  const [devServer, setDevServer] = useState('https://api.day.app');
  const [busy, setBusy] = useState(false);

  const [newStart, setNewStart] = useState('00:30');
  const [newEnd, setNewEnd] = useState('07:30');

  const addBark = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!devName.trim() || !devKey.trim()) {
      showToast('请填写设备名称和 Bark Device Key');
      return;
    }
    setBusy(true);
    try {
      await hearthApi.addBarkDevice({ name: devName.trim(), key: devKey.trim(), server: devServer.trim() || 'https://api.day.app' });
      setDevName('');
      setDevKey('');
      setFormOpen(false);
      await refreshBoot();
      showToast('已添加 Bark 设备（密钥只写不读）');
    } catch (err) {
      showToast(`添加失败：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  const testBark = async (name?: string) => {
    setBusy(true);
    try {
      const results = name ? await hearthApi.testBarkOne(name) : await hearthApi.testBarkAll();
      if (results.length === 0) {
        showToast('请先添加至少一台 Bark 设备');
      } else {
        const failed = results.filter((r) => !r.ok);
        if (failed.length === 0) showToast(name ? `已发送到 ${name}` : `Bark 测试推送成功（${results.length} 台设备）`);
        else showToast(`发送失败：${failed.map((f) => `${f.device}: ${f.error}`).join('；')}`, 5000);
      }
    } catch (err) {
      showToast(`测试失败：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  const removeBark = async (name: string) => {
    try {
      await hearthApi.removeBarkDevice(name);
      await refreshBoot();
      showToast(`已移除 ${name}`);
    } catch (err) {
      showToast(`移除失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const saveDnd = async (next: { enabled: boolean; windows: DndWindow[] }) => {
    try {
      await hearthApi.setDnd(next);
      await refreshBoot();
    } catch (err) {
      showToast(`保存免打扰失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const addWindow = () => {
    if (!/^\d{2}:\d{2}$/.test(newStart) || !/^\d{2}:\d{2}$/.test(newEnd)) {
      showToast('请使用 HH:MM 格式');
      return;
    }
    void saveDnd({ enabled: dnd.enabled, windows: [...dnd.windows, { start: newStart, end: newEnd }] });
  };

  const removeWindow = (idx: number) => {
    void saveDnd({ enabled: dnd.enabled, windows: dnd.windows.filter((_, i) => i !== idx) });
  };

  const setMute = async (appId: string, hours: number | null) => {
    const until = hours === null ? null : hours === -1 ? 4102444800000 : Date.now() + hours * 3600 * 1000;
    try {
      await hearthApi.muteApp(appId, until);
      await refreshBoot();
    } catch (err) {
      showToast(`静音操作失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  return (
    <>
      <section>
        <SectionHead
          title="推送通道"
          right={
            barkDevices.length > 0 ? (
              <button type="button" className="btn sm" disabled={busy} onClick={() => void testBark()}>
                测试全部
              </button>
            ) : undefined
          }
        />
        <div className="st-card">
          <Lead
            icon={<PhoneIcon />}
            title="Bark"
            pill={barkDevices.length > 0 ? <span className="st-pill ok">{barkDevices.length} 台设备</span> : <span className="st-pill">未配置</span>}
            desc="通过官方 api.day.app 或自建 Bark 服务器推送到手机"
            right={
              <LeadRight>
                <button type="button" className="btn sm" aria-expanded={formOpen} onClick={() => setFormOpen((v) => !v)}>
                  {formOpen ? '收起' : '添加设备'}
                </button>
              </LeadRight>
            }
          />
          {barkDevices.map((d) => (
            <SubRow
              key={d.name}
              title={d.name}
              desc={`${d.server} · Key ${d.key_hint}`}
              right={
                <div className="st-row">
                  <button type="button" className="btn sm" disabled={busy} onClick={() => void testBark(d.name)}>
                    测试
                  </button>
                  <button type="button" className="btn sm danger" onClick={() => void removeBark(d.name)}>
                    移除
                  </button>
                </div>
              }
            />
          ))}
          {formOpen && (
            <form onSubmit={(e) => void addBark(e)} className="st-pform">
              <div className="st-fld">
                <label htmlFor="hl-bark-name">设备名称</label>
                <input id="hl-bark-name" className="st-inp" placeholder="例如：我的 iPhone" value={devName} onChange={(e) => setDevName(e.target.value)} />
              </div>
              <div className="st-fld">
                <label htmlFor="hl-bark-key">Device Key（只写不读）</label>
                <input id="hl-bark-key" className="st-inp" type="password" placeholder="粘贴 Bark Key" value={devKey} onChange={(e) => setDevKey(e.target.value)} />
              </div>
              <div className="st-fld st-wide">
                <label htmlFor="hl-bark-srv">服务器地址</label>
                <input id="hl-bark-srv" className="st-inp" placeholder="https://api.day.app" value={devServer} onChange={(e) => setDevServer(e.target.value)} />
              </div>
              <div className="st-actions">
                <button type="submit" className="btn pri" disabled={busy}>
                  保存设备
                </button>
              </div>
            </form>
          )}
        </div>
        <Footnote>所有网页发出的通知（非免打扰且未静音时）都会同时推往已配置的 Bark 设备。</Footnote>
      </section>

      <section>
        <SectionHead title="免打扰时段" />
        <div className="st-card">
          <Lead
            icon={<MoonIcon />}
            title="夜间或专注免打扰"
            desc="时段内通知照常记入站内中心与角标，但暂停 Bark 手机推送"
            end
            right={
              <LeadRight>
                <Toggle
                  on={dnd.enabled}
                  label="启用免打扰"
                  onToggle={() => void saveDnd({ ...dnd, enabled: !dnd.enabled })}
                />
              </LeadRight>
            }
          />
          <div className="st-sub">
            {dnd.windows.map((w, idx) => (
              <div key={`${w.start}-${w.end}-${idx}`} className="st-win">
                <span className="st-times">
                  <span className="st-code">{w.start}</span>
                  <span>至</span>
                  <span className="st-code">{w.end}</span>
                </span>
                <button type="button" className="st-ibtn" aria-label="删除时段" onClick={() => removeWindow(idx)}>
                  <TrashIcon />
                </button>
              </div>
            ))}
            <div className="st-win" style={{ marginTop: dnd.windows.length ? 12 : 0 }}>
              <input type="time" className="st-inp tin" aria-label="开始时间" value={newStart} onChange={(e) => setNewStart(e.target.value)} />
              <span className="st-times">至</span>
              <input type="time" className="st-inp tin" aria-label="结束时间" value={newEnd} onChange={(e) => setNewEnd(e.target.value)} />
              <button type="button" className="btn sm" onClick={addWindow}>
                添加时段
              </button>
            </div>
          </div>
        </div>
        <Footnote>支持跨午夜时段（如 23:00 至 07:30），最多 12 个时段。</Footnote>
      </section>

      {apps.length > 0 && (
        <section>
          <SectionHead title="按网页静音" meta={`${apps.length} 个网页`} />
          <div className="st-card">
            {apps.map((a) => {
              const muted = Boolean(a.muted_until && a.muted_until > Date.now());
              return (
                <Lead
                  key={a.id}
                  icon={muted ? <BellOffIcon /> : <SmallGlyph app={a} />}
                  plain={!muted}
                  title={a.name}
                  pill={muted ? <span className="st-pill warn">已静音</span> : undefined}
                  desc={muted ? '该网页的通知不触发 Bark 推送' : '正常推送'}
                  right={
                    <LeadRight>
                      {muted ? (
                        <button type="button" className="btn sm pri" onClick={() => void setMute(a.id, null)}>
                          取消静音
                        </button>
                      ) : (
                        <div className="st-row">
                          <button type="button" className="btn sm" onClick={() => void setMute(a.id, 1)}>1 小时</button>
                          <button type="button" className="btn sm" onClick={() => void setMute(a.id, 8)}>8 小时</button>
                          <button type="button" className="btn sm" onClick={() => void setMute(a.id, -1)}>永久</button>
                        </div>
                      )}
                    </LeadRight>
                  }
                />
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}

function AppSettingsSection({
  app: appProp,
  localBaseUrl,
  onStartAgentSession,
  onDeleted,
}: {
  app: HearthApp;
  localBaseUrl: string;
  onStartAgentSession: (prompt: string) => void;
  onDeleted: () => void;
}) {
  const remote = useHearthStore((s) => s.remote);
  // While connected, an app of the shared registry comes to the page with its full archive.
  const [full, setFull] = useState<HearthApp | null>(null);
  useEffect(() => {
    setFull(null);
    if (remote.mode !== 'remote' || appProp.origin !== 'formal') return;
    let alive = true;
    hearthApi.getApp(appProp.id).then((a) => { if (alive) setFull(a); }).catch(() => {});
    return () => { alive = false; };
  }, [appProp.id, remote.mode, appProp.updated_at]);
  const app = full || appProp;
  const shared = remote.mode === 'remote' && app.origin === 'formal' && !app.local_only;
  const [name, setName] = useState(app.name);
  const [description, setDescription] = useState(app.description);
  const [workdir, setWorkdir] = useState(app.workdir);
  const [size, setSize] = useState<CardSize>(app.size);
  const [notifyNote, setNotifyNote] = useState(app.notify_note);
  const [externalUrl, setExternalUrl] = useState(app.external_url || '');
  const [iconUrl, setIconUrl] = useState(app.icon_url || '');

  const [intFormOpen, setIntFormOpen] = useState(app.integrations.length === 0);
  const [intName, setIntName] = useState('');
  const [intBaseUrl, setIntBaseUrl] = useState('');
  const [intHeader, setIntHeader] = useState('Authorization');
  const [intPrefix, setIntPrefix] = useState('Bearer ');
  const [intSecret, setIntSecret] = useState('');

  // Only reset when switching to another app so refreshBoot never wipes the one-time rotated key
  const [freshNotifyKey, setFreshNotifyKey] = useState<string | null>(null);
  const [removingWidget, setRemovingWidget] = useState<string | null>(null);

  useEffect(() => {
    setName(app.name);
    setDescription(app.description);
    setWorkdir(app.workdir);
    setSize(app.size);
    setNotifyNote(app.notify_note);
    setExternalUrl(app.external_url || '');
    setIconUrl(app.icon_url || '');
    setFreshNotifyKey(null);
    setIntFormOpen(app.integrations.length === 0);
  }, [app.id]);

  const saveArchive = async () => {
    try {
      await hearthApi.updateApp(app.id, {
        name,
        description,
        workdir,
        size,
        notify_note: notifyNote,
        icon_url: iconUrl,
        ...(app.kind === 'link' ? { external_url: externalUrl } : {}),
      });
      await refreshBoot();
      showToast('网页档案已保存');
    } catch (e) {
      showToast(`保存失败：${e instanceof Error ? e.message : String(e)}`);
    }
  };

  const addIntegration = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!intName.trim()) {
      showToast('请填写数据源名称');
      return;
    }
    try {
      await hearthApi.saveIntegration(app.id, {
        name: intName.trim(),
        kind: 'api',
        base_url: intBaseUrl.trim(),
        auth_header: intHeader.trim() || 'Authorization',
        auth_prefix: intPrefix,
        secret: intSecret.trim() || undefined,
      });
      setIntName('');
      setIntBaseUrl('');
      setIntSecret('');
      setIntFormOpen(false);
      await refreshBoot();
      showToast('数据源已保存（密钥只写不读）');
    } catch (err) {
      showToast(`保存数据源失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const removeIntegration = async (iName: string) => {
    try {
      await hearthApi.deleteIntegration(app.id, iName);
      await refreshBoot();
      showToast(`已删除数据源「${iName}」`);
    } catch (err) {
      showToast(`删除失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const rotateKey = async () => {
    if (!window.confirm(shared
      ? '将在正式版上重新生成这个应用的通知密钥（旧密钥立即作废），插件会保存新密钥供 hearth_notify 使用。确定继续？'
      : '重新生成后旧的通知密钥将立即失效，确定继续？')) return;
    try {
      const res = await hearthApi.rotateNotifyKey(app.id);
      setFreshNotifyKey(res.notify_key);
      await refreshBoot();
      showToast(shared ? '已生成新的正式版通知密钥，插件已保存，请及时复制' : '已生成新通知密钥，请及时复制');
    } catch (err) {
      showToast(`轮换失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const testNotify = async () => {
    try {
      const r = await hearthApi.testAppNotify(app.id);
      if (r.suppressed_muted) showToast('已记入通知中心（该网页已静音，未推 Bark）');
      else if (r.suppressed_dnd) showToast('已记入通知中心（免打扰时段，未推 Bark）');
      else if (r.bark.length === 0) showToast('已记入通知中心（尚未配置 Bark 设备）');
      else {
        const bad = r.bark.filter((b) => !b.ok);
        showToast(bad.length === 0 ? `测试通知已发往 ${r.bark.length} 台 Bark 设备` : `Bark 发送失败：${bad[0].error}`, 4500);
      }
    } catch (err) {
      showToast(`测试通知失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const removeApp = async () => {
    if (!window.confirm(`确定删除「${app.name}」？此操作不可撤销。`)) return;
    try {
      await hearthApi.deleteApp(app.id);
      await refreshBoot();
      onDeleted();
      showToast(`已删除「${app.name}」`);
    } catch (err) {
      showToast(`删除失败：${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const copyText = async (text: string, okMsg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg);
    } catch {
      showToast('复制失败，请手动选中复制');
    }
  };

  return (
    <div className="st-page-app">
      {/* App hero header matching Hearth AppPage */}
      <div className="st-hero">
        <div className="st-app-ic">
          <SmallGlyph app={app} />
        </div>
        <div className="st-app-id">
          <div className="st-nm2">
            <b>{app.name}</b>
            <span className="st-pill">{app.kind === 'link' ? '网址链接' : '托管静态页'}</span>
          </div>
          <div className="st-meta">{app.local_url || app.id}</div>
        </div>
        <div className="st-hero-act">
          <button type="button" className="btn" onClick={() => openAppExternal(app)}>
            <ExternalIcon />
            打开
          </button>
        </div>
      </div>

      {/* 1. Archive */}
      <section>
        <SectionHead
          title="档案"
          right={
            <button type="button" className="btn sm pri" onClick={() => void saveArchive()}>
              保存档案
            </button>
          }
        />
        <div className="st-card st-form">
          <div className="st-frow">
            <label htmlFor="hl-app-name">名称</label>
            <div className="st-field">
              <input id="hl-app-name" className="st-inp" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          </div>
          {app.kind === 'link' && (
            <div className="st-frow">
              <label htmlFor="hl-app-url">网址</label>
              <div className="st-field">
                <input id="hl-app-url" className="st-inp" value={externalUrl} onChange={(e) => setExternalUrl(e.target.value)} placeholder="http://127.0.0.1:8080" />
              </div>
            </div>
          )}
          <div className="st-frow">
            <label htmlFor="hl-app-desc">描述</label>
            <div className="st-field">
              <input id="hl-app-desc" className="st-inp" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="简述该网页的用途" />
            </div>
          </div>
          <div className="st-frow">
            <label htmlFor="hl-app-icon">图标地址</label>
            <div className="st-field">
              <input id="hl-app-icon" className="st-inp" value={iconUrl} onChange={(e) => setIconUrl(e.target.value)} placeholder="https://...（PNG/JPG，用于卡片与 Bark 通知；留空默认 Hearth 图标）" />
            </div>
          </div>
          <div className="st-frow">
            <label htmlFor="hl-app-dir">源码目录</label>
            <div className="st-field">
              <input id="hl-app-dir" className="st-inp" value={workdir} onChange={(e) => setWorkdir(e.target.value)} placeholder="绝对路径，供 Agent 后续修改参考" />
            </div>
          </div>
          <div className="st-frow">
            <span className="st-lb">卡片尺寸</span>
            <div className="st-field">
              <div className="pn-seg" role="radiogroup" aria-label="卡片尺寸">
                {SIZES.map((s) => (
                  <button key={s.id} type="button" role="radio" aria-checked={size === s.id} onClick={() => setSize(s.id)}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="st-frow">
            <label htmlFor="hl-app-nnote">通知说明</label>
            <div className="st-field">
              <input id="hl-app-nnote" className="st-inp" value={notifyNote} onChange={(e) => setNotifyNote(e.target.value)} placeholder="例如：SSL 证书到期前 7 天提醒" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Data Sources (write-only secrets + read-only proxy) */}
      <section>
        <SectionHead
          title="数据源与只写密钥"
          right={
            <button type="button" className="btn sm" aria-expanded={intFormOpen} onClick={() => setIntFormOpen((v) => !v)}>
              {intFormOpen ? '收起' : '添加数据源'}
            </button>
          }
        />
        <div className="st-card">
          <Lead
            icon={<KeyIcon />}
            title="同源只读代理"
            pill={app.integrations.length > 0 ? <span className="st-pill ok">{app.integrations.length} 个来源</span> : undefined}
            desc="密钥写入后任何接口和 Agent 工具都无法读回明文；代理仅放行 GET / HEAD"
          />
          {app.integrations.map((it) => {
            // What a widget writes: a root-relative path of its own page, read through the DSH page
            // wherever the board is opened from. The loopback's address serves the shell alone.
            const proxyUrl = `/api/apps/${encodeURIComponent(app.id)}/integrations/${encodeURIComponent(it.name)}/proxy/`;
            return (
              <SubRow
                key={it.name}
                title={it.name}
                pill={it.key_set ? <span className="st-pill ok">密钥 {it.key_hint}</span> : <span className="st-pill">无密钥</span>}
                desc={`${it.base_url || '未填上游地址'} · Header ${it.auth_header} · 组件内代理前缀 ${proxyUrl}`}
                right={
                  <div className="st-row">
                    <button type="button" className="btn sm" onClick={() => void copyText(proxyUrl, '已复制组件内只读代理前缀')}>
                      <CopyIcon />
                      复制代理
                    </button>
                    <button type="button" className="btn sm danger" onClick={() => void removeIntegration(it.name)}>
                      删除
                    </button>
                  </div>
                }
              />
            );
          })}
          {intFormOpen && (
            <form onSubmit={(e) => void addIntegration(e)} className="st-pform">
              <div className="st-fld">
                <label htmlFor="hl-int-name">名称</label>
                <input id="hl-int-name" className="st-inp" placeholder="如 github" value={intName} onChange={(e) => setIntName(e.target.value)} />
              </div>
              <div className="st-fld">
                <label htmlFor="hl-int-url">上游 Base URL</label>
                <input id="hl-int-url" className="st-inp" placeholder="https://api.github.com" value={intBaseUrl} onChange={(e) => setIntBaseUrl(e.target.value)} />
              </div>
              <div className="st-fld">
                <label htmlFor="hl-int-hdr">认证头名称</label>
                <input id="hl-int-hdr" className="st-inp" value={intHeader} onChange={(e) => setIntHeader(e.target.value)} />
              </div>
              <div className="st-fld">
                <label htmlFor="hl-int-pfx">认证前缀</label>
                <input id="hl-int-pfx" className="st-inp" value={intPrefix} onChange={(e) => setIntPrefix(e.target.value)} />
              </div>
              <div className="st-fld st-wide">
                <label htmlFor="hl-int-sec">密钥（只写不读，留空则保留原密钥）</label>
                <input id="hl-int-sec" className="st-inp" type="password" placeholder="粘贴 API Key 或 Token" value={intSecret} onChange={(e) => setIntSecret(e.target.value)} />
              </div>
              <div className="st-actions">
                <button type="submit" className="btn pri">
                  保存数据源
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 3. Widgets */}
      <section>
        <SectionHead
          title="组件与快览"
          right={
            <button
              type="button"
              className="btn sm"
              onClick={() => {
                patchHearthState({ settingsPage: null });
                onStartAgentSession(`请先调用 hearth_task_open(app_id="${app.id}", task="widget")，为「${app.name}」制作或更新实时组件卡片。`);
              }}
            >
              让 Agent 做组件
            </button>
          }
        />
        <div className="st-card">
          {app.widgets.length === 0 ? (
            <Lead icon={<TilesIcon />} title="尚未配置组件" desc="点击右上角「让 Agent 做组件」即可生成模板卡或沙箱组件页" />
          ) : (
            app.widgets.map((w) => (
              <div key={w.name} className="st-widget-head st-ro">
                <span className="st-sz-badge">{w.as_preview ? '预览' : (w.sizes?.[0] || 'M').toUpperCase()}</span>
                <div className="st-sz-info">
                  <div className="st-sz-title">
                    <b>{w.name}</b>
                    <span className="st-grid-size">{w.source === 'template' ? '模板卡' : '沙箱组件页'}</span>
                  </div>
                  <span>{w.as_preview ? '空格快览专用交互页' : `支持尺寸：${(w.sizes || []).join(' / ').toUpperCase()}`}</span>
                </div>
                <button
                  type="button"
                  className="btn sm danger"
                  disabled={removingWidget === w.name}
                  onClick={async () => {
                    if (!window.confirm(`确定移除组件「${w.name}」？`)) return;
                    setRemovingWidget(w.name);
                    try {
                      await hearthApi.removeWidget(app.id, w.name);
                      await refreshBoot();
                      showToast(`已移除组件「${w.name}」`);
                    } catch (err) {
                      showToast(`移除组件失败：${err instanceof Error ? err.message : String(err)}`);
                    } finally {
                      setRemovingWidget(null);
                    }
                  }}
                >
                  移除
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 4. Notify key & test */}
      <section>
        <SectionHead title="通知接入" />
        <div className="st-card">
          <Lead
            icon={<BellIcon />}
            title={shared ? '正式版通知密钥' : '通知密钥'}
            pill={<span className="st-pill">{shared ? (app.formal_key_held ? '插件已持有' : '插件未持有') : (app.notify_key_hint || '已生成')}</span>}
            desc={shared
              ? `POST ${remote.url}/api/notify（Authorization: Bearer <notify_key>）${app.formal_key_held ? ' · hearth_notify 可直接发送' : ' · 点「重新生成」后 hearth_notify 才能发送'}`
              : `POST ${localBaseUrl}/api/notify（Authorization: Bearer <notify_key>）`}
            right={
              <LeadRight>
                <div className="st-row">
                  <button type="button" className="btn sm" onClick={() => void testNotify()}>
                    <SendIcon />
                    测试
                  </button>
                  <button type="button" className="btn sm" onClick={() => void rotateKey()}>
                    <RefreshIcon />
                    重新生成
                  </button>
                </div>
              </LeadRight>
            }
          />
          {freshNotifyKey && (
            <div className="st-sub pad">
              <div className="st-ds">新通知密钥（仅展示这一次，关闭后无法找回）：</div>
              <div className="st-key-new" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ flex: 1 }}>{freshNotifyKey}</span>
                <button type="button" className="btn sm pri" onClick={() => void copyText(freshNotifyKey, '已复制新通知密钥')}>
                  <CopyIcon />
                  复制
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 5. Danger zone */}
      <section>
        <SectionHead title="危险操作" />
        <div className="st-card">
          <div className="st-danger-zone">
            <div className="st-tx">
              <div className="st-tt"><span className="st-nm">删除此网页</span></div>
              <div className="st-ds">{shared ? '在正式版上删除这个应用，两边同时消失；它的数据源密钥和历史通知一并清除，无法撤销。' : '同时清除该网页的静态托管文件、数据源密钥和历史通知，无法撤销。'}</div>
            </div>
            <button type="button" className="btn danger" onClick={() => void removeApp()}>
              删除网页
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ConnectionSection({
  remote,
  onStartAgentSession,
}: {
  remote: RemoteConnectionInfo;
  onStartAgentSession: (prompt: string) => void;
}) {
  const [urlInput, setUrlInput] = useState(remote.url || '');
  const [busy, setBusy] = useState(false);
  const [probeMsg, setProbeMsg] = useState<string | null>(null);
  // What the first sync did, and the formal notify keys it brought back (shown this once).
  const [sync, setSync] = useState<NonNullable<Awaited<ReturnType<typeof hearthApi.connectRemote>>['sync']> | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setUrlInput(remote.url || '');
  }, [remote.url]);

  const isConnected = remote.mode === 'remote' && Boolean(remote.url);
  // null until the user answers the question asked after the first sync; the panel follows the
  // formal board meanwhile.
  const layoutMode: LayoutMode | null = remote.layout_mode ?? null;

  const pickLayoutMode = async (mode: LayoutMode) => {
    setBusy(true);
    try {
      await hearthApi.setLayoutMode(mode);
      await refreshBoot();
      showToast(mode === 'follow' ? '主屏布局已与正式版一致' : '已改用独立布局：以正式版当前布局为起点', 4500);
    } catch (err) {
      showToast(`切换布局模式失败：${err instanceof Error ? err.message : String(err)}`, 4500);
    } finally {
      setBusy(false);
    }
  };

  const testConn = async () => {
    if (!urlInput.trim()) {
      showToast('请先填写正式版 Hearth 地址');
      return;
    }
    setBusy(true);
    setProbeMsg(null);
    try {
      const info = await hearthApi.testConnection(urlInput.trim());
      setProbeMsg(`连接测试成功：${info.host_name}${info.version ? ` (${info.version})` : ''}`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setProbeMsg(`测试失败：${msg}`);
      showToast(`测试失败：${msg}`, 4000);
    } finally {
      setBusy(false);
    }
  };

  const connect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) {
      showToast('请填写正式版 Hearth 地址');
      return;
    }
    setBusy(true);
    setProbeMsg(null);
    try {
      const info = await hearthApi.connectRemote(urlInput.trim());
      setSync(info.sync || null);
      await refreshBoot();
      const pushed = info.sync?.pushed?.length || 0;
      const failed = info.sync?.failed?.length || 0;
      showToast(
        `已连接到正式版 Hearth（${info.host_name || info.url}）${pushed ? `，已上传 ${pushed} 个本机应用` : ''}${failed ? `，${failed} 项未完成` : ''}${info.layout_mode == null ? '；请选择主屏布局：与正式版一致，或独立布局' : ''}`,
        5000,
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      setProbeMsg(`连接失败：${msg}`);
      showToast(`连接失败：${msg}`, 4500);
    } finally {
      setBusy(false);
    }
  };

  const disconnect = async () => {
    setBusy(true);
    try {
      await hearthApi.disconnectRemote();
      setSync(null);
      await refreshBoot();
      setProbeMsg(null);
      showToast('已断开正式版连接，切回本机模式');
    } catch (err) {
      showToast(`断开失败：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setBusy(false);
    }
  };

  const importLayout = async () => {
    setBusy(true);
    try {
      await hearthApi.importFormalLayout();
      await refreshBoot();
      showToast('已以正式版当前的布局重新开始；之后两边的布局各自独立');
    } catch (err) {
      showToast(`复制布局失败：${err instanceof Error ? err.message : String(err)}`, 4500);
    } finally {
      setBusy(false);
    }
  };

  const copyKey = (key: string) =>
    navigator.clipboard.writeText(key).then(
      () => showToast('已复制'),
      () => showToast('复制失败，请手动选中复制'),
    );

  // A sync that ran in the background (on reconnect or at startup) is kept by the Host until dismissed.
  const report = sync || (dismissed ? null : remote.sync_report || null);
  const dismissReport = async () => {
    setDismissed(true);
    setSync(null);
    if (remote.sync_report) {
      await hearthApi.clearSyncReport().catch(() => {});
      await refreshBoot();
    }
  };

  return (
    <div className="st-stack">
      <section>
        <SectionHead title="运行模式" />
        <div className="st-card">
          <Lead
            icon={<GlobeIcon />}
            title={isConnected ? `已连接正式版 · ${remote.host_name || remote.url}${remote.stale ? '（离线，显示上次同步的内容，暂不能保存）' : ''}` : '当前为本机模式'}
            desc={
              isConnected
                ? `应用、主题、主屏名称、免打扰与 Bark 都是 ${remote.url}${remote.version ? `（v${remote.version}）` : ''} 上的那一份：两边的改动实时一致，只维护一套。通知走正式版的通知密钥。主屏布局默认也与正式版一致，可以在下面改为独立布局。`
                : '数据保存在本机 $DSH_HOME/hearth，随 DSH 启停。连接已有正式版后，本机应用会上传到正式版主屏的末尾（带上卡片尺寸、组件、预览与数据源），之后一切以正式版为准。'
            }
            right={
              isConnected ? (
                <LeadRight>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => window.open(remote.url, '_blank', 'noopener,noreferrer')}
                  >
                    <ExternalIcon />
                    打开正式版
                  </button>
                  <button type="button" className="btn sm danger" disabled={busy} onClick={() => void disconnect()}>
                    断开连接
                  </button>
                </LeadRight>
              ) : (
                <LeadRight>
                  <button
                    type="button"
                    className="btn sm"
                    onClick={() => {
                      patchHearthState({ settingsPage: null });
                      onStartAgentSession(INSTALL_FORMAL_HEARTH_PROMPT);
                    }}
                  >
                    让 Agent 安装正式版
                  </button>
                </LeadRight>
              )
            }
          />
        </div>
      </section>

      {isConnected && (
        <section>
          <SectionHead
            title="主屏布局"
            right={
              layoutMode === 'independent' ? (
                <button type="button" className="btn sm" disabled={busy} onClick={() => void importLayout()}>
                  从正式版重新复制
                </button>
              ) : undefined
            }
          />
          <div className="st-card">
            <Lead
              icon={<GlobeIcon />}
              title={layoutMode === null ? '同步完成，请选择：与正式版一致，还是独立布局？' : layoutMode === 'follow' ? '与正式版一致' : '独立布局'}
              desc={
                layoutMode === 'independent'
                  ? '这块面板自己排布：以正式版当时的布局为起点复制了一份，之后两边互不影响；应用、主题、主屏名称、免打扰与 Bark 仍是正式版的那一份。'
                  : '这块面板显示并编辑正式版的主屏：这边的排布与尺寸改动直接写回正式版，正式版那边的改动也实时出现在这里。「Agent 值守」是 DSH 专属卡片，只在这块面板上显示，排在最后。'
              }
            />
            <div className="st-sub pad">
              <Seg
                label="主屏布局"
                value={layoutMode ?? ''}
                options={[
                  { value: 'follow', label: '与正式版一致' },
                  { value: 'independent', label: '独立布局' },
                ]}
                onPick={(v) => void pickLayoutMode(v as LayoutMode)}
              />
              {layoutMode === null && (
                <div className="st-ds" style={{ marginTop: 8 }}>只需要回答这一次；回答之前，面板按与正式版一致运行。</div>
              )}
            </div>
          </div>
        </section>
      )}

      {isConnected && report && (
        <section>
          <SectionHead title="首次同步结果" />
          <div className="st-card">
            <div className="st-sub pad" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div className="st-ds">
                已上传 {report.pushed.length} 个 · 正式版已有同名的 {report.kept.length} 个（以正式版为准）· 未完成 {report.failed.length} 项
              </div>
              {report.failed.map((f) => (
                <div key={f.id} className="st-ds" style={{ color: 'var(--bad)' }}>
                  {f.id === '*' ? '全部' : f.id}：{f.reason}
                </div>
              ))}
              {report.keys.length > 0 && (
                <div className="st-ds">
                  正式版为上传的应用签发了新的通知密钥（插件原密钥已作废；新密钥仅展示这一次，插件自己留一份供 hearth_notify 使用）：
                  {report.keys.map((k) => (
                    <div key={k.id} className="st-key-new" style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
                      <span style={{ flex: 1 }}>{k.name}：{k.notify_key}</span>
                      <button type="button" className="btn sm pri" onClick={() => void copyKey(k.notify_key)}>
                        <CopyIcon />
                        复制
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <div>
                <button type="button" className="btn sm" onClick={() => void dismissReport()}>
                  知道了
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <SectionHead title="连接已有正式版 Hearth" />
        <div className="st-card">
          <form onSubmit={(e) => void connect(e)} className="st-sub pad" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="st-ds">
              填写另一台设备（或本机）上已运行的正式版 Hearth 地址，如局域网 <code>http://192.168.1.10:7700</code> 或 Tailscale <code>https://nas.tailnet.ts.net</code>。
            </div>
            <input
              className="st-in"
              placeholder="http://192.168.1.10:7700 或 https://host.tailnet.ts.net"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
            />
            {probeMsg && <div className="st-ds">{probeMsg}</div>}
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn sm" disabled={busy} onClick={() => void testConn()}>
                测试连接
              </button>
              <button type="submit" className="btn sm pri" disabled={busy}>
                {isConnected ? '更新并重新连接' : '连接正式版'}
              </button>
            </div>
          </form>
        </div>
        <Footnote>
          断开后切回本机模式：上传过的应用仍留在本机，正式版那边的不变；主屏布局、主题与设置回到连接前插件自己的那一份。
        </Footnote>
      </section>
    </div>
  );
}
