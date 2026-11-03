import s from "./TopBar.module.scss";

export function TopBar() {
  return (
    <header className={s.top}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="#121726" />
        <path d="M10 44 H54" stroke="#f3f5fa" strokeWidth="7" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="30" r="10" fill="#2f62f0" />
        <circle cx="32" cy="30" r="4" fill="#f3f5fa" />
      </svg>
      <div>
        <b>Harbor OS</b>
        <small>Noch ohne Daten</small>
      </div>
    </header>
  );
}
