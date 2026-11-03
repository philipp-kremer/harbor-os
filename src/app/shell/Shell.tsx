import type { ReactNode } from "react";
import s from "./Shell.module.scss";

type Props = { topbar: ReactNode; explorer: ReactNode; main: ReactNode; dock?: ReactNode; side: ReactNode };

// Rahmen des Studios (#61): Leiste oben, Explorer links, Mitte mit Hauptbereich und Dock, Seitenspalte rechts.
export function Shell({ topbar, explorer, main, dock, side }: Props) {
  return (
    <div className={s.app}>
      {topbar}
      <div className={s.body}>
        {explorer}
        <div className={dock ? s.center : `${s.center} ${s.solo}`}>
          <main className={s.main}>{main}</main>
          {dock && <div className={s.dock}>{dock}</div>}
        </div>
        <aside className={s.side} aria-label="Freigaben und Dienste">{side}</aside>
      </div>
    </div>
  );
}
