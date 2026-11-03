"use client";

import { useState } from "react";
import { STIMMUNGEN, stimmungSchnitt } from "../../domain/journal.ts";
import s from "./Journal.module.scss";

// Journal (#46). Text und Stimmung bleiben im Zustand dieses Panels: nie in einer Liste, nie in Logs, nie im Panel eines anderen Workspace.
// Die Seite zeigt das Panel nur im Workspace Privat, beim Wechsel verschwindet es samt Text.
// shortcut: Speichern ist gesperrt, bis die Server Action der Journal-Anbindung existiert.
export function JournalPanel() {
  const [text, setText] = useState("");
  const [stimmung, setStimmung] = useState<number | null>(null);
  return (
    <section className={s.panel} aria-labelledby="journal-h">
      <h2 id="journal-h">Journal <span>Privat</span></h2>
      <p className={s.hinweis}>Verschlüsselt auf diesem Gerät, nur im Privatbereich.</p>
      <form onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="journal-in" className="sr-only">Journal-Eintrag</label>
        <textarea id="journal-in" value={text} onChange={(e) => setText(e.target.value)} rows={4} placeholder="Was beschäftigt dich heute?" autoComplete="off" />
        <div role="group" aria-label="Stimmung von 1 bis 5" className={s.stimmung}>
          {STIMMUNGEN.map((n) => (
            <button key={n} type="button" aria-pressed={stimmung === n} onClick={() => setStimmung(stimmung === n ? null : n)}>{n}</button>
          ))}
        </div>
        <button className={s.btn} type="submit" disabled aria-describedby="journal-gesperrt">Speichern</button>
        <small id="journal-gesperrt">Speicherung kommt mit der Journal-Anbindung.</small>
      </form>
    </section>
  );
}

// Nur Zahlen, ohne Deutung. Die Werte kommen später aus der Journal-Anbindung, bis dahin ist die Liste leer.
export function WochenreflexionPanel({ stimmungen }: { stimmungen: readonly number[] }) {
  const schnitt = stimmungSchnitt(stimmungen);
  return (
    <section className={`${s.panel} ${s.minor}`} aria-labelledby="woche-h">
      <h2 id="woche-h">Wochenreflexion <span>Privat</span></h2>
      {schnitt === null ? (
        <div className={s.empty}>
          <b>Noch keine Einträge.</b>
        </div>
      ) : (
        <dl className={s.zahlen}>
          <div><dt>Stimmung, Durchschnitt</dt><dd>{schnitt.toLocaleString("de-DE")}</dd></div>
          <div><dt>Einträge</dt><dd>{stimmungen.length}</dd></div>
        </dl>
      )}
    </section>
  );
}
