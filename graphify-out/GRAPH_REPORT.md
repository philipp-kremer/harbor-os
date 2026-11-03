# Graph Report - agent-ad9e24d79334fe7ec  (2026-11-03)

## Corpus Check
- 104 files · ~53,407 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .woff2 9, .scss 5, (none) 2)

## Summary
- 592 nodes · 898 edges · 31 communities (24 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 36 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd5af089`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- ref_node_assert
- timesheet.ts
- plan.ts
- compilerOptions
- Rules
- docs/README.md
- Architektur
- README.md
- graphify-hook.sh
- graphify-session-start.sh
- Mittel
- deadline-crypto.ts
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
- Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN

## God Nodes (most connected - your core abstractions)
1. `Architektur` - 23 edges
2. `Home()` - 18 edges
3. `compilerOptions` - 17 edges
4. `WorkspaceKind` - 13 edges
5. `PRODUCT: Harbor OS` - 13 edges
6. `Squad` - 13 edges
7. `Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN` - 12 edges
8. `Mittel` - 12 edges
9. `Workflow` - 12 edges
10. `Backlog: Persönlicher Assistent` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Verschlüsselte Fristen (#60)` --references--> `decrypt()`  [INFERRED]
  docs/architecture.md → src/domain/crypto.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `Freigaben (#3, #33)` --references--> `downgrade()`  [INFERRED]
  docs/architecture.md → src/domain/budget.ts
- `Freigaben (#3, #33)` --references--> `decide()`  [INFERRED]
  docs/architecture.md → src/domain/freigabe.ts
- `Freigaben (#3, #33)` --references--> `route()`  [INFERRED]
  docs/architecture.md → src/domain/router.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (31 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (40): config, dependencies, next, pg, react, react-dom, description, devDependencies (+32 more)

### Community 1 - "ref_node_assert"
Cohesion: 0.09
Nodes (25): migrations, migrations, setup(), migrations, migrations, Freigabe-Karten (#33), @electric-sql/pglite, pg (+17 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "plan.ts"
Cohesion: 0.14
Nodes (18): budgetStatus, downgrade(), LIMIT_PERCENT, Model, MODELS, WARN_PERCENT, Plan, planAction() (+10 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "docs/README.md"
Cohesion: 0.05
Nodes (33): graphify, Offene Fragen klären, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always (+25 more)

### Community 7 - "Architektur"
Cohesion: 0.06
Nodes (47): Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14), Freigaben (#3, #33), Fristen-Regeln (#19) (+39 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "deadline-crypto.ts"
Cohesion: 0.18
Nodes (15): NewRule, PLATZHALTER, ReadDb, readRules(), Row, saveRule(), StoredRule, decrypt() (+7 more)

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
Cohesion: 0.17
Nodes (14): Kalenderprüfung (#20), addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked (+6 more)

### Community 20 - "page.tsx"
Cohesion: 0.06
Nodes (48): App-Hülle (#61), Schrittleiste (#32), formatDate(), greeting(), WORKSPACE_LABELS, EREIGNISSE, HANDZEICHEN, Home() (+40 more)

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
Cohesion: 0.09
Nodes (17): playwright, contrastRows, PORT, problems, server, THEMES, unique, WIDTHS (+9 more)

### Community 29 - "Prüfung der Startseite (#12)"
Cohesion: 0.33
Nodes (5): Ergebnis, Kontrast (WCAG 2.x), Offen (keine Korrektur, weil Designentscheidung oder außerhalb der Aufgabe), Prüfung der Startseite (#12), Screenshots (Befunde)

### Community 30 - "Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN"
Cohesion: 0.15
Nodes (12): Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN, Notizen für das Repo, Schritt 1: Hardware und Betriebssystem, Schritt 2: Benutzer und SSH, Schritt 3: Firewall, Schritt 4: WireGuard, Schritt 5: Postgres, Schritt 6: Harbor OS (+4 more)

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 321 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `ref_node_assert`, `timesheet.ts`, `docs/README.md`, `deadlines.ts`, `page.tsx`?**
  _High betweenness centrality (0.185) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `ref_node_assert`, `Squad`, `plan.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Should `ref_node_assert` be split into smaller, more focused modules?**
  _Cohesion score 0.08599290780141844 - nodes in this community are weakly interconnected._
- **Why does `decide()` connect `ref_node_assert` to `plan.ts`, `Architektur`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._
- **Should `plan.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._