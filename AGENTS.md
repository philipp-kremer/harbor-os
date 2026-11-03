# AGENTS.md

Regeln für Coding-Agents in diesem Repository (Claude Code, GitHub Copilot).

## Modellwahl

Nicht für alles das größte Modell. Der Agent wählt nach Aufgabentyp:

| Aufgabe | Modell |
| --- | --- |
| Planen, Issues zuschneiden, Dateien suchen, Mails oder Texte sortieren, Zusammenfassen, Commit-Texte | Haiku |
| Code schreiben und ändern, Reviews, Tests, Entwürfe, Refactoring im bekannten Muster | Sonnet |
| Architekturentscheidungen, sicherheitskritische Änderungen, schwer zu findende Fehler, wichtige Texte | Opus |

Regeln:

- Standard ist Sonnet. Haiku, wenn die Aufgabe nur sortiert, sucht oder zusammenfasst. Opus nur mit Begründung in einem Satz.
- Teilaufgaben an Subagents mit dem kleinsten Modell vergeben, das sie sicher löst.
- Scheitert ein kleineres Modell zweimal an derselben Aufgabe, eine Stufe höher gehen, nicht dieselbe Stufe wiederholen.
- Jede Modellwahl im Aktionslog festhalten (Modell, Aufgabentyp, Kosten).

## Workspaces

- Job, Selbstständigkeit und Privat sind getrennte Bereiche mit eigenen Zugängen und eigenem Gedächtnis.
- Inhalte aus einem Workspace nie in den Kontext eines anderen übernehmen. Übergreifend sind nur Zeitblöcke erlaubt.
- Firmendaten und Copilot-Konfiguration bleiben im Job-Workspace.

## Sicherheit

- Lesen ist frei. Schreiben nur nach Bestätigung. Senden und Löschen nie automatisch.
- Gesundheits- und Fristendaten sind sensibel: verschlüsselt speichern, nicht an Dritttools weitergeben.
- Keine `.env`-Dateien lesen und keine Geheimnisse committen.

## Arbeitsweise

- Branches, Commits und Releases laufen nach dem Skills-Repository: `<type>/<issue>-<beschreibung>`, Commits `<type>(#<issue>): <beschreibung>`, Autor ausschließlich der Repo-Eigentümer.
- Styles nur in SCSS (Sass), nie in reinem CSS. Komponenten als `*.module.scss`, Tokens aus `src/styles/_tokens.scss` als CSS-Variablen.
- Design-Arbeit mit den Skills `design-taste-frontend` und `impeccable`. Die App folgt dem Stil Studio (`docs/design/studio-sheet.md`).

## Squad

Feste Agenten mit Farbnamen, Details in `docs/squad.md`, Definitionen für Claude Code in `.claude/agents/`.

| Name | Rolle | Modell |
| --- | --- | --- |
| Gold | Lead: planen, Architektur, verteilen, letztes Review | Opus |
| Blue | Builder: Code | Sonnet |
| Amber | Scout: suchen, Graph fragen, zusammenfassen | Haiku |
| Coral | Design: UI nach Stil Studio | Sonnet |
| Slate | Tester: Tests, Akzeptanzkriterien | Sonnet |
| Violet | Wächter: Sicherheit, Isolation, Freigaben | Opus |
| Ivory | Chronist: Docs und Graph pflegen | Haiku |

- Der Name ist der Bezeichner im Aktionslog und auf dem Name-Tag der Agent-Bühne.
- Copilot übernimmt die Rolle, die zur Aufgabe passt, und nennt sie im Commit-Text nicht.

## Graphify

Das Repo hat einen Wissensgraphen in `graphify-out/` (siehe `docs/graphify.md`).

- Vor dem Suchen oder Lesen zuerst `graphify query "<frage>"`, `graphify path "A" "B"` oder `graphify explain "X"`. Danach nur die genannten Stellen lesen.
- Ohne CLI: `graphify-out/GRAPH_REPORT.md` lesen.
- Nach Änderungen `graphify update .` ausführen und `graphify-out/` im selben Branch committen.

## Sparsam arbeiten: Ponytail und Caveman

- **Ponytail bei jeder Programmieraufgabe** (Schreiben, Fixen, Refactoring, Review, Abhängigkeiten wählen): kleinste Änderung, die die Aufgabe ganz löst. Erst fragen, ob es den Code überhaupt braucht. Skill `ponytail`, Stufe `full`. Reviews mit `ponytail-review`.
- **Caveman für Chat-Antworten und Übergaben zwischen Agents**: kurz, ohne Füllwörter. Skill `caveman`.
- Normale Sprache bleibt für Docs, Issues, Commit-Texte, Code-Kommentare und alles, was der Nutzer später nachliest.
- Abkürzungen aus Ponytail werden als `shortcut:`-Kommentar markiert, `ponytail-debt` listet sie.
- Sicherheit, Workspace-Isolation und Freigaben sind nie eine Abkürzung.

## Offene Fragen klären

Offene Entscheidungen klären wir mit dem Skill `/grill-me` (installiert aus `mattpocock/skills`, mit `grilling`). Der Ablauf:
- In Runden: alle Fragen, deren Vorgaben geklärt sind, kommen gemeinsam. Jede nummeriert, mit einer Empfehlung.
- Fakten, die sich aus Code, Docs oder Umgebung klären lassen, werden selbst recherchiert, nicht gefragt.
- Entscheidungen trifft der Nutzer. Nach jeder Runde wartet der Agent auf die Antworten.

## Journal

- Journal-Inhalte gelangen nie in eine Agenten-Sitzung, ein Transkript, ein Log, einen Commit oder den Graphen.
- Agenten bekommen nur Zahlen aus der Auswertung (Durchschnitt, Trend), nie den Text.

