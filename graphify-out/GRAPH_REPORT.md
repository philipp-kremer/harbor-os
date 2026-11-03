# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 83 files · ~46,894 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 12 file(s) not represented in the graph (top: .woff2 9, .scss 2, (none) 1)

## Summary
- 485 nodes · 683 edges · 32 communities (25 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 27 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1e0a571`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- PRODUCT: Harbor OS
- timesheet.ts
- AGENTS.md
- compilerOptions
- Rules
- docs/README.md
- Architektur
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Mittel
- Workflow
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail
- APP SHEET — Editorial greeting
- deadlines.ts
- page.tsx
- ref_node_assert
- workspace-run.sh
- fokus.ts
- wochenreview.test.ts
- Modellwahl
- Session-Kontext: Persönlicher Assistent
- Squad

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `Architektur` - 17 edges
3. `PRODUCT: Harbor OS` - 13 edges
4. `Squad` - 13 edges
5. `Mittel` - 12 edges
6. `Workflow` - 12 edges
7. `Backlog: Persönlicher Assistent` - 12 edges
8. `APP SHEET — Editorial greeting` - 11 edges
9. `Rules` - 10 edges
10. `Rules` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Kalenderprüfung (#20)` --references--> `checkDueWithoutAppointment()`  [INFERRED]
  docs/architecture.md → src/domain/termin-check.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `Squad` --semantically_similar_to--> `Squad`  [INFERRED] [semantically similar]
  docs/squad.md → AGENTS.md
- `Freigaben (#3, #33)` --references--> `downgrade()`  [INFERRED]
  docs/architecture.md → src/domain/budget.ts
- `Freigaben (#3, #33)` --references--> `decide()`  [INFERRED]
  docs/architecture.md → src/domain/freigabe.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (32 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (38): config, dependencies, next, pg, react, react-dom, description, devDependencies (+30 more)

### Community 1 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "AGENTS.md"
Cohesion: 0.18
Nodes (9): Arbeitsweise, Journal, Offene Fragen klären, Sicherheit, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces, Regeln (+1 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "docs/README.md"
Cohesion: 0.07
Nodes (22): Graphify, Regeln, graphify, Offene Fragen klären, Aufbau, Der Raum, Farbe, Stilblatt „Studio“ (+14 more)

### Community 7 - "Architektur"
Cohesion: 0.07
Nodes (45): Agenten-Ausführung, Architektur, Datenfluss, Fokus- und Energieplanung (#14), Freigaben (#3, #33), Fristen-Regeln (#19), Gedächtnis (#28), Journal und Reflexion (#45–#49) (+37 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "Workflow"
Cohesion: 0.17
Nodes (12): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+4 more)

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

### Community 18 - "APP SHEET — Editorial greeting"
Cohesion: 0.17
Nodes (12): Regeln, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting (+4 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.18
Nodes (13): addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked, checkDueWithoutAppointment() (+5 more)

### Community 20 - "page.tsx"
Cohesion: 0.17
Nodes (19): formatDate(), greeting(), WORKSPACE_LABELS, Home(), submit(), addTodo(), PLAN_LIMIT, planToday() (+11 more)

### Community 25 - "ref_node_assert"
Cohesion: 0.05
Nodes (39): migrations, migrations, migrations, migrations, @electric-sql/pglite, pg, script, vars (+31 more)

### Community 26 - "workspace-run.sh"
Cohesion: 0.29
Nodes (6): CLAUDE_CONFIG_DIR, GH_CONFIG_DIR, GIT_CONFIG_GLOBAL, GIT_SSH_COMMAND, HARBOR_WORKSPACE, workspace-run.sh script

### Community 27 - "fokus.ts"
Cohesion: 0.27
Nodes (7): Fenster, FokusAufgabe, nutzbar(), planFokus(), RANG, Schwere, Slot

### Community 28 - "wochenreview.test.ts"
Cohesion: 0.29
Nodes (6): Eintrag, montag(), MO, TOLERANZ_PUNKTE, trend, wochenZahlen

### Community 29 - "Modellwahl"
Cohesion: 0.22
Nodes (7): Modellwahl, Regeln, Regeln, Fragen, Amber (Scout, Haiku), Slate (Tester, Sonnet), Vor dem Merge

### Community 30 - "Session-Kontext: Persönlicher Assistent"
Cohesion: 0.25
Nodes (8): 1. Ziel, 2. Entscheidungen, 3. Stand, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), 6. Backlog (Nummer = GitHub-Issue), 6b. Persönliche Entwicklung (Epic K, #45–#49), 7. Nächste Schritte, Session-Kontext: Persönlicher Assistent

### Community 31 - "Squad"
Cohesion: 0.40
Nodes (5): Regeln, Ablauf eines Issues, Aufrufen, Gold (Lead, Opus), Squad

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 270 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `timesheet.ts`, `docs/README.md`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.046511627906976744 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `ref_node_assert`, `AGENTS.md`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `PRODUCT: Harbor OS` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `planToday()` connect `page.tsx` to `Architektur`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._