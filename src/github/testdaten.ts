import type { GitIssue, SquadZeile } from "../domain/github-sync.ts";
import type { WorkspaceKind } from "../domain/workspace.ts";
import { testdatenClient, type GithubClient } from "./client.ts";

// Testmodus (#8): Beispieldaten, kein Netz. Der Schalter ist aus, solange NEXT_PUBLIC_GITHUB_TESTDATEN nicht "1" ist.
// Ohne Schalter und ohne Token gibt es keine Quelle, die Ansicht zeigt "Nicht verbunden".
export const TESTDATEN_AN = process.env.NEXT_PUBLIC_GITHUB_TESTDATEN === "1";

export type Quelle = {
  readonly bezeichnung: string;
  readonly client: GithubClient;
  readonly lokal: readonly GitIssue[]; // lokaler Stand
  readonly stand: readonly GitIssue[]; // Stand beim letzten Abgleich
  readonly squad: readonly SquadZeile[]; // Squad-Agenten aus dem Aktionslog
};

const issue = (nummer: number, titel: string, zyklus: string | null, tags: string[], zustaendig: string[] = [], status: GitIssue["status"] = "offen"): GitIssue => ({ nummer, titel, status, zyklus, tags, zustaendig });

const STAND: GitIssue[] = [
  issue(41, "Projektvorlage für Kundenseiten", "KW45", ["feature"], ["beispiel-nutzer"]),
  issue(42, "Login-Fehler auf dem Handy", "KW45", ["bug"]),
  issue(43, "Angebot als PDF erzeugen", "KW45", ["feature"]),
  issue(44, "Rechnungsvorlage prüfen", "KW46", ["docs"]),
  issue(45, "Shop-Import fehlerhaft bei Umlauten", "KW46", ["bug"]),
  issue(46, "Übergabe-Dokument für Kunde", "KW45", ["docs"], ["beispiel-nutzer"]),
];

// 41 und 44 nur lokal geändert (Vorschlag), 46 nur auf GitHub geschlossen, 42 auf beiden Seiten anders betitelt (Konflikt).
const LOKAL = STAND.map((i) => (i.nummer === 41 ? { ...i, zyklus: "KW46" } : i.nummer === 44 ? { ...i, tags: ["docs", "bug"] } : i.nummer === 42 ? { ...i, titel: "Login-Fehler auf dem Handy beheben" } : i));
const ENTFERNT = STAND.map((i) => (i.nummer === 42 ? { ...i, titel: "Login schlägt auf dem Handy fehl" } : i.nummer === 46 ? { ...i, status: "geschlossen" as const } : i));

const SELBST: Quelle = {
  bezeichnung: "Testdaten",
  client: testdatenClient({ selbststaendig: ENTFERNT }, "selbststaendig"),
  lokal: LOKAL,
  stand: STAND,
  squad: [{ nummer: 42, agent: "Blue" }, { nummer: 43, agent: "Gold" }, { nummer: 45, agent: "Amber" }],
};

const PRIVAT_ISSUES = [issue(7, "Fitness-Tracker verbinden", "KW45", ["feature"]), issue(8, "Notizen-Export fehlt Datum", "KW46", ["bug"], ["beispiel-nutzer"])];
const PRIVAT: Quelle = { bezeichnung: "Testdaten", client: testdatenClient({ privat: PRIVAT_ISSUES }, "privat"), lokal: PRIVAT_ISSUES, stand: PRIVAT_ISSUES, squad: [] };

// Job hat im Testmodus bewusst keine Quelle: so bleibt der Zustand "Nicht verbunden" sichtbar.
export const QUELLEN: Partial<Record<WorkspaceKind, Quelle>> = TESTDATEN_AN ? { selbststaendig: SELBST, privat: PRIVAT } : {};
