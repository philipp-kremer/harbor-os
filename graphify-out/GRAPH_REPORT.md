# Graph Report - agent-a23fe9315e654fa05  (2026-11-03)

## Corpus Check
- 126 files · ~61,759 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 17 file(s) not represented in the graph (top: .woff2 9, .scss 6, (none) 2)

## Summary
- 719 nodes · 1299 edges · 45 communities (37 shown, 8 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 56 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3cc204d6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- deadline-crypto.ts
- timesheet.ts
- freigaben.test.ts
- compilerOptions
- Rules
- APP SHEET — Editorial greeting
- Architektur
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Mittel
- PRODUCT: Harbor OS
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail
- Squad
- deadlines.ts
- Startseite.tsx
- GitHubSeite.tsx
- workspace-run.sh
- fokus.ts
- check-startseite.ts
- Prüfung der Startseite (#12)
- Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN
- AGENTS.md
- Workflow
- ref_node_assert
- domain/ereignisse.ts
- Session-Kontext: Persönlicher Assistent
- todo-aktionen.ts
- Graphify
- workspace.ts
- page.tsx
- Startseite
- docs/README.md
- Shell
- Räume und GitHub
- Stilblatt „Studio“

## God Nodes (most connected - your core abstractions)
1. `Startseite()` - 28 edges
2. `Architektur` - 28 edges
3. `WorkspaceKind` - 20 edges
4. `compilerOptions` - 17 edges
5. `GitHubSeite()` - 16 edges
6. `migrate()` - 16 edges
7. `decide()` - 15 edges
8. `@electric-sql/pglite` - 13 edges
9. `PRODUCT: Harbor OS` - 13 edges
10. `Squad` - 13 edges

## Surprising Connections (you probably didn't know these)
- `Listen an der Datenbank (#63)` --references--> `listeFuer()`  [INFERRED]
  docs/architecture.md → src/db/todos.ts
- `Schrittleiste (#32)` --references--> `schrittLinie()`  [INFERRED]
  docs/architecture.md → src/domain/schritte.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `Wartende Freigaben (#33)` --references--> `freigabenFuer()`  [INFERRED]
  docs/architecture.md → src/db/listen.ts
- `Freigaben (#3, #33)` --references--> `downgrade()`  [INFERRED]
  docs/architecture.md → src/domain/budget.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (45 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (41): config, dependencies, next, pg, react, react-dom, description, devDependencies (+33 more)

### Community 1 - "deadline-crypto.ts"
Cohesion: 0.16
Nodes (17): Verschlüsselte Fristen (#60), NewRule, PLATZHALTER, ReadDb, readRules(), Row, saveRule(), StoredRule (+9 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "freigaben.test.ts"
Cohesion: 0.11
Nodes (27): Freigabe-Karten (#33), Wartende Freigaben (#33), ablehnen(), Antwort, freigeben(), mitDb(), ActionEntry, Outcome (+19 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "APP SHEET — Editorial greeting"
Cohesion: 0.22
Nodes (9): 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting, home — Workspace home with a greeting (+1 more)

### Community 7 - "Architektur"
Cohesion: 0.06
Nodes (49): Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14), Freigaben (#3, #33), Fristen-Regeln (#19) (+41 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 13 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 14 - ".agents/skills/ponytail-review/SKILL.md"
Cohesion: 0.40
Nodes (4): 1. Understand first, 2. Look for, 3. Check before you report, 4. Output

### Community 15 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 16 - ".claude/skills/ponytail-review/SKILL.md"
Cohesion: 0.40
Nodes (4): 1. Understand first, 2. Look for, 3. Check before you report, 4. Output

### Community 17 - "Ponytail"
Cohesion: 0.40
Nodes (4): Before you write, Levels, Ponytail, The smallest complete change

### Community 18 - "Squad"
Cohesion: 0.13
Nodes (16): Modellwahl, Squad, Regeln, Regeln, Regeln, Regeln, Fragen, Ablauf eines Issues (+8 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.17
Nodes (14): Kalenderprüfung (#20), addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked (+6 more)

### Community 20 - "Startseite.tsx"
Cohesion: 0.16
Nodes (13): formatDate(), greeting(), WORKSPACE_LABELS, Props, SQUAD, WS_CLASS, Daten, SQUAD (+5 more)

### Community 25 - "GitHubSeite.tsx"
Cohesion: 0.07
Nodes (50): GitHub-Anbindung, Schritt 1 (#8), Entscheidung, FELD, GitHubSeite(), bestaetigenKlick(), Props, STATUS, zeige() (+42 more)

### Community 26 - "workspace-run.sh"
Cohesion: 0.29
Nodes (6): CLAUDE_CONFIG_DIR, GH_CONFIG_DIR, GIT_CONFIG_GLOBAL, GIT_SSH_COMMAND, HARBOR_WORKSPACE, workspace-run.sh script

### Community 27 - "fokus.ts"
Cohesion: 0.27
Nodes (7): Fenster, FokusAufgabe, nutzbar(), planFokus(), RANG, Schwere, Slot

### Community 28 - "check-startseite.ts"
Cohesion: 0.09
Nodes (17): playwright, contrastRows, PORT, problems, server, THEMES, unique, WIDTHS (+9 more)

### Community 29 - "Prüfung der Startseite (#12)"
Cohesion: 0.33
Nodes (5): Ergebnis, Kontrast (WCAG 2.x), Offen (keine Korrektur, weil Designentscheidung oder außerhalb der Aufgabe), Prüfung der Startseite (#12), Screenshots (Befunde)

### Community 30 - "Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN"
Cohesion: 0.15
Nodes (12): Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN, Notizen für das Repo, Schritt 1: Hardware und Betriebssystem, Schritt 2: Benutzer und SSH, Schritt 3: Firewall, Schritt 4: WireGuard, Schritt 5: Postgres, Schritt 6: Harbor OS (+4 more)

### Community 31 - "AGENTS.md"
Cohesion: 0.20
Nodes (8): Arbeitsweise, Journal, Offene Fragen klären, Sicherheit, Sparsam arbeiten: Ponytail und Caveman, Workspaces, Regeln, Violet (Wächter, Opus)

### Community 32 - "Workflow"
Cohesion: 0.17
Nodes (12): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+4 more)

### Community 33 - "ref_node_assert"
Cohesion: 0.07
Nodes (34): migrations, migrations, setup(), setup(), migrations, migrations, setup(), setup() (+26 more)

### Community 34 - "domain/ereignisse.ts"
Cohesion: 0.19
Nodes (10): Anzeigezeile, ereignisseFor(), EreignisZeile, ERGEBNIS, formatEreignis(), ZEIT, Schritt, SCHRITTE (+2 more)

### Community 35 - "Session-Kontext: Persönlicher Assistent"
Cohesion: 0.25
Nodes (8): 1. Ziel, 2. Entscheidungen, 3. Stand, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), 6. Backlog (Nummer = GitHub-Issue), 6b. Persönliche Entwicklung (Epic K, #45–#49), 7. Nächste Schritte, Session-Kontext: Persönlicher Assistent

### Community 36 - "todo-aktionen.ts"
Cohesion: 0.22
Nodes (17): abhaken(), Antwort, hinzufuegen(), mitDb(), streichen(), aendern(), Ergebnis, TEXT_MAX (+9 more)

### Community 37 - "Graphify"
Cohesion: 0.25
Nodes (7): Graphify, Regeln, graphify, Aktuell halten, Einrichtung, Graphify, Ivory (Chronist, Haiku)

### Community 38 - "workspace.ts"
Cohesion: 0.53
Nodes (4): BusyBlock, busyBlocksFor(), canRead(), Scoped

### Community 39 - "page.tsx"
Cohesion: 0.27
Nodes (10): dynamic, Home(), laden(), LEER, letzteEreignisse(), Readable, ereignisseFuer, freigabenFuer() (+2 more)

### Community 40 - "Startseite"
Cohesion: 0.26
Nodes (11): Startseite(), frageSenden(), submit(), addTodo(), PLAN_LIMIT, planToday(), removeTodo(), fill() (+3 more)

### Community 42 - "Shell"
Cohesion: 0.22
Nodes (8): App-Hülle (#61), GitHub-Anbindung, Schritt 2: Dashboard (#8), Explorer(), Shell(), Ansicht, ANSICHTEN, Props, TopBar()

### Community 43 - "Räume und GitHub"
Cohesion: 0.25
Nodes (7): Datenmodell (Entwurf für #1), Drei Ebenen, Im Studio, Neue Repos, Orgs, Repos, Submodule, Räume und GitHub, Wie die Konten getrennt bleiben

### Community 44 - "Stilblatt „Studio“"
Cohesion: 0.29
Nodes (6): Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 355 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `deadline-crypto.ts`, `timesheet.ts`, `freigaben.test.ts`, `docs/README.md`, `Shell`, `deadlines.ts`, `GitHubSeite.tsx`?**
  _High betweenness centrality (0.189) - this node is a cross-community bridge._
- **Are the 7 inferred relationships involving `Startseite()` (e.g. with `ablehnen()` and `freigeben()`) actually correct?**
  _`Startseite()` has 7 INFERRED edges - model-reasoned connections that need verification._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `ref_node_assert`, `freigaben.test.ts`, `AGENTS.md`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `freigaben.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10931174089068826 - nodes in this community are weakly interconnected._
- **Why does `decide()` connect `freigaben.test.ts` to `ref_node_assert`, `GitHubSeite.tsx`, `Architektur`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._