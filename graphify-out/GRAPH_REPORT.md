# Graph Report - agent-a5a30de904cb79091  (2026-11-03)

## Corpus Check
- 55 files · ~40,428 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 9, (none) 2, .scss 2)

## Summary
- 362 nodes · 457 edges · 26 communities (19 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4d74801d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- PRODUCT: Harbor OS
- APP SHEET — Editorial greeting
- Squad
- compilerOptions
- Rules
- docs/README.md
- Backlog: Persönlicher Assistent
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
- devDependencies
- migrate.ts
- page.tsx
- Stilblatt „Studio“

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `PRODUCT: Harbor OS` - 13 edges
3. `Squad` - 13 edges
4. `Mittel` - 12 edges
5. `Backlog: Persönlicher Assistent` - 12 edges
6. `Architektur` - 11 edges
7. `APP SHEET — Editorial greeting` - 11 edges
8. `Workflow` - 11 edges
9. `Rules` - 10 edges
10. `Rules` - 10 edges

## Surprising Connections (you probably didn't know these)
- `Modell-Router (#4, #5)` --semantically_similar_to--> `Modellwahl`  [INFERRED] [semantically similar]
  docs/architecture.md → AGENTS.md
- `Squad` --semantically_similar_to--> `Squad`  [INFERRED] [semantically similar]
  docs/squad.md → AGENTS.md
- `Violet (Wächter, Opus)` --conceptually_related_to--> `Sicherheit`  [INFERRED]
  docs/squad.md → AGENTS.md
- `graphify` --references--> `Graphify`  [EXTRACTED]
  CLAUDE.md → docs/graphify.md
- `Workflow` --semantically_similar_to--> `4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`)`  [INFERRED] [semantically similar]
  docs/workflow.md → docs/session-context.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (26 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.06
Nodes (30): config, dependencies, next, pg, react, react-dom, description, engines (+22 more)

### Community 1 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 2 - "APP SHEET — Editorial greeting"
Cohesion: 0.12
Nodes (17): 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting, home — Workspace home with a greeting (+9 more)

### Community 3 - "Squad"
Cohesion: 0.07
Nodes (30): Arbeitsweise, Graphify, Journal, Modellwahl, Offene Fragen klären, Sicherheit, Sparsam arbeiten: Ponytail und Caveman, Squad (+22 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "docs/README.md"
Cohesion: 0.13
Nodes (10): graphify, Offene Fragen klären, Docs, Datenmodell (Entwurf für #1), Drei Ebenen, Im Studio, Neue Repos, Orgs, Repos, Submodule (+2 more)

### Community 7 - "Backlog: Persönlicher Assistent"
Cohesion: 0.08
Nodes (40): Agenten-Ausführung, Architektur, Datenfluss, Freigaben (#3, #33), Gedächtnis (#28), Journal und Reflexion (#45–#49), Modell-Router (#4, #5), Räume (#43) (+32 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "Workflow"
Cohesion: 0.18
Nodes (11): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+3 more)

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

### Community 18 - "devDependencies"
Cohesion: 0.25
Nodes (8): devDependencies, @electric-sql/pglite, sass, @types/node, @types/pg, @types/react, @types/react-dom, typescript

### Community 19 - "migrate.ts"
Cohesion: 0.15
Nodes (7): migrations, migrations, @electric-sql/pglite, pg, Db, DIR, migrate()

### Community 20 - "page.tsx"
Cohesion: 0.21
Nodes (17): addTodo(), formatDate(), greeting(), openCount(), removeTodo(), Todo, todosFor(), toggleTodo() (+9 more)

### Community 25 - "Stilblatt „Studio“"
Cohesion: 0.29
Nodes (6): Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten

## Knowledge Gaps
- **8 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 214 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Squad` connect `Squad` to `Workflow`, `docs/README.md`, `Backlog: Persönlicher Assistent`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.05714285714285714 - nodes in this community are weakly interconnected._
- **Why does `Backlog: Persönlicher Assistent` connect `Backlog: Persönlicher Assistent` to `docs/README.md`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **Should `PRODUCT: Harbor OS` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `APP SHEET — Editorial greeting` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Squad` be split into smaller, more focused modules?**
  _Cohesion score 0.07057057057057058 - nodes in this community are weakly interconnected._