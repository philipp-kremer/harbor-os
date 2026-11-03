import type { ReactNode } from "react";
import { anbindungen, type Status, type Zustaende } from "../../domain/anbindungen.ts";
import { WORKSPACE_LABELS } from "../heute.ts";
import { Shell } from "../shell/Shell.tsx";
import s from "./AnbindungenSeite.module.scss";

// Vorschau mit Beispielzuständen, standardmäßig aus.
const VORSCHAU = process.env.NEXT_PUBLIC_ANBINDUNGEN_VORSCHAU === "1";
const BEISPIEL: Zustaende = { google: { token: true }, github: { token: true }, hevy: { token: true } };

const PUNKT: Record<Status, string> = {
  "nicht verbunden": s.aus,
  "wartet auf Token": s.wartet,
  "wartet auf Erlaubnis": s.wartet,
  "wartet auf Erlaubnis des Arbeitgebers": s.wartet,
  verbunden: s.ok,
};

type Props = { topbar: ReactNode; explorer: ReactNode };

// Übersicht der Quellen (#6, #8, #58). Der Status kommt aus `anbindungen`, die Seite liest selbst nichts.
// shortcut: Echte Zustände (Token auf dem Server, erteilte Erlaubnis) kommen mit der Anbindungslogik, bis dahin ist alles leer.
export function AnbindungenSeite({ topbar, explorer }: Props) {
  const liste = anbindungen(VORSCHAU ? BEISPIEL : {});
  const verbunden = liste.filter((a) => a.status === "verbunden").length;
  return (
    <Shell
      topbar={topbar}
      explorer={explorer}
      main={
        <section className={s.panel} aria-labelledby="an-h">
          <h2 id="an-h">Anbindungen <span>{verbunden} von {liste.length} verbunden</span></h2>
          {VORSCHAU && <p className={s.example}>Beispieldaten: keine echten Verbindungen</p>}
          <ul className={s.liste} aria-label="Quellen">
            {liste.map((a) => (
              <li key={a.id}>
                <div className={s.kopf}>
                  <b>{a.name}</b>
                  <span className={s.status}><i className={PUNKT[a.status]} aria-hidden="true" />{a.status}</span>
                </div>
                <p className={s.ws}>{a.workspaces.map((w) => <span key={w}>{WORKSPACE_LABELS[w]}</span>)}</p>
                <p className={s.fehlt}>{a.fehlt}</p>
              </li>
            ))}
          </ul>
        </section>
      }
      side={
        <section className={s.panel} aria-labelledby="an-side-h">
          <h2 id="an-side-h">Sicherheit</h2>
          <div className={s.empty}>
            <b>Zugänge bleiben auf dem Server.</b>
            <small>Tokens erreichen nie den Browser. Lesen ist frei, Schreiben nur nach Bestätigung, Senden und Löschen nie automatisch.</small>
          </div>
        </section>
      }
    />
  );
}
