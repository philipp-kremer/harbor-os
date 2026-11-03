# Graph Report - agent-aff9ac37fdc9da802  (2026-11-03)

## Corpus Check
- 105 files · ~55,046 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 13 file(s) not represented in the graph (top: .woff2 9, (none) 2, .scss 2)

## Summary
- 608 nodes · 930 edges · 38 communities (31 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 38 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd95b377`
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
- github-sync.ts
- Rules
- .agents/skills/ponytail-review/SKILL.md
- Ponytail
- .claude/skills/ponytail-review/SKILL.md
- Ponytail
- Workflow
- deadlines.ts
- page.tsx
- deadline-crypto.ts
- workspace-run.sh
- fokus.ts
- check-startseite.ts
- Prüfung der Startseite (#12)
- Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN
- PRODUCT: Harbor OS
- Squad
- Violet (Wächter, Opus)
- AGENTS.md
- Graphify
- Amber (Scout, Haiku)
- Slate (Tester, Sonnet)

## God Nodes (most connected - your core abstractions)
1. `Architektur` - 23 edges
2. `compilerOptions` - 17 edges
3. `Home()` - 15 edges
4. `WorkspaceKind` - 13 edges
5. `PRODUCT: Harbor OS` - 13 edges
6. `Squad` - 13 edges
7. `decide()` - 12 edges
8. `Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN` - 12 edges
9. `Mittel` - 12 edges
10. `Workflow` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Schrittleiste (#32)` --references--> `schrittLinie()`  [INFERRED]
  docs/architecture.md → src/domain/schritte.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `Squad` --semantically_similar_to--> `Squad`  [INFERRED] [semantically similar]
  docs/squad.md → AGENTS.md
- `Freigaben (#3, #33)` --references--> `downgrade()`  [INFERRED]
  docs/architecture.md → src/domain/budget.ts
- `Verschlüsselte Fristen (#60)` --references--> `decrypt()`  [INFERRED]
  docs/architecture.md → src/domain/crypto.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (38 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (40): config, dependencies, next, pg, react, react-dom, description, devDependencies (+32 more)

### Community 1 - "ref_node_assert"
Cohesion: 0.14
Nodes (12): migrations, migrations, setup(), migrations, migrations, @electric-sql/pglite, pg, recordAction() (+4 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "plan.ts"
Cohesion: 0.08
Nodes (31): Freigabe-Karten (#33), ActionEntry, Outcome, Queryable, budgetStatus, downgrade(), LIMIT_PERCENT, Model (+23 more)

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
Cohesion: 0.07
Nodes (42): Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14), Freigaben (#3, #33), Fristen-Regeln (#19) (+34 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "github-sync.ts"
Cohesion: 0.11
Nodes (24): GitHub-Anbindung, Schritt 1 (#8), abgleich, Aenderung, ausfuehren(), bestaetigen(), Feld, FELDER, GitIssue (+16 more)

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

### Community 18 - "Workflow"
Cohesion: 0.17
Nodes (12): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+4 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.17
Nodes (14): Kalenderprüfung (#20), addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked (+6 more)

### Community 20 - "page.tsx"
Cohesion: 0.08
Nodes (39): formatDate(), greeting(), WORKSPACE_LABELS, EREIGNISSE, HANDZEICHEN, Home(), frageSenden(), submit() (+31 more)

### Community 25 - "deadline-crypto.ts"
Cohesion: 0.15
Nodes (17): Verschlüsselte Fristen (#60), NewRule, PLATZHALTER, ReadDb, readRules(), Row, saveRule(), StoredRule (+9 more)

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

### Community 30 - "Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN"
Cohesion: 0.15
Nodes (12): Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN, Notizen für das Repo, Schritt 1: Hardware und Betriebssystem, Schritt 2: Benutzer und SSH, Schritt 3: Firewall, Schritt 4: WireGuard, Schritt 5: Postgres, Schritt 6: Harbor OS (+4 more)

### Community 31 - "PRODUCT: Harbor OS"
Cohesion: 0.14
Nodes (13): Arbeit und Leben, Ausführung der Agenten (Vorschlag, noch zu bestätigen), Die eine Aufgabe jeder Oberfläche, Entschieden, Für wen, Leitsätze, Name, Nicht-Ziele (+5 more)

### Community 32 - "Squad"
Cohesion: 0.24
Nodes (9): Modellwahl, Regeln, Regeln, Ablauf eines Issues, Aufrufen, Coral (Design, Sonnet), Gold (Lead, Opus), Im Produkt: Name-Tags auf der Bühne (#38) (+1 more)

### Community 33 - "Violet (Wächter, Opus)"
Cohesion: 0.25
Nodes (8): Sicherheit, Regeln, Sensible Daten (#21), Workspaces, Epic E: Fristen-Wächter, #2 Workspace-Isolation, #21 Schutz sensibler Daten, Violet (Wächter, Opus)

### Community 34 - "AGENTS.md"
Cohesion: 0.29
Nodes (6): Arbeitsweise, Journal, Offene Fragen klären, Sparsam arbeiten: Ponytail und Caveman, Squad, Workspaces

### Community 35 - "Graphify"
Cohesion: 0.29
Nodes (6): Graphify, Regeln, Aktuell halten, Einrichtung, Graphify, Ivory (Chronist, Haiku)

### Community 36 - "Amber (Scout, Haiku)"
Cohesion: 0.50
Nodes (3): Regeln, Fragen, Amber (Scout, Haiku)

### Community 37 - "Slate (Tester, Sonnet)"
Cohesion: 0.50
Nodes (3): Regeln, Slate (Tester, Sonnet), Vor dem Merge

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 326 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `Violet (Wächter, Opus)`, `timesheet.ts`, `plan.ts`, `docs/README.md`, `github-sync.ts`, `deadlines.ts`, `deadline-crypto.ts`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `Violet (Wächter, Opus)`, `plan.ts`, `github-sync.ts`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `ref_node_assert` be split into smaller, more focused modules?**
  _Cohesion score 0.1425287356321839 - nodes in this community are weakly interconnected._
- **Why does `decide()` connect `plan.ts` to `ref_node_assert`, `github-sync.ts`, `Architektur`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `plan.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08084163898117387 - nodes in this community are weakly interconnected._