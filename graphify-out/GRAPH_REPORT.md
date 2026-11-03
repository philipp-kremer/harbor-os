# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 108 files · ~55,395 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 15 file(s) not represented in the graph (top: .woff2 9, .scss 5, (none) 1)

## Summary
- 623 nodes · 959 edges · 38 communities (30 shown, 8 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 41 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `08cb770e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ref_node_assert
- timesheet.ts
- plan.ts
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
- page.tsx
- github-sync.ts
- workspace-run.sh
- fokus.ts
- check-startseite.ts
- Prüfung der Startseite (#12)
- Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN
- AGENTS.md
- Workflow
- docs/README.md
- Räume und GitHub
- Session-Kontext: Persönlicher Assistent
- Stilblatt „Studio“
- Ivory (Chronist, Haiku)

## God Nodes (most connected - your core abstractions)
1. `Architektur` - 24 edges
2. `Home()` - 18 edges
3. `compilerOptions` - 17 edges
4. `WorkspaceKind` - 14 edges
5. `PRODUCT: Harbor OS` - 13 edges
6. `Squad` - 13 edges
7. `decide()` - 12 edges
8. `Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN` - 12 edges
9. `Mittel` - 12 edges
10. `Workflow` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Verschlüsselte Fristen (#60)` --references--> `decrypt()`  [INFERRED]
  docs/architecture.md → src/domain/crypto.ts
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

## Communities (38 total, 8 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (41): config, dependencies, next, pg, react, react-dom, description, devDependencies (+33 more)

### Community 1 - "ref_node_assert"
Cohesion: 0.07
Nodes (32): migrations, migrations, setup(), migrations, migrations, @electric-sql/pglite, pg, ActionEntry (+24 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "plan.ts"
Cohesion: 0.09
Nodes (28): Freigabe-Karten (#33), budgetStatus, downgrade(), LIMIT_PERCENT, Model, MODELS, WARN_PERCENT, ACTION_KINDS (+20 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "APP SHEET — Editorial greeting"
Cohesion: 0.18
Nodes (11): Epic C: Tagesablauf, #12 Dashboard Heute, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always (+3 more)

### Community 7 - "Architektur"
Cohesion: 0.06
Nodes (48): Sicherheit, Regeln, Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14) (+40 more)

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
Nodes (15): Modellwahl, Regeln, Regeln, Regeln, Regeln, Fragen, Ablauf eines Issues, Amber (Scout, Haiku) (+7 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.17
Nodes (14): Kalenderprüfung (#20), addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked (+6 more)

### Community 20 - "page.tsx"
Cohesion: 0.07
Nodes (46): App-Hülle (#61), Schrittleiste (#32), formatDate(), greeting(), WORKSPACE_LABELS, EREIGNISSE, HANDZEICHEN, Home() (+38 more)

### Community 25 - "github-sync.ts"
Cohesion: 0.11
Nodes (24): GitHub-Anbindung, Schritt 1 (#8), abgleich, Aenderung, ausfuehren(), bestaetigen(), Feld, FELDER, GitIssue (+16 more)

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
Cohesion: 0.14
Nodes (11): Arbeitsweise, Graphify, Journal, Offene Fragen klären, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces, graphify (+3 more)

### Community 32 - "Workflow"
Cohesion: 0.17
Nodes (12): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+4 more)

### Community 34 - "Räume und GitHub"
Cohesion: 0.25
Nodes (7): Datenmodell (Entwurf für #1), Drei Ebenen, Im Studio, Neue Repos, Orgs, Repos, Submodule, Räume und GitHub, Wie die Konten getrennt bleiben

### Community 35 - "Session-Kontext: Persönlicher Assistent"
Cohesion: 0.25
Nodes (8): 1. Ziel, 2. Entscheidungen, 3. Stand, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), 6. Backlog (Nummer = GitHub-Issue), 6b. Persönliche Entwicklung (Epic K, #45–#49), 7. Nächste Schritte, Session-Kontext: Persönlicher Assistent

### Community 36 - "Stilblatt „Studio“"
Cohesion: 0.29
Nodes (6): Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten

### Community 37 - "Ivory (Chronist, Haiku)"
Cohesion: 0.50
Nodes (3): Regeln, Aktuell halten, Ivory (Chronist, Haiku)

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 334 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `docs/README.md`, `timesheet.ts`, `plan.ts`, `deadlines.ts`, `page.tsx`, `github-sync.ts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.041666666666666664 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `github-sync.ts`, `plan.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `ref_node_assert` be split into smaller, more focused modules?**
  _Cohesion score 0.07337662337662337 - nodes in this community are weakly interconnected._
- **Why does `decide()` connect `plan.ts` to `ref_node_assert`, `github-sync.ts`, `Architektur`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._
- **Should `plan.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08906882591093117 - nodes in this community are weakly interconnected._