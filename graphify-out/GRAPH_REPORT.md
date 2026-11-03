# Graph Report - personal-dashboard  (2026-11-03)

## Corpus Check
- 118 files · ~59,168 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 16 file(s) not represented in the graph (top: .woff2 9, .scss 6, (none) 1)

## Summary
- 681 nodes · 1153 edges · 36 communities (29 shown, 7 thin omitted)
- Extraction: 96% EXTRACTED · 4% INFERRED · 0% AMBIGUOUS · INFERRED: 49 edges (avg confidence: 0.94)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e50470bc`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- package.json
- deadline-crypto.ts
- timesheet.ts
- page.tsx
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
- Graphify
- plan.ts
- Session-Kontext: Persönlicher Assistent

## God Nodes (most connected - your core abstractions)
1. `Architektur` - 26 edges
2. `Startseite()` - 20 edges
3. `WorkspaceKind` - 18 edges
4. `compilerOptions` - 17 edges
5. `GitHubSeite()` - 14 edges
6. `PRODUCT: Harbor OS` - 13 edges
7. `Squad` - 13 edges
8. `migrate()` - 12 edges
9. `decide()` - 12 edges
10. `Hosting: Harbor OS auf dem eigenen Rechner, nur per VPN` - 12 edges

## Surprising Connections (you probably didn't know these)
- `Verschlüsselte Fristen (#60)` --references--> `decrypt()`  [INFERRED]
  docs/architecture.md → src/domain/crypto.ts
- `Schrittleiste (#32)` --references--> `schrittLinie()`  [INFERRED]
  docs/architecture.md → src/domain/schritte.ts
- `Tagesplanung und To-do-Liste (#53)` --references--> `planToday()`  [INFERRED]
  docs/architecture.md → src/domain/todo.ts
- `App-Hülle (#61)` --references--> `Shell()`  [INFERRED]
  docs/architecture.md → src/app/shell/Shell.tsx
- `GitHub-Anbindung, Schritt 2: Dashboard (#8)` --references--> `TopBar()`  [INFERRED]
  docs/architecture.md → src/app/shell/TopBar.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Squad** — docs_squad_gold, docs_squad_blue, docs_squad_amber, docs_squad_coral, docs_squad_slate, docs_squad_violet, docs_squad_ivory [EXTRACTED 1.00]
- **Agent-Bühne: Aktionslog bis Name-Tag** — docs_backlog_issue_3, docs_backlog_issue_31, docs_backlog_issue_32, docs_backlog_issue_33, docs_backlog_issue_34, docs_backlog_issue_38, docs_squad_squad [INFERRED 0.85]

## Communities (36 total, 7 thin omitted)

### Community 0 - "package.json"
Cohesion: 0.04
Nodes (40): config, dependencies, next, pg, react, react-dom, description, devDependencies (+32 more)

### Community 1 - "deadline-crypto.ts"
Cohesion: 0.18
Nodes (16): NewRule, PLATZHALTER, ReadDb, readRules(), Row, saveRule(), StoredRule, decrypt() (+8 more)

### Community 2 - "timesheet.ts"
Cohesion: 0.19
Nodes (12): Zeiterfassung (#22), CalendarBlock, CommitInput, dayFormat, dayOf(), fromCommits(), GAP_MINUTES, merge() (+4 more)

### Community 3 - "page.tsx"
Cohesion: 0.09
Nodes (30): setup(), setup(), setup(), Listen an der Datenbank (#63), dynamic, Home(), laden(), LEER (+22 more)

### Community 4 - "compilerOptions"
Cohesion: 0.10
Nodes (19): compilerOptions, allowImportingTsExtensions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib (+11 more)

### Community 5 - "Rules"
Cohesion: 0.09
Nodes (20): caveman, Example output, How to invoke, See also, What it does, 1. Answer first, 2. Kill ceremony, 3. Short word (+12 more)

### Community 6 - "APP SHEET — Editorial greeting"
Cohesion: 0.17
Nodes (12): Regeln, 1. The style, 2. Tokens, 3. Type — Instrument Sans, 4. Shell — Open plane, 5. Screens, 6. Always, APP SHEET — Editorial greeting (+4 more)

### Community 7 - "Architektur"
Cohesion: 0.06
Nodes (51): Sicherheit, Regeln, Agenten-Ausführung, Architektur, Chat mit dem Assistenten (#13), Datenfluss, Ereignisstrom (#31), Fokus- und Energieplanung (#14) (+43 more)

### Community 11 - "Mittel"
Cohesion: 0.06
Nodes (31): H1 Isolation hängt allein an der Anwendung, kein Schema je Workspace und kein RLS, H2 `workspace_id` ist änderbar, Verbindungen und Räume lassen sich in einen anderen Workspace verschieben, H3 Dasselbe Repo kann in zwei Workspaces gleichzeitig hängen, H4 Fine-grained Tokens sehen mehr als „nur ihren Besitzer“, und das Schema erzwingt keinen Token-Typ, H5 Zugänge auf dem Rechner sind nicht je Workspace getrennt, H6 Journal „lokal verarbeitet“ widerspricht der Ausführung über Claude Code, Hoch, Kritisch (+23 more)

### Community 12 - "PRODUCT: Harbor OS"
Cohesion: 0.06
Nodes (29): graphify, Offene Fragen klären, Aufbau, Der Raum, Farbe, Stilblatt „Studio“, Tokens, Verboten (+21 more)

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
Cohesion: 0.20
Nodes (10): Modellwahl, Squad, Regeln, Regeln, Ablauf eines Issues, Aufrufen, Gold (Lead, Opus), Slate (Tester, Sonnet) (+2 more)

### Community 19 - "deadlines.ts"
Cohesion: 0.17
Nodes (14): Kalenderprüfung (#20), addDays(), DeadlineRule, Due, dueSoon(), nextDue(), reminderDate(), Tracked (+6 more)

### Community 20 - "Startseite.tsx"
Cohesion: 0.06
Nodes (49): migrations, migrations, migrations, migrations, App-Hülle (#61), @electric-sql/pglite, pg, formatDate() (+41 more)

### Community 25 - "GitHubSeite.tsx"
Cohesion: 0.06
Nodes (53): GitHub-Anbindung, Schritt 1 (#8), GitHub-Anbindung, Schritt 2: Dashboard (#8), Entscheidung, FELD, GitHubSeite(), bestaetigenKlick(), Props, STATUS (+45 more)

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
Cohesion: 0.33
Nodes (5): Arbeitsweise, Journal, Offene Fragen klären, Sparsam arbeiten: Ponytail und Caveman, Workspaces

### Community 32 - "Workflow"
Cohesion: 0.17
Nodes (12): Regeln, Blue (Builder, Sonnet), Ablauf, Branches, Commits, Datenbank-Migration, Issues, Projekt (+4 more)

### Community 33 - "Graphify"
Cohesion: 0.18
Nodes (9): Graphify, Regeln, Regeln, Aktuell halten, Einrichtung, Fragen, Graphify, Amber (Scout, Haiku) (+1 more)

### Community 34 - "plan.ts"
Cohesion: 0.09
Nodes (27): Freigabe-Karten (#33), budgetStatus, downgrade(), LIMIT_PERCENT, Model, MODELS, WARN_PERCENT, ACTION_KINDS (+19 more)

### Community 35 - "Session-Kontext: Persönlicher Assistent"
Cohesion: 0.25
Nodes (8): 1. Ziel, 2. Entscheidungen, 3. Stand, 4. Repo-Regeln (aus `philipp-kremer/skills`, `CLAUDE.md`), 6. Backlog (Nummer = GitHub-Issue), 6b. Persönliche Entwicklung (Epic K, #45–#49), 7. Nächste Schritte, Session-Kontext: Persönlicher Assistent

## Knowledge Gaps
- **13 isolated node(s):** `react-dom`, `@types/node`, `@types/pg`, `@types/react`, `@types/react-dom` (+8 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 349 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Architektur` connect `Architektur` to `plan.ts`, `page.tsx`, `timesheet.ts`, `PRODUCT: Harbor OS`, `deadlines.ts`, `Startseite.tsx`, `GitHubSeite.tsx`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **What connects `react-dom`, `@types/node`, `@types/pg` to the rest of the system?**
  _13 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `package.json` be split into smaller, more focused modules?**
  _Cohesion score 0.044444444444444446 - nodes in this community are weakly interconnected._
- **Why does `Freigaben (#3, #33)` connect `Architektur` to `GitHubSeite.tsx`, `plan.ts`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09494949494949495 - nodes in this community are weakly interconnected._
- **Why does `react` connect `package.json` to `GitHubSeite.tsx`, `Startseite.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._