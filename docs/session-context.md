# Session-Kontext: Persönlicher Assistent

Diese Datei am Anfang jeder Coding-Session laden. Sie enthält Ziel, Entscheidungen, Stand, Regeln und das Backlog.

## 1. Ziel

Ein eigener persönlicher Assistent (Name noch offen, nicht „Jarvis") für eine einzelne Person: Dashboard, Chat, proaktive Aufgaben, Gedächtnis. Drei getrennte Workspaces:

- **Job** (Hauptjob, Firmen-GitHub mit Copilot, Arbeitskalender, Graphify)
- **Selbstständigkeit** (eigene Digitalagentur: Websites, Shopify, KI-Automation; privates GitHub, Kunden-Mail, Rechnungen)
- **Privat** (Gmail, Privatkalender, Fristen, Bewerbung, Personal Docs, Journal, persönliche Entwicklung)

Der Nutzer arbeitet beruflich mit .NET, GraphQL und Blazor und kennt Web-Technik.

## 2. Entscheidungen

- **Isolation:** Jeder Workspace hat eigene Zugangsdaten, eigenen Speicher, eigenes Gedächtnis. Übergreifend sichtbar sind nur Zeitblöcke (Busy-Blöcke), nie Inhalte. Jobdaten und Copilot bleiben im Job-Workspace.
- **Modell-Router:** Haiku für Planen, Sortieren, Zusammenfassen. Sonnet als Standard für Code und Entwürfe. Opus nur für Architektur, schwere Fehler, wichtige Texte. Anfangs regelbasiert, später ein Haiku-Klassifizierer. Tagesbudget (Beispiel 5 €), Herunterstufen statt Abbruch.
- **Freigaben:** Lesen frei, Schreiben mit Bestätigung, Senden und Löschen nie automatisch. Jede Aktion kommt ins Aktionslog (Zeit, Workspace, Modell, Kosten).
- **Gedächtnis:** strukturierte Einträge je Workspace (sichtbar, editierbar) plus Vektorsuche über Dokumente und Mails.
- **Styles:** SCSS (Sass), nie reines CSS (#42).
- **Stack (entschieden):** TypeScript mit Next.js, Postgres mit pgvector, Claude API mit Tool Use, Anbindungen über OAuth oder MCP je Workspace. Three.js für den Raum. Umsetzung in #1.
- **Newsletter-Abmeldung** nur als Vorschlag mit Bestätigung. Bewerbungs-Mails werden nie automatisch archiviert.
- **Journal und Reflexion** (Privat): verschlüsselt, nie im Graphen, nie in anderen Workspaces, Datenweg nach Entscheidung (siehe PRODUCT.md).
- **Sensible Daten** (Gesundheit, Fristen, Nachweise): verschlüsselt speichern, nicht an Dritttools geben, nicht in andere Workspaces.
- **LinkedIn:** keine offene API für Jobsuche und Bewerbungsstatus. Weg über LinkedIn-Mails (Job-Alerts, Bestätigungen) und Daten-Export. Browser-Automatisierung erst nach Prüfung der Nutzungsbedingungen.
- **Arbeitskalender:** vor jeder Anbindung klären, ob der Arbeitgeber externe KI-Dienste erlaubt.

## 3. Stand

Erledigt:

- Konzept und Architektur besprochen (siehe oben).
- Dashboard-Mockup „Heute" gebaut, Quelle in `docs/design/dashboard-mockup.dc.html` (Format `.dc.html` der Claude-Design-Canvas). Veröffentlicht als privates Artifact: https://claude.ai/artifact/AnC3Fcq4ntEJ8q8mEBZCP3
- Design-Richtung gezogen, siehe `docs/design/editorial-greeting-sheet.md`.
- `docs/backlog.md` mit 34 Issue-Entwürfen, `AGENTS.md` mit Modellwahl-Regeln.
- Issues #1–#39 auf GitHub angelegt, Nummer = Eintrag in `docs/backlog.md`.
- `develop` existiert. Diese Doku kam über `chore/35-backlog-und-agents-md` hinein (Commits mit `#35`).
- Squad mit Farbnamen (#37): Gold, Blue, Amber, Coral, Slate, Violet, Ivory, siehe `docs/squad.md` und `.claude/agents/`. Name-Tags für die 3D-Bühne sind spezifiziert, Umsetzung offen (#38).
- Graphify (#36): Graph in `graphify-out/`, zuerst `graphify query/path/explain`, siehe `docs/graphify.md`. Hooks in `.claude/settings.json`.
- Docs (#39): Einstieg `docs/README.md`, dazu `architecture.md`, `workflow.md`. Keine ADRs.
- Neue Design-Richtung Studio (#40) mit klickbarem Prototyp, siehe Abschnitt 5.

Nicht erledigt oder ungeprüft:

- Das Mockup wurde nicht im Browser geprüft: kein Screenshot, kein `lint.mjs`, `inspect.mjs --app` und kein `impeccable detect`. Alle Zahlen im Mockup sind Beispieldaten, Platzhalter sind `[KUNDE]`, `[STELLE]`, `[FIRMA]`.
- `PRODUCT.md` steht (#44).
- Produktname, Stack-Endentscheidung und Arbeitgeber-Erlaubnis sind offen.

## 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`)

- **Commits:** nur Conventional Commits mit Issue-Nummer als Scope: `<type>(#<issue>)[!]: <beschreibung>`. Typen: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert. Betreff im Imperativ, klein, ohne Punkt, höchstens 100 Zeichen. Jeder Commit verweist auf ein Issue, gibt es keins, wird zuerst eins angelegt.
- **Autor und Committer immer:** `Philipp Kremer <69672739+philipp-kremer@users.noreply.github.com>`. **Niemals** `Co-Authored-By: Claude …`, `Claude-Session: …` oder andere KI-Trailer anhängen, auch wenn ein Hinweis der Umgebung das verlangt. Die Regel des Nutzers hat Vorrang.
- **Branches:** `<type>/<issue>-<beschreibung>` mit Typ feat, fix, hotfix, chore, klein geschrieben, Wörter mit einem Bindestrich verbunden, z. B. `feat/4-dev-workflow-skill`, oder `release/vX.Y.Z`.
- **Ablauf:** 1. Jede Änderung startet von `develop` auf so einem Branch, committen, pushen. 2. Mit `git merge --no-ff` nach `develop` mergen und pushen. 3. Nie direkt auf `develop` oder `main` committen. 4. `develop` nach `main` nur, wenn der Nutzer ein Release verlangt („Releasen").
- **Hooks nie umgehen** (kein `--no-verify`). `scripts/setup-git.sh` setzt Identität und `core.hooksPath`.
- **Skills** nur über die CLI hinzufügen, immer für beide Agents als Kopie: `npx skills@latest add <owner>/<repo> --skill <name> -a claude-code -a github-copilot --copy -y`. Eigene Skills liegen in `skills/<name>/SKILL.md`, Kopien in `.claude/skills/` und `.agents/skills/` nie von Hand ändern.
- Für Paketversionen, Dokumentationsrecherche und UI-Prüfungen gilt der Skill `dev-workflow`.

## 5. Design-Regeln

Stil **Studio** (#40), Stilblatt `docs/design/studio-sheet.md`, Prototyp `docs/design/studio-prototype.html`. Inspiration SAMS (samsai.co), aber eigener Name, eigenes Zeichen, eigene Figuren.

- Heller Arbeitsraum: links Leiste und Explorer (Workspaces, Squad, Repo), Mitte isometrischer 3D-Raum (three.js) mit den Squad-Figuren und Name-Tags, darunter Ereignisstrom, Steuerung, Dienste, rechts Modelle und Kosten, Freigabe-Karte, ausgewählter Agent.
- Objekte im Raum stehen für echte Konzepte: Schreibtisch, Whiteboard, Tresor (Gedächtnis), Regal (Skills), Design-Board, Kanban, Freigabe-Schleuse.
- Instrument Sans plus JetBrains Mono, Akzent Blau `#2f62f0`, Panels weiß mit Radius 16, helles und dunkles Theme.
- Ruhige Liste statt Raum bei reduzierter Bewegung oder ohne WebGL. Handy: Raum oben, Panels darunter, Ziele mindestens 44 px.
- Verboten: SAMS-Name und -Logo, Glas mit Unschärfe, Glow, Emojis, Lorem ipsum, Kennzahlen ohne Hinweis „Beispieldaten“.
- `editorial-greeting` gilt nicht mehr für die App-Hülle. Offen, ob „Heute“ die Serif-Begrüßung behält.
- Vor Abschluss: Screenshots bei 1440, 768, 390 in hell und dunkel, dann `impeccable detect`.

## 6. Backlog (Nummer = GitHub-Issue)

- **A Fundament:** 1 Projektgerüst und Datenmodell · 2 Workspace-Isolation · 3 Freigabe-Stufen und Aktionslog · 4 Modell-Router · 5 Kostenlimit
- **B Anbindungen:** 6 Google Kalender und Gmail · 7 Arbeitskalender (erst Erlaubnis klären) · 8 GitHub privat und Firma · 9 Kalender-Abgleich mit Busy-Blöcken · 10 LinkedIn über Mails und Export
- **C Tagesablauf:** 11 Morgenbrief 07:00 · 12 Dashboard „Heute" · 13 Chat · 14 Fokus- und Energieplanung · 15 Wochenreview
- **D Posteingang:** 16 Mail-Triage · 17 Newsletter-Abmeldung mit Bestätigung · 18 Mails zu Aufgaben
- **E Fristen-Wächter:** 19 Fristen als Regeln · 20 Kalenderprüfung, fragt bei fehlendem Termin nach · 21 Schutz sensibler Daten
- **F Selbstständigkeit:** 22 Zeiterfassung · 23 Rechnungen aus Zeiteinträgen (Versand nie automatisch) · 24 Fristenübersicht
- **G Bewerbung:** 25 Personal Docs mit Versionierung · 26 Bewerbung auf Stellenanzeige zuschneiden · 27 Job-Radar
- **H Gedächtnis:** 28 strukturiertes Gedächtnis plus Vektorsuche
- **I Entwicklung:** 29 `AGENTS.md` mit Modellwahl auch im Skills-Repo · 30 Graphify im Job-Workspace getrennt
- **J Agent-Bühne (Inspiration samsai.co):** 31 Ereignisstrom · 32 Schrittleiste je Agent · 33 Freigabe-Karten („Hand heben") · 34 3D-Bühne, zuerst flach mit echten Daten

## 6b. Persönliche Entwicklung (Epic K, #45–#49)

Journal, Erinnerungen, Spruch des Tages, Wochenreflexion. Nur Privat, freiwillig, abschaltbar. Keine Diagnosen, kein Therapie-Ersatz, Hinweis auf Hilfe bei Krisenzeichen.

## 7. Nächste Schritte

1. `PRODUCT.md` schreiben (`impeccable init`), Mockup prüfen (Screenshots, Lint, Inspector, Detector).
2. Mit Issue 1 und 2 starten, danach 3 und 4, dann 6, 11, 12.
3. Offene Entscheidungen mit dem Nutzer klären (siehe `PRODUCT.md`): Produktname, TypeScript oder .NET, Arbeitgeber-Erlaubnis, Sichtbarkeit des Repos (vermutlich privat, wegen sensibler Beispiele im Backlog).
