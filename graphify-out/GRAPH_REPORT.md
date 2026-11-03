# Graph Report - agent-aa8d7331630d0fc5f  (2026-11-03)

## Corpus Check
- 100 files · ~51,922 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 9, (none) 2, .scss 2)

## Summary
- 564 nodes · 857 edges · 30 communities (23 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 33 edges (avg confidence: 0.93)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c760a43`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- deadline-crypto.ts
- timesheet.ts
- ref_node_assert
- compilerOptions
- Rules
- docs/README.md
- Architektur
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Mittel
- APP SHEET — Editorial greeting
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail
- Squad
- deadlines.ts
- page.tsx
- PRODUCT: Harbor OS
- workspace-run.sh
- fokus.ts
- check-startseite.ts
- Prüfung der Startseite (#12)

## God Nodes (most connected - your core abstractions)
1. `Architektur` - 22 edges
2. `compilerOptions` - 17 edges
3. `Home()` - 15 edges
4. `PRODUCT: Harbor OS` - 13 edges
5. `Squad` - 13 edges
6. `WorkspaceKind` - 12 edges
7. `Mittel` - 12 edges
8. `Workflow` - 12 edges
9. `Backlog: Persönlicher Assistent` - 12 edges
10. `APP SHEET — Editorial greeting` - 11 edges

## Surprising Connections (you probably didn't know these)
- `Verschlüsselte Fristen (#60)` --references--> `decrypt()`  [INFERRED]
  docs/architecture.md → src/domain/crypto.ts
- `Kalenderprüfung (#20)` --references--> `checkDueWithoutAppointment()`  [INFERRED]
  docs/architecture.md → src/domain/termin-check.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `Freigaben (#3, #33)` --references--> `downgrade()`  [INFERRED]
  docs/architecture.md → src/domain/budget.ts
- `Freigaben (#3, #33)` --references--> `decide()`  [INFERRED]
  docs/architecture.md → src/domain/freigabe.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (30 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (40): config, dependencies, next, pg, react, react-dom, description, devDependencies (+32 more)

### Community 1 - "deadline-crypto.ts"
Cohesion: 0.18
Nodes (15): NewRule, PLATZHALTER, ReadDb, readRules(), Row, saveRule(), StoredRule, decrypt() (+7 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "ref_node_assert"
Cohesion: 0.05
Nodes (45): migrations, migrations, setup(), migrations, migrations, Freigabe-Karten (#33), @electric-sql/pglite, pg (+37 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "docs/README.md"
Cohesion: 0.09
Nodes (16): graphify, Offene Fragen klären, Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten (+8 more)

### Community 7 - "Architektur"
Cohesion: 0.06
Nodes (46): Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14), Freigaben (#3, #33), Fristen-Regeln (#19) (+38 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "APP SHEET — Editorial greeting"
Cohesion: 0.11
Nodes (19): Epic C: Tagesablauf, #12 Dashboard Heute, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always (+11 more)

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
Cohesion: 0.05
Nodes (42): Arbeitsweise, Graphify, Journal, Modellwahl, Offene Fragen klären, Sicherheit, Sparsam arbeiten: Ponytail und Caveman, Squad (+34 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.18
Nodes (13): addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked, checkDueWithoutAppointment() (+5 more)

### Community 20 - "page.tsx"
Cohesion: 0.08
Nodes (38): Schrittleiste (#32), formatDate(), greeting(), WORKSPACE_LABELS, EREIGNISSE, HANDZEICHEN, Home(), frageSenden() (+30 more)

### Community 25 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 26 - "workspace-run.sh"
Cohesion: 0.29
Nodes (6): CLAUDE_CONFIG_DIR, GH_CONFIG_DIR, GIT_CONFIG_GLOBAL, GIT_SSH_COMMAND, HARBOR_WORKSPACE, workspace-run.sh script

### Community 27 - "fokus.ts"
Cohesion: 0.27
Nodes (7): Fenster, FokusAufgabe, nutzbar(), planFokus(), RANG, Schwere, Slot

### Community 28 - "check-startseite.ts"
Cohesion: 0.10
Nodes (16): playwright, contrastRows, problems, server, THEMES, unique, WIDTHS, script (+8 more)

### Community 29 - "Prüfung der Startseite (#12)"
Cohesion: 0.33
Nodes (5): Ergebnis, Kontrast (WCAG 2.x), Offen (keine Korrektur, weil Designentscheidung oder außerhalb der Aufgabe), Prüfung der Startseite (#12), Screenshots (Befunde)

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 301 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `timesheet.ts`, `ref_node_assert`, `page.tsx`, `docs/README.md`?**
  _High betweenness centrality (0.186) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `Squad`, `ref_node_assert`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `ref_node_assert` be split into smaller, more focused modules?**
  _Cohesion score 0.05405405405405406 - nodes in this community are weakly interconnected._
- **Why does `decide()` connect `ref_node_assert` to `Architektur`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._