# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 49 files · ~36,312 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 7 file(s) not represented in the graph (top: .woff2 5, (none) 1, .scss 1)

## Summary
- 311 nodes · 369 edges · 25 communities (17 shown, 8 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0906758e`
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
- Architektur
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Workflow
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail
- Backlog: Persönlicher Assistent
- migrate.ts
- Räume und GitHub

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 17 edges
2. `PRODUCT: Harbor OS` - 13 edges
3. `Squad` - 13 edges
4. `Backlog: Persönlicher Assistent` - 12 edges
5. `Architektur` - 11 edges
6. `APP SHEET — Editorial greeting` - 11 edges
7. `Workflow` - 11 edges
8. `Rules` - 10 edges
9. `Rules` - 10 edges
10. `Docs` - 10 edges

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

## Communities (25 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.05
Nodes (38): config, dependencies, next, pg, react, react-dom, description, devDependencies (+30 more)

### Community 1 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 2 - "APP SHEET — Editorial greeting"
Cohesion: 0.12
Nodes (17): 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting, home — Workspace home with a greeting (+9 more)

### Community 3 - "Squad"
Cohesion: 0.07
Nodes (29): Arbeitsweise, Graphify, Modellwahl, Offene Fragen klären, Sicherheit, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces (+21 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "docs/README.md"
Cohesion: 0.13
Nodes (9): graphify, Offene Fragen klären, Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten (+1 more)

### Community 7 - "Architektur"
Cohesion: 0.14
Nodes (24): Agenten-Ausführung, Architektur, Datenfluss, Freigaben (#3, #33), Journal und Reflexion (#45–#49), Modell-Router (#4, #5), Räume (#43), Sensible Daten (#21) (+16 more)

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

### Community 18 - "Backlog: Persönlicher Assistent"
Cohesion: 0.13
Nodes (16): Gedächtnis (#28), Backlog: Persönlicher Assistent, Epic B: Anbindungen (je Workspace getrennt), Epic C: Tagesablauf, Epic D: Posteingang, Epic F: Selbstständigkeit, Epic G: Bewerbung und Unterlagen, Epic H: Gedächtnis (+8 more)

### Community 19 - "migrate.ts"
Cohesion: 0.12
Nodes (11): @electric-sql/pglite, pg, Db, DIR, migrate(), BusyBlock, busyBlocksFor(), canRead() (+3 more)

### Community 25 - "Räume und GitHub"
Cohesion: 0.25
Nodes (7): Datenmodell (Entwurf für #1), Drei Ebenen, Im Studio, Neue Repos, Orgs, Repos, Submodule, Räume und GitHub, Wie die Konten getrennt bleiben

## Knowledge Gaps
- **8 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+3 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 185 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Squad` connect `Squad` to `Backlog: Persönlicher Assistent`, `Workflow`, `docs/README.md`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _8 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.046511627906976744 - nodes in this community are weakly interconnected._
- **Why does `Backlog: Persönlicher Assistent` connect `Backlog: Persönlicher Assistent` to `docs/README.md`, `Architektur`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `PRODUCT: Harbor OS` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `APP SHEET — Editorial greeting` be split into smaller, more focused modules?**
  _Cohesion score 0.11764705882352941 - nodes in this community are weakly interconnected._
- **Should `Squad` be split into smaller, more focused modules?**
  _Cohesion score 0.07301587301587302 - nodes in this community are weakly interconnected._