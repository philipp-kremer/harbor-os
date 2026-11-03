# Workflow

## Issues

Jede Änderung hat ein Issue. Gibt es keins, zuerst eins anlegen. Nummern stehen in `docs/backlog.md`.

## Branches

`<type>/<issue>-<beschreibung>`, Typ `feat`, `fix`, `hotfix`, `chore`, klein, Bindestriche. Beispiel `feat/12-dashboard-heute`. Releases `release/vX.Y.Z`.

## Commits

Conventional Commits mit Issue im Scope: `<type>(#<issue>)[!]: <beschreibung>`.

- Typen: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert
- Imperativ, klein, ohne Punkt, höchstens 100 Zeichen
- Autor und Committer: `Philipp Kremer <69672739+philipp-kremer@users.noreply.github.com>`
- Keine KI-Trailer (`Co-Authored-By: Claude`, `Claude-Session` usw.)

## Ablauf

1. Von `develop` abzweigen, committen, pushen.
2. `git merge --no-ff <branch>` nach `develop`, pushen.
3. Nie direkt auf `develop` oder `main` committen.
4. `develop` nach `main` nur, wenn der Nutzer „Releasen" sagt.

Hooks nie umgehen, kein `--no-verify`.

## Vor dem Merge

- Graph aktualisieren: `graphify update .`, `graphify-out/` mitcommitten (siehe `graphify.md`).
- Betroffene Docs im selben Branch anpassen.
- UI-Arbeit: Prüfungen aus `docs/session-context.md` Abschnitt 5.

## Projekt

Next.js mit TypeScript, Node 22.18 oder neuer. Befehle:

```
npm install
npm run dev        # Entwicklung
npm run build      # Produktionsbuild
npm run typecheck  # TypeScript prüfen
npm test           # Tests mit dem Node-Test-Runner
```

Schema: `db/migrations/`. Test gegen echten Postgres: `TEST_DATABASE_URL=postgres://user:pass@host:5432/dbname npm test` (eigenes Schema `test_<zufall>`, ohne Variable übersprungen).

## Datenbank-Migration

Verbindung über die Umgebungsvariable `DATABASE_URL`, es gibt keinen Fallback. Fehlt sie, bricht der Aufruf mit einer klaren Meldung ab.

```
DATABASE_URL=postgres://user:pass@host:5432/dbname npm run db:migrate
```

Der Runner (`src/db/migrate.ts`) führt die nummerierten `.sql`-Dateien aus `db/migrations/` der Reihe nach aus, jede in einer Transaktion. Angewendete Dateien stehen in der Tabelle `schema_migrations`; ein zweiter Lauf tut nichts. Neue Migration: nächste Nummer anlegen (`0002_….sql`), bestehende nie ändern.

## Styles

SCSS (Sass) statt reinem CSS. Next.js bringt Sass mit (`sass` als Dev-Abhängigkeit), Komponenten-Styles als `*.module.scss`. Tokens liegen in `src/styles/_tokens.scss` und werden als CSS-Variablen ausgegeben. Ausnahme: Artifact-Prototypen in `docs/design/` sind eine einzelne HTML-Datei und enthalten kompiliertes CSS.

## Skills

Nur über die CLI, für beide Agents als Kopie:

```
npx skills@latest add <owner>/<repo> --skill <name> -a claude-code -a github-copilot --copy -y
```

## Zugänge je Workspace

Eine Privat-Sitzung darf keinen Firmen-Zugang sehen. `scripts/workspace-run.sh <job|selbststaendig|privat> <befehl>` startet den Befehl nur mit den Zugängen dieses Workspaces:

- `GH_CONFIG_DIR` (GitHub-Login `gh`), `GIT_CONFIG_GLOBAL` (Git-Zugangsdaten und `user.name`), `CLAUDE_CONFIG_DIR` (Claude-Konfiguration)
- `GIT_SSH_COMMAND` mit eigenem Schlüssel `ssh/id_ed25519`, nur dieser (`IdentitiesOnly`)

Die Ordner liegen unter `$HOME/.config/harbor-os/<workspace>/`, außerhalb des Repos, und werden nie committet. Das Skript legt sie leer an; Login (`gh auth login`), Git-Name und SSH-Schlüssel richtet der Nutzer einmal je Workspace selbst ein, zum Beispiel `scripts/workspace-run.sh privat gh auth login`.

Ohne Workspace oder mit unbekanntem Workspace startet nichts. Beispiel: `scripts/workspace-run.sh job claude`.
