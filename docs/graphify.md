# Graphify

Wissensgraph dieses Repos in `graphify-out/`. Agents fragen zuerst den Graphen und lesen danach nur die Stellen, die der Graph nennt. Das spart Suchen und zeigt Verknüpfungen, die über Dateien hinweg gehen (Agent ↔ Issue ↔ Regel ↔ Doku).

Gilt nur für dieses Repo. Der Job-Workspace bekommt einen eigenen, getrennten Graphen (#30). Nie Daten aus Job, Kundendaten oder sensible Daten in diesen Graphen bringen.

## Fragen

```bash
graphify query "wer prüft Freigaben"        # Teilgraph zu einer Frage
graphify path "Violet (Wächter, Opus)" "#38 Name-Tags über den Agenten" --undirected  # kürzester Weg
graphify explain "Squad"                     # Knoten und Nachbarn erklärt
graphify god-nodes                           # die zentralen Knoten
```

Für den Überblick: `graphify-out/GRAPH_REPORT.md`. Zum Anschauen: `graphify-out/graph.html` im Browser.

## Aktuell halten

| Was geändert | Befehl | Kosten |
| --- | --- | --- |
| Code | `graphify update .` | keine, nur AST |
| Docs, Struktur, neue Konzepte | `/graphify . --update` in Claude Code | Tokens der Session |
| Nach Löschungen oder Umbau | `graphify update . --force` | keine |

Regel: im selben Branch wie die Änderung, vor dem Merge nach `develop`, `graphify-out/` mitcommitten. Ein großer Diff in `graph.json` ist normal.

Lernen aus Fragen: hat eine Graph-Antwort geholfen oder nicht, mit `graphify save-result --question … --answer … --outcome useful|dead_end` festhalten. `graphify reflect` fasst das in `graphify-out/reflections/LESSONS.md` zusammen. Zuständig ist Ivory.

## Einrichtung

- CLI: `graphifyy` in Version 0.9.90 (`uv tool install graphifyy==0.9.90`).
- `scripts/graphify-session-start.sh` (SessionStart-Hook): installiert in Cloud-Sessions CLI und `/graphify`-Skill, zeigt an, auf welchem Commit der Graph gebaut wurde.
- `scripts/graphify-hook.sh` (PreToolUse-Hook vor Suchen und Lesen): gibt dem Agenten die passenden Knoten mit. Ohne installierte CLI passiert nichts.
- Regeln für Claude Code in `CLAUDE.md`, für Copilot in `AGENTS.md`.
- Ins Repo gehören `graph.json`, `GRAPH_REPORT.md`, `graph.html` und die Label-Dateien. `cache/` und Zwischendateien sind in `.gitignore`.
