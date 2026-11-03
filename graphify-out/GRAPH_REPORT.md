# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 32 files · ~21,314 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 1 file(s) not represented in the graph (top: (none) 1)

## Summary
- 196 nodes · 250 edges · 18 communities (14 shown, 4 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 19 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `811f8562`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Räume und GitHub
- Architektur
- APP SHEET — Editorial greeting
- Squad
- Backlog: Persönlicher Assistent
- Rules
- docs/README.md
- Epic J: Agent-Bühne (Inspiration: samsai.co)
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Stilblatt „Studio“
- Workflow
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail

## God Nodes (most connected - your core abstractions)
1. `Squad` - 13 edges
2. `Backlog: Persönlicher Assistent` - 12 edges
3. `APP SHEET — Editorial greeting` - 11 edges
4. `Rules` - 10 edges
5. `Rules` - 10 edges
6. `Docs` - 10 edges
7. `Modellwahl` - 9 edges
8. `Workflow` - 9 edges
9. `Architektur` - 8 edges
10. `Graphify` - 8 edges

## Surprising Connections (you probably didn't know these)
- `Modell-Router (#4, #5)` --semantically_similar_to--> `Modellwahl`  [INFERRED] [semantically similar]
  docs/architecture.md → AGENTS.md
- `Squad` --semantically_similar_to--> `Squad`  [INFERRED] [semantically similar]
  docs/squad.md → AGENTS.md
- `Violet (Wächter, Opus)` --conceptually_related_to--> `Sicherheit`  [INFERRED]
  docs/squad.md → AGENTS.md
- `graphify` --references--> `Graphify`  [EXTRACTED]
  CLAUDE.md → docs/graphify.md
- `Blue (Builder, Sonnet)` --references--> `Modellwahl`  [EXTRACTED]
  docs/squad.md → AGENTS.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (18 total, 4 thin omitted)

### Community 0 - "Räume und GitHub"
Cohesion: 0.25
Nodes (7): Datenmodell (Entwurf für #1), Drei Ebenen, Im Studio, Neue Repos, Orgs, Repos, Submodule, Räume und GitHub, Wie die Konten getrennt bleiben

### Community 1 - "Architektur"
Cohesion: 0.17
Nodes (15): Sicherheit, Regeln, Architektur, Modell-Router (#4, #5), Räume (#43), Sensible Daten (#21), Workspaces, Epic A: Fundament (+7 more)

### Community 2 - "APP SHEET — Editorial greeting"
Cohesion: 0.18
Nodes (11): Regeln, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting (+3 more)

### Community 3 - "Squad"
Cohesion: 0.09
Nodes (22): Arbeitsweise, Graphify, Modellwahl, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces, Regeln, Regeln (+14 more)

### Community 4 - "Backlog: Persönlicher Assistent"
Cohesion: 0.13
Nodes (16): Gedächtnis (#28), Backlog: Persönlicher Assistent, Epic B: Anbindungen (je Workspace getrennt), Epic C: Tagesablauf, Epic D: Posteingang, Epic F: Selbstständigkeit, Epic G: Bewerbung und Unterlagen, Epic H: Gedächtnis (+8 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 7 - "Epic J: Agent-Bühne (Inspiration: samsai.co)"
Cohesion: 0.50
Nodes (9): Datenfluss, Freigaben (#3, #33), Epic J: Agent-Bühne (Inspiration: samsai.co), #3 Freigabe-Stufen und Aktionslog, #31 Ereignisstrom, #32 Schrittleiste je Agent, #33 Freigabe-Karten, #34 3D-Bühne (+1 more)

### Community 11 - "Stilblatt „Studio“"
Cohesion: 0.29
Nodes (6): Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten

### Community 12 - "Workflow"
Cohesion: 0.12
Nodes (17): Regeln, 1. Ziel, 2. Entscheidungen, 3. Stand, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), 5. Design-Regeln, 6. Backlog (Nummer = GitHub-Issue), 7. Nächste Schritte (+9 more)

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

## Knowledge Gaps
- **1 isolated node(s):** `#1 Projektgerüst und Datenmodell`
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 101 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **4 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Squad` connect `Squad` to `Architektur`, `APP SHEET — Editorial greeting`, `Backlog: Persönlicher Assistent`, `docs/README.md`, `Workflow`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `APP SHEET — Editorial greeting` (e.g. with `Coral (Design, Sonnet)` and `Im Produkt: Name-Tags auf der Bühne (#38)`) actually correct?**
  _`APP SHEET — Editorial greeting` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `#1 Projektgerüst und Datenmodell` to the rest of the system?**
  _1 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Squad` be split into smaller, more focused modules?**
  _Cohesion score 0.09401709401709402 - nodes in this community are weakly interconnected._
- **Why does `Backlog: Persönlicher Assistent` connect `Backlog: Persönlicher Assistent` to `Architektur`, `docs/README.md`, `Epic J: Agent-Bühne (Inspiration: samsai.co)`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Should `Backlog: Persönlicher Assistent` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Why does `APP SHEET — Editorial greeting` connect `APP SHEET — Editorial greeting` to `Backlog: Persönlicher Assistent`, `Workflow`, `docs/README.md`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._