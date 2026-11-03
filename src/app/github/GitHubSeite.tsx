"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { WORKSPACE_KINDS, type WorkspaceKind } from "../../domain/workspace.ts";
import { abgleich, ausfuehren, bestaetigen, schreibvorschlaege, zustaendigkeit, type Aenderung, type Feld, type GitIssue, type Schreibvorschlag, type Wert } from "../../domain/github-sync.ts";
import { entscheiden, filtern, KEIN_FILTER, optionen, spalten, zaehlen, type Filter, type ZustFilter } from "../../domain/github-dashboard.ts";
import { QUELLEN, TESTDATEN_AN } from "../../github/testdaten.ts";
import { WORKSPACE_LABELS } from "../heute.ts";
import { Shell } from "../shell/Shell.tsx";
import s from "./GitHubSeite.module.scss";

const FELD: Record<Feld, string> = { titel: "Titel", status: "Status", zyklus: "Zyklus", tags: "Tags", zustaendig: "Zuständig (GitHub)" };
const STATUS = { offen: "Offen", geschlossen: "Geschlossen" } as const;
const ABGLEICH_MS = 5 * 60 * 1000;

const zeige = (w: Wert) => (Array.isArray(w) ? (w.length ? w.join(", ") : "–") : w === null ? "–" : w === "offen" || w === "geschlossen" ? STATUS[w] : String(w));

// Entscheidung zu einem Konflikt, nur in der Oberfläche. Eine Änderung ist gesetzt, wenn "Lokal behalten" gewählt wurde.
type Entscheidung = { nummer: number; feld: Feld; aenderung: Aenderung | null };

type Props = { workspace: WorkspaceKind; onWorkspace: (k: WorkspaceKind) => void; topbar: ReactNode; explorer: ReactNode };

export function GitHubSeite({ workspace, onWorkspace, topbar, explorer }: Props) {
  const quelle = QUELLEN[workspace] ?? null;
  const [entfernt, setEntfernt] = useState<GitIssue[] | null>(null);
  const [fehler, setFehler] = useState("");
  const [zeit, setZeit] = useState<Date | null>(null);
  const [filter, setFilter] = useState<Filter>(KEIN_FILTER);
  const [kanban, setKanban] = useState(false);
  const [entschieden, setEntschieden] = useState<Entscheidung[]>([]);
  // shortcut: Verworfene Vorschläge und Konfliktentscheidungen leben nur im Speicher der Seite. Mit der lokalen Ablage (#1) werden sie dort gespeichert.
  const [verworfen, setVerworfen] = useState<number[]>([]);
  const aktuell = useRef(quelle);
  aktuell.current = quelle;

  const laden = useCallback(async () => {
    if (!quelle) return;
    try {
      const e = await quelle.client.listIssues();
      if (aktuell.current !== quelle) return;
      setEntfernt(e);
      setFehler("");
      setZeit(new Date());
    } catch {
      if (aktuell.current === quelle) setFehler("Abruf bei GitHub ist fehlgeschlagen. Der letzte Stand bleibt stehen.");
    }
  }, [quelle]);

  // Beim Öffnen und bei jedem Workspace-Wechsel abfragen, danach alle 5 Minuten (Webhooks gehen im VPN nicht).
  useEffect(() => {
    setEntfernt(null);
    setFehler("");
    setFilter(KEIN_FILTER);
    setEntschieden([]);
    setVerworfen([]);
    void laden();
    const t = setInterval(() => void laden(), ABGLEICH_MS);
    return () => clearInterval(t);
  }, [laden]);

  const ab = quelle && entfernt ? abgleich(quelle.lokal, entfernt, quelle.stand) : null;
  const konflikte = (ab?.konflikte ?? []).filter((k) => !entschieden.some((e) => e.nummer === k.nummer && e.feld === k.feld));
  const vorschlaege = schreibvorschlaege([...(ab?.nachGitHub ?? []), ...entschieden.flatMap((e) => (e.aenderung ? [e.aenderung] : []))]).filter((v) => !verworfen.includes(v.nummer));

  async function bestaetigenKlick(v: Schreibvorschlag) {
    if (!quelle) return;
    try {
      const r = await ausfuehren(bestaetigen(v), (nummer, felder) => quelle.client.updateIssue(nummer, felder));
      if (r.zustand !== "ausgefuehrt") return;
      setEntschieden((l) => l.filter((e) => !(e.aenderung && e.nummer === v.nummer)));
      await laden();
    } catch {
      setFehler(`Schreiben nach GitHub ist fehlgeschlagen (Issue #${v.nummer}). Es wurde nichts bestätigt.`);
    }
  }

  const issues = entfernt ?? [];
  const squad = quelle?.squad ?? [];
  const treffer = filtern(issues, filter, squad);
  const z = zaehlen(issues, treffer);
  const opt = optionen(issues);
  const setF = (p: Partial<Filter>) => setFilter({ ...filter, ...p });
  const tagKlick = (t: string) => setF({ tags: filter.tags.includes(t) ? filter.tags.filter((x) => x !== t) : [...filter.tags, t] });

  const wer = (i: GitIssue) => {
    const l = zustaendigkeit(i, squad);
    return l.length === 0 ? <span className={s.muted}>niemand</span> : l.map((x) => (
      <span key={x.quelle + x.name} className={s.who}>
        {x.quelle === "squad" && <i style={{ background: `var(--squad-${x.name.toLowerCase()})` }} aria-hidden="true" />}
        {x.name}<span className={s.src}>{x.quelle === "github" ? "GitHub" : "Squad"}</span>
      </span>
    ));
  };
  const dot = (i: GitIssue) => <span className={s.st}><i className={i.status === "offen" ? s.offen : s.zu} aria-hidden="true" />{STATUS[i.status]}</span>;
  const tags = (i: GitIssue) => i.tags.map((t) => <span key={t} className={s.tag}>{t}</span>);

  const main = (
    <>
      <nav className={s.tabs} aria-label="Workspace">
        {WORKSPACE_KINDS.map((k) => (
          <button key={k} type="button" aria-pressed={k === workspace} onClick={() => onWorkspace(k)}>
            <b>{WORKSPACE_LABELS[k]}</b>
            <span className={QUELLEN[k] ? s.plug : `${s.plug} ${s.no}`}>{QUELLEN[k]?.bezeichnung ?? "Nicht verbunden"}</span>
          </button>
        ))}
      </nav>
      {TESTDATEN_AN && <p className={s.example}>Beispieldaten: keine echten Issues, keine Verbindung zu GitHub</p>}

      {!quelle ? (
        <section className={s.panel} aria-labelledby="gh-h">
          <h2 id="gh-h">GitHub <span>{WORKSPACE_LABELS[workspace]}</span></h2>
          <div className={s.empty}>
            <b>Nicht verbunden</b>
            <small>Für diesen Workspace ist kein GitHub-Token gesetzt. Lege das Token auf dem Server ab, dann erscheinen hier Issues, Zyklen und Tags.</small>
          </div>
        </section>
      ) : (
        <>
          <div className={s.filter} role="search" aria-label="Filter">
            <label className={s.suche}>
              <span className="sr-only">Issue suchen</span>
              <input type="search" value={filter.suche} onChange={(e) => setF({ suche: e.target.value })} placeholder="Issue suchen, z. B. Rechnung" autoComplete="off" />
            </label>
            <label className={s.sel}>
              <span className="sr-only">Zyklus</span>
              <select value={filter.zyklus} onChange={(e) => setF({ zyklus: e.target.value })}>
                <option value="">Alle Zyklen</option>
                {opt.zyklen.map((y) => <option key={y} value={y}>Zyklus {y}</option>)}
              </select>
            </label>
            <div className={s.chips} role="group" aria-label="Tags">
              {opt.tags.map((t) => <button key={t} type="button" aria-pressed={filter.tags.includes(t)} onClick={() => tagKlick(t)}>{t}</button>)}
            </div>
            <label className={s.sel}>
              <span className="sr-only">Zuständigkeit</span>
              <select value={filter.zustaendig} onChange={(e) => setF({ zustaendig: e.target.value as ZustFilter })}>
                <option value="alle">Alle Zuständigkeiten</option>
                <option value="github">GitHub-Assignee</option>
                <option value="squad">Squad-Agent</option>
                <option value="niemand">Niemand</option>
              </select>
            </label>
            <div className={s.seg} role="group" aria-label="Darstellung">
              <button type="button" aria-pressed={!kanban} onClick={() => setKanban(false)}>Liste</button>
              <button type="button" aria-pressed={kanban} onClick={() => setKanban(true)}>Kanban</button>
            </div>
          </div>

          <section className={s.panel} aria-labelledby="gh-h" aria-live="polite">
            <h2 id="gh-h">{WORKSPACE_LABELS[workspace]} <span>{entfernt ? `${z.treffer} von ${z.gesamt} Issues · ${z.offen} offen, ${z.geschlossen} geschlossen` : "Lädt"}</span></h2>
            {fehler && <p className={s.fehler} role="alert">{fehler}</p>}
            {!entfernt ? null : z.gesamt === 0 ? (
              <div className={s.empty}><b>Keine Issues.</b><small>Dieses Repo hat noch keine Issues.</small></div>
            ) : z.treffer === 0 ? (
              <div className={s.empty}><b>Keine Issues passen zu den Filtern.</b><small>Entferne einen Filter.</small></div>
            ) : kanban ? (
              <div className={s.kanban}>
                {(["offen", "geschlossen"] as const).map((st) => (
                  <section key={st} className={s.col} aria-label={STATUS[st]}>
                    <h3>{STATUS[st]} <span>{spalten(treffer)[st].length}</span></h3>
                    <ul>
                      {spalten(treffer)[st].map((i) => (
                        <li key={i.nummer} className={s.karte}>
                          <span className={s.nr}>#{i.nummer}{i.zyklus ? ` · ${i.zyklus}` : ""}</span>
                          <b>{i.titel}</b>
                          <div>{tags(i)}</div>
                          <div>{wer(i)}</div>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <table className={s.liste}>
                <thead><tr><th>Status</th><th>Nr</th><th>Titel</th><th>Zyklus</th><th>Tags</th><th>Zuständig</th></tr></thead>
                <tbody>
                  {treffer.map((i) => (
                    <tr key={i.nummer}>
                      <td>{dot(i)}</td>
                      <td className={s.nr}>#{i.nummer}</td>
                      <th scope="row">{i.titel}</th>
                      <td>{i.zyklus ?? "–"}</td>
                      <td>{tags(i)}</td>
                      <td>{wer(i)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      )}
    </>
  );

  const side = (
    <>
      <section className={`${s.band} ${s.konflikt}`} aria-labelledby="gk-h">
        <h2 id="gk-h">Konflikte <span>{konflikte.length ? `${konflikte.length} offen` : ""}</span></h2>
        {konflikte.length === 0 ? <div className={s.empty}><small>Keine Konflikte.</small></div> : (
          <ul>
            {konflikte.map((k) => (
              <li key={`${k.nummer}-${k.feld}`} className={s.item}>
                <b>#{k.nummer} · {FELD[k.feld]}</b>
                <span className={s.diff}>Lokal: {zeige(k.lokal)}</span>
                <span className={s.diff}>GitHub: {zeige(k.entfernt)}</span>
                <div className={s.btns}>
                  <button type="button" onClick={() => setEntschieden([...entschieden, { nummer: k.nummer, feld: k.feld, aenderung: entscheiden(k, "lokal") }])}>
                    Lokal behalten<span className="sr-only"> für #{k.nummer} {FELD[k.feld]}</span>
                  </button>
                  <button type="button" onClick={() => setEntschieden([...entschieden, { nummer: k.nummer, feld: k.feld, aenderung: entscheiden(k, "github") }])}>
                    GitHub übernehmen<span className="sr-only"> für #{k.nummer} {FELD[k.feld]}</span>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        {konflikte.length > 0 && <small className={s.hinweis}>„Lokal behalten“ legt die Änderung unten zur Bestätigung ab. Nichts geht ungefragt nach GitHub.</small>}
      </section>

      <section className={s.band} aria-labelledby="gv-h">
        <h2 id="gv-h">Änderungen auf Bestätigung <span>{vorschlaege.length ? `${vorschlaege.length} offen` : ""}</span></h2>
        {vorschlaege.length === 0 ? <div className={s.empty}><small>Nichts wartet auf dich.</small></div> : (
          <ul>
            {vorschlaege.map((v) => (
              <li key={v.nummer} className={s.item}>
                <b>#{v.nummer}</b>
                {v.aenderungen.map((a) => <span key={a.feld} className={s.diff}>{FELD[a.feld]}: {zeige(a.von)} → {zeige(a.nach)}</span>)}
                <small>Geht nach GitHub, sobald du bestätigst.</small>
                <div className={s.btns}>
                  <button type="button" onClick={() => setVerworfen([...verworfen, v.nummer])}>Verwerfen<span className="sr-only"> #{v.nummer}</span></button>
                  <button type="button" className={s.primary} onClick={() => void bestaetigenKlick(v)}>Bestätigen<span className="sr-only"> #{v.nummer}</span></button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className={s.band} aria-label="Abgleich">
        <div className={s.sync}>
          <span role="status">{!quelle ? "Nicht verbunden" : zeit ? `Zuletzt abgeglichen um ${zeit.toLocaleTimeString("de-DE", { hour: "2-digit", minute: "2-digit" })}` : "Noch nicht abgeglichen"}</span>
          <button type="button" disabled={!quelle} onClick={() => void laden()}>Jetzt abgleichen</button>
        </div>
      </section>
    </>
  );

  return <Shell topbar={topbar} explorer={explorer} main={main} side={side} />;
}
