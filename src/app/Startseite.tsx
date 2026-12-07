"use client";

import { useEffect, useState, type FormEvent } from "react";
import { type WorkspaceKind } from "../domain/workspace.ts";
import { addTodo, planToday, removeTodo, todosFor, toggleTodo, type Todo } from "../domain/todo.ts";
import { sitzungsBefehl, HINWEIS_GEKUERZT } from "../domain/chat.ts";
import { ereignisseFor, formatEreignis, type EreignisZeile } from "../domain/ereignisse.ts";
import { schrittLinie } from "../domain/schritte.ts";
import { freigabeKarten, type Handzeichen } from "../domain/freigabe-karte.ts";
import { freigeben, ablehnen } from "./freigabe-actions.ts";
import { WORKSPACE_LABELS, formatDate, greeting } from "./heute.ts";
import { hinzufuegen, abhaken, streichen } from "./todo-actions.ts";
import { Shell } from "./shell/Shell.tsx";
import { TopBar, type Ansicht } from "./shell/TopBar.tsx";
import { Explorer } from "./shell/Explorer.tsx";
import { GitHubSeite } from "./github/GitHubSeite.tsx";
import { AnbindungenSeite } from "./anbindungen/AnbindungenSeite.tsx";
import { journalSichtbar } from "../domain/journal.ts";
import { JournalPanel, WochenreflexionPanel } from "./journal/Journal.tsx";
import s from "./page.module.scss";

const SQUAD = ["Gold", "Blue", "Amber", "Coral", "Slate", "Violet", "Ivory"];

// Daten kommen von page.tsx (Server). Ohne Datenbank sind alle Listen leer.
export type Daten = { ereignisse: EreignisZeile[]; handzeichen: Handzeichen[]; todos: Todo[] };

export function Startseite({ ereignisse: EREIGNISSE, handzeichen: HANDZEICHEN, todos: anfang }: Daten) {
  const [workspace, setWorkspace] = useState<WorkspaceKind>("selbststaendig");
  // Die Ansicht liegt nur hier im Client, nicht in der URL.
  const [ansicht, setAnsicht] = useState<Ansicht>("heute");
  // Die Karten kommen aus der Datenbank. Freigeben und Ablehnen rufen Server Actions, die nur den Zustand setzen, nichts ausführen.
  const [handzeichen, setHandzeichen] = useState<Handzeichen[]>(HANDZEICHEN);
  const [freigabeFehler, setFreigabeFehler] = useState("");
  async function entscheiden(aktion: typeof freigeben, id: string) {
    const r = await aktion(workspace, id);
    if (r.ok === false) return setFreigabeFehler(r.fehler);
    setFreigabeFehler("");
    setHandzeichen(handzeichen.filter((h) => h.id !== id));
  }
  const [todos, setTodos] = useState<Todo[]>(anfang);
  const [text, setText] = useState("");
  const [fehler, setFehler] = useState("");
  // Uhrzeit erst im Browser setzen, sonst passt das Server-HTML nicht zur Zeitzone des Nutzers.
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);

  const list = todosFor(todos, workspace);
  const { plan, rest } = planToday(todos, workspace);
  const done = list.filter((t) => t.done);
  const label = WORKSPACE_LABELS[workspace];
  const karten = freigabeKarten(handzeichen, workspace);
  const wartend = karten.filter((k) => k.zustand === "wartet").length;
  const ereignisse = ereignisseFor(EREIGNISSE, workspace).map(formatEreignis);
  const agenten = SQUAD.filter((a) => EREIGNISSE.some((e) => e.workspace === workspace && e.agent === a));

  async function submit(e: FormEvent) {
    e.preventDefault();
    const r = await hinzufuegen(workspace, text);
    if (r.ok === false) return setFehler(r.fehler);
    setFehler("");
    setTodos(r.ok === true ? [...todos, r.wert] : addTodo(todos, workspace, text, crypto.randomUUID()));
    setText("");
  }

  async function aendern(aktion: typeof abhaken, wende: typeof toggleTodo, id: string) {
    const r = await aktion(workspace, id);
    if (r.ok === false) return setFehler(r.fehler);
    setFehler("");
    setTodos(wende(todos, workspace, id));
  }

  // shortcut: Der Chat ist noch nicht verbunden, der Befehl wird nur geprüft, nie ausgeführt (#13).
  const [frage, setFrage] = useState("");
  const [chatHinweis, setChatHinweis] = useState("");
  function frageSenden(e: FormEvent) {
    e.preventDefault();
    const r = sitzungsBefehl(workspace, frage);
    setChatHinweis(!r.ok ? r.fehler : `Der Chat ist noch nicht verbunden.${r.gekuerzt ? ` ${HINWEIS_GEKUERZT}` : ""}`);
  }

  const row = (t: Todo) => (
    <li key={t.id} className={t.done ? s.done : undefined}>
      <label>
        <span className="sr-only">{t.text} erledigt</span>
        <input type="checkbox" checked={t.done} onChange={() => aendern(abhaken, toggleTodo, t.id)} />
      </label>
      <span>{t.text}</span>
      <button type="button" aria-label={`Aufgabe streichen: ${t.text}`} onClick={() => aendern(streichen, removeTodo, t.id)}>×</button>
    </li>
  );

  const topbar = <TopBar ansicht={ansicht} onAnsicht={setAnsicht} />;
  const explorer = <Explorer workspace={workspace} onWorkspace={setWorkspace} />;
  if (ansicht === "github") return <GitHubSeite workspace={workspace} onWorkspace={setWorkspace} topbar={topbar} explorer={explorer} />;
  if (ansicht === "anbindungen") return <AnbindungenSeite topbar={topbar} explorer={explorer} />;

  return (
    <Shell
      topbar={topbar}
      explorer={explorer}
      main={
        <>
        <section className={s.hello} aria-live="polite">
          <p>{now ? formatDate(now) : "Heute"}</p>
          <h1>{now ? greeting(now.getHours()) : "Hallo."}</h1>
          {list.length === 0 && <p>Noch keine Aufgaben, keine Termine und keine Agenten. Fang mit einer Aufgabe an.</p>}
        </section>

          <section className={s.panel} aria-labelledby="todo-h">
            <h2 id="todo-h">
              Heute <span>{plan.length + rest.length} offen</span>
            </h2>
            <form className={s.add} onSubmit={submit}>
              <label htmlFor="todo-in" className="sr-only">Neue Aufgabe</label>
              <input id="todo-in" value={text} onChange={(e) => setText(e.target.value)} placeholder="Was muss heute passieren?" autoComplete="off" />
              <button className={s.btn} type="submit">Hinzufügen</button>
            </form>
            {fehler && <p role="alert">{fehler}</p>}
            {list.length === 0 ? (
              <div className={s.empty}>
                <b>Noch keine Aufgabe für heute.</b>
                <small>Schreib eine Aufgabe oben rein. Höchstens fünf Hauptaufgaben, der Rest wartet.</small>
              </div>
            ) : (
              <>
                <ul className={s.todos} aria-label="Plan für heute">{plan.map(row)}</ul>
                {rest.length > 0 && (
                  <>
                    <h3 className={s.sub}>Danach ({rest.length})</h3>
                    <ul className={s.todos} aria-label="Wartet">{rest.map(row)}</ul>
                  </>
                )}
                {done.length > 0 && (
                  <>
                    <h3 className={s.sub}>Erledigt ({done.length})</h3>
                    <ul className={s.todos} aria-label="Erledigt">{done.map(row)}</ul>
                  </>
                )}
              </>
            )}
          </section>
          {journalSichtbar(workspace) && <JournalPanel />}
        </>
      }
      dock={
        <>
            <section className={s.panel} aria-labelledby="ev-h">
              <h2 id="ev-h">Ereignisstrom <span>{ereignisse.length} Einträge</span></h2>
              {ereignisse.length === 0 ? (
                <div className={s.empty}>
                  <b>Noch keine Ereignisse.</b>
                  <small>Jede Aktion eines Agenten landet hier, neueste zuerst. Gib ein Ziel ein, dann arbeitet der Squad.</small>
                </div>
              ) : (
                <ol className={s.events} aria-label="Ereignisse">
                  {ereignisse.map((e) => (
                    <li key={e.id}>
                      <time>{e.zeit}</time>
                      <span>{WORKSPACE_LABELS[e.workspace]} · {e.agent} · {e.schritt} · {e.modell} · {e.kosten} · {e.ergebnis}</span>
                    </li>
                  ))}
                </ol>
              )}
            </section>

            <section className={`${s.panel} ${s.minor}`} aria-labelledby="steps-h">
              <h2 id="steps-h">Schrittleiste <span>{agenten.length} Agenten</span></h2>
              {agenten.length === 0 ? (
                <div className={s.empty}>
                  <b>Noch keine Schritte.</b>
                  <small>Issue, Branch, Commit, Push und Review je Agent erscheinen hier, sobald er arbeitet.</small>
                </div>
              ) : (
                <ul className={s.steps} aria-label="Schritte je Agent">
                  {agenten.map((a) => (
                    <li key={a}>
                      <b><i style={{ background: `var(--squad-${a.toLowerCase()})` }} aria-hidden="true" />{a}</b>
                      <ol>
                        {schrittLinie(EREIGNISSE, a, workspace).map((p) => (
                          <li key={p.schritt} className={p.ergebnis === null ? s.open : undefined}>{p.schritt}{p.ergebnis && p.ergebnis !== "ausgefuehrt" ? ` (${p.ergebnis})` : ""}</li>
                        ))}
                      </ol>
                    </li>
                  ))}
                </ul>
              )}
            </section>
            <section className={`${s.panel} ${s.minor}`} aria-labelledby="team-h">
              <h2 id="team-h">Agententeam <span>{label}</span></h2>
              <div className={s.empty}>
                <b>Noch kein Agent aktiv.</b>
                <small>Der Squad arbeitet, sobald ein Ziel da ist. Gib ein Ziel ein, zum Beispiel:</small>
                <code>Website-Relaunch für Kunde planen</code>
              </div>
            </section>

        </>
      }
      side={
        <>
            <section className={s.panel} aria-labelledby="appr-h">
              <h2 id="appr-h">Freigaben <span>{wartend} offen</span></h2>
              {freigabeFehler && <p role="alert">{freigabeFehler}</p>}
              {karten.length === 0 ? (
                <div className={s.empty}>
                  <b>Nichts wartet auf dich.</b>
                  <small>Schreibaktionen der Agenten erscheinen hier als Karten. Senden und Löschen bleiben immer gesperrt.</small>
                </div>
              ) : (
                <ul className={s.cards} aria-label="Wartende Aktionen">
                  {karten.map((k) => (
                    <li key={k.id} className={s.card}>
                      <b><i style={{ background: `var(--squad-${k.agent.toLowerCase()})` }} aria-hidden="true" />{k.agent}</b>
                      <p>{k.beschreibung}</p>
                      {k.zustand === "gesperrt" ? (
                        <small>Gesperrt: {k.actionKind === "senden" ? "Senden" : "Löschen"} passiert nie automatisch.</small>
                      ) : (
                        <div className={s.actions}>
                          <button className={s.btn} type="button" onClick={() => entscheiden(freigeben, k.id)}>Freigeben</button>
                          <button className={s.btn2} type="button" onClick={() => entscheiden(ablehnen, k.id)}>Ablehnen</button>
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className={s.panel} aria-labelledby="chat-h">
              <h2 id="chat-h">Frag den Assistenten <span>{label}</span></h2>
              <form className={s.add} onSubmit={frageSenden}>
                <label htmlFor="chat-in" className="sr-only">Frag den Assistenten</label>
                <input id="chat-in" value={frage} onChange={(e) => setFrage(e.target.value)} placeholder="Frag den Assistenten" autoComplete="off" />
                <button className={s.btn} type="submit">Senden</button>
              </form>
              {chatHinweis && <p role="status">{chatHinweis}</p>}
            </section>

            {/* shortcut: Die Stimmungswerte kommen mit der Journal-Anbindung, bis dahin leer. */}
            {journalSichtbar(workspace) && <WochenreflexionPanel stimmungen={[]} />}
            <section className={`${s.panel} ${s.minor}`} aria-labelledby="weather-h">
              <h2 id="weather-h">Wetter</h2>
              <div className={s.empty}>
                <b>Kein Ort festgelegt.</b>
                <small>Standort nur auf Wunsch. Sonst gilt der Standardort.</small>
              </div>
            </section>
            <section className={`${s.panel} ${s.minor}`} aria-labelledby="trip-h">
              <h2 id="trip-h">Nächste Reise</h2>
              <div className={s.empty}>
                <b>Keine Reise geplant.</b>
                <small>Eine Reise mit Datum zeigt den Countdown.</small>
              </div>
            </section>
            <section className={`${s.panel} ${s.minor}`} aria-labelledby="spruch-h">
              <h2 id="spruch-h">Spruch des Tages</h2>
              <div className={s.empty}>
                <b>Noch kein eigener Satz.</b>
                <small>Schreib einen Satz, der dir Mut macht, oder speichere ein Zitat mit Quelle. Abschaltbar.</small>
              </div>
            </section>
        </>
      }
    />
  );
}
