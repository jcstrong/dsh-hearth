// The pieces the settings pages are built from, on the design of Hearth's settings/parts.tsx:
// a section title, a card's title row, a switch. Each is one rule of settings.css (bundled verbatim),
// so these pages read as the structure they draw. They differ from the original only in depending on
// this plugin's store instead of Hearth's.

import type { ReactNode } from 'react';
import { ChevronIcon, CloseIcon } from './icons';

/** The title of a section, with a note or a control at its right. */
export function SectionHead({ title, right, meta }: { title: ReactNode; right?: ReactNode; meta?: ReactNode }) {
  return (
    <div className="st-sec-hd">
      <h3>{title}</h3>
      {right !== undefined ? <div className="st-rt">{right}</div> : meta !== undefined ? <span className="st-m">{meta}</span> : null}
    </div>
  );
}

/** What stands at the right end of a title row: a status, a switch, buttons. */
export function LeadRight({ children }: { children: ReactNode }) {
  return <div className="st-vv">{children}</div>;
}

/**
 * The title row of a card: an icon, a name with its badge and a line under it, and what can be done
 * there. `plain` draws the icon as it is, without the plate under it: for an icon that is a picture
 * of its own, such as an app's. `end` keeps what can be done beside the text at the row's right end.
 */
export function Lead({
  icon,
  title,
  pill,
  desc,
  right,
  plain,
  end,
}: {
  icon: ReactNode;
  title: ReactNode;
  pill?: ReactNode;
  desc?: ReactNode;
  right?: ReactNode;
  plain?: boolean;
  end?: boolean;
}) {
  return (
    <div className={end ? 'st-lead end' : right !== undefined ? 'st-lead' : 'st-lead noact'}>
      <span className={plain ? 'st-ic28 plain' : 'st-ic28'}>{icon}</span>
      <div className="st-tx">
        <div className="st-tt">
          <span className="st-nm">{title}</span>
          {pill}
        </div>
        {desc !== undefined && <div className="st-ds">{desc}</div>}
      </div>
      {right}
    </div>
  );
}

/** A row under a card's title row that belongs to it, such as a device. */
export function SubRow({ title, pill, desc, right }: { title: ReactNode; pill?: ReactNode; desc?: ReactNode; right?: ReactNode }) {
  return (
    <div className="st-dev">
      <div className="st-tx">
        <div className="st-tt">
          <span className="st-nm">{title}</span>
          {pill}
        </div>
        {desc !== undefined && <div className="st-ds">{desc}</div>}
      </div>
      {right}
    </div>
  );
}

/** A switch. The label names what it switches for screen readers. */
export function Toggle({ on, label, disabled, onToggle }: { on: boolean; label: string; disabled?: boolean; onToggle: () => void }) {
  return <button type="button" className="st-tgl" role="switch" aria-checked={on} aria-label={label} disabled={disabled} onClick={onToggle} />;
}

/** The sentence under a card that says what it is for. */
export function Footnote({ children }: { children: ReactNode }) {
  return <p className="st-fn">{children}</p>;
}

export { ChevronIcon, CloseIcon };
