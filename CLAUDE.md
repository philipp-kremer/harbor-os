# CLAUDE.md

Am Anfang jeder Session `docs/session-context.md` lesen. Jede Programmieraufgabe mit dem Skill `ponytail`, Chat-Antworten mit `caveman` (Docs, Issues, Commits in normaler Sprache, siehe `AGENTS.md`). Regeln für alle Agents stehen in `AGENTS.md`, der Squad in `docs/squad.md`, alle Docs in `docs/README.md`.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
- Vor jedem Merge nach `develop` den Graphen aktualisieren und `graphify-out/` mitcommitten. Neue Docs oder Konzepte mit `/graphify . --update` aufnehmen. Details in `docs/graphify.md`.

## Offene Fragen klären

Offene Entscheidungen klären wir mit dem Skill `/grill-me` (installiert aus `mattpocock/skills`, mit `grilling`). Der Ablauf:
- In Runden: alle Fragen, deren Vorgaben geklärt sind, kommen gemeinsam. Jede nummeriert, mit einer Empfehlung.
- Fakten, die sich aus Code, Docs oder Umgebung klären lassen, werden selbst recherchiert, nicht gefragt.
- Entscheidungen trifft der Nutzer. Nach jeder Runde wartet der Agent auf die Antworten.

