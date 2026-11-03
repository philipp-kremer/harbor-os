# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 22 files · ~15,281 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 123 nodes · 183 edges · 12 communities (8 shown, 4 thin omitted)
- Extraction: 90% EXTRACTED · 10% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b28809dd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Architektur
- APP SHEET — Editorial greeting
- Squad
- Backlog: Persönlicher Assistent
- AGENTS.md
- Docs
- Epic J: Agent-Bühne (Inspiration: samsai.co)
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Stilblatt „Studio“
- Workflow

## God Nodes (most connected - your core abstractions)
1. `Squad` - 13 edges
2. `Backlog: Persönlicher Assistent` - 12 edges
3. `APP SHEET — Editorial greeting` - 11 edges
4. `Docs` - 10 edges
5. `Modellwahl` - 9 edges
6. `Workflow` - 9 edges
7. `Graphify` - 8 edges
8. `Session-Kontext: Persönlicher Assistent` - 8 edges
9. `Architektur` - 7 edges
10. `Violet (Wächter, Opus)` - 7 edges

## Surprising Connections (you probably didn't know these)
- `Squad` --semantically_similar_to--> `Squad`  [INFERRED] [semantically similar]
  docs/squad.md → AGENTS.md
- `Modell-Router (#4, #5)` --semantically_similar_to--> `Modellwahl`  [INFERRED] [semantically similar]
  docs/architecture.md → AGENTS.md
- `Violet (Wächter, Opus)` --conceptually_related_to--> `Sicherheit`  [INFERRED]
  docs/squad.md → AGENTS.md
- `Blue (Builder, Sonnet)` --references--> `Modellwahl`  [EXTRACTED]
  docs/squad.md → AGENTS.md
- `Violet (Wächter, Opus)` --references--> `Modellwahl`  [EXTRACTED]
  docs/squad.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (12 total, 4 thin omitted)

### Community 1 - "Architektur"
Cohesion: 0.14
Nodes (17): Sicherheit, Regeln, Architektur, Gedächtnis (#28), Modell-Router (#4, #5), Sensible Daten (#21), Workspaces, Epic A: Fundament (+9 more)

### Community 2 - "APP SHEET — Editorial greeting"
Cohesion: 0.13
Nodes (15): 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting, home — Workspace home with a greeting (+7 more)

### Community 3 - "Squad"
Cohesion: 0.11
Nodes (18): Modellwahl, Regeln, Regeln, Regeln, Regeln, Regeln, Aktuell halten, Fragen (+10 more)

### Community 4 - "Backlog: Persönlicher Assistent"
Cohesion: 0.17
Nodes (13): Backlog: Persönlicher Assistent, Epic B: Anbindungen (je Workspace getrennt), Epic C: Tagesablauf, Epic D: Posteingang, Epic F: Selbstständigkeit, Epic G: Bewerbung und Unterlagen, Epic I: Entwicklungsumgebung, Epic I, Nachtrag (+5 more)

### Community 5 - "AGENTS.md"
Cohesion: 0.18
Nodes (8): Arbeitsweise, Graphify, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces, graphify, Einrichtung, Graphify

### Community 7 - "Epic J: Agent-Bühne (Inspiration: samsai.co)"
Cohesion: 0.50
Nodes (9): Datenfluss, Freigaben (#3, #33), Epic J: Agent-Bühne (Inspiration: samsai.co), #3 Freigabe-Stufen und Aktionslog, #31 Ereignisstrom, #32 Schrittleiste je Agent, #33 Freigabe-Karten, #34 3D-Bühne (+1 more)

### Community 11 - "Stilblatt „Studio“"
Cohesion: 0.29
Nodes (6): Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten

### Community 12 - "Workflow"
Cohesion: 0.20
Nodes (10): Regeln, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), Blue (Builder, Sonnet), Ablauf, Branches, Commits, Issues, Skills (+2 more)

## Knowledge Gaps
- **1 isolated node(s):** `#1 Projektgerüst und Datenmodell`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 44 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Squad` connect `Squad` to `Architektur`, `Backlog: Persönlicher Assistent`, `AGENTS.md`, `Docs`, `Workflow`?**
  _High betweenness centrality (0.200) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `APP SHEET — Editorial greeting` (e.g. with `Coral (Design, Sonnet)` and `Im Produkt: Name-Tags auf der Bühne (#38)`) actually correct?**
  _`APP SHEET — Editorial greeting` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `#1 Projektgerüst und Datenmodell` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Architektur` be split into smaller, more focused modules?**
  _Cohesion score 0.1437908496732026 - nodes in this community are weakly interconnected._
- **Why does `Backlog: Persönlicher Assistent` connect `Backlog: Persönlicher Assistent` to `Architektur`, `Docs`, `Epic J: Agent-Bühne (Inspiration: samsai.co)`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Should `APP SHEET — Editorial greeting` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `APP SHEET — Editorial greeting` connect `APP SHEET — Editorial greeting` to `Squad`, `Backlog: Persönlicher Assistent`, `Docs`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._