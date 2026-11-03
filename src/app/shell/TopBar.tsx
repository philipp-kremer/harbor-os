import s from "./TopBar.module.scss";

export type Ansicht = "heute" | "github" | "anbindungen";
const ANSICHTEN: readonly [Ansicht, string][] = [["heute", "Heute"], ["github", "GitHub"], ["anbindungen", "Anbindungen"]];

type Props = { ansicht?: Ansicht; onAnsicht?: (a: Ansicht) => void };

export function TopBar({ ansicht = "heute", onAnsicht = () => {} }: Props) {
  return (
    <header className={s.top}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#121726" />
        <path d="M10 44 H54" stroke="#f3f5fa" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="30" r="10" fill="#2f62f0" />
        <circle cx="32" cy="30" r="4" fill="#f3f5fa" />
      </svg>
      <div className={s.name}>
        <b>Harbor OS</b>
        <small>Noch ohne Daten</small>
      </div>
      <nav className={s.nav} aria-label="Ansicht">
        {ANSICHTEN.map(([k, label]) => (
          <button key={k} type="button" aria-pressed={k === ansicht} onClick={() => onAnsicht(k)}>{label}</button>
        ))}
      </nav>
    </header>
  );
}
