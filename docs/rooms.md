# Räume und GitHub

Wie Workspaces, Räume, GitHub-Konten, Organisationen und Repos zusammenhängen (#43). Stand: Konzept, noch kein Code.

## Drei Ebenen

```
Workspace (fest: Job · Selbstständigkeit · Privat)     ← Isolationsgrenze
 ├─ Verbindungen (GitHub-Konto + Token-Umfang)         ← wer darf was sehen
 └─ Räume (frei benannt, z. B. „Shop Müller“)           ← was du im Studio siehst
     └─ Quellen: Repos, ganze Orgs, Submodule, Ordner im Monorepo,
                 später Kalender- und Mail-Labels
```

- **Workspace** bleibt die harte Grenze: eigene Zugänge, eigenes Gedächtnis, eigener Speicher. Daran ändert sich nichts.
- **Raum** ist ein Projekt innerhalb eines Workspaces. Du legst ihn an, gibst ihm einen Namen und hängst Quellen an. Im 3D-Studio ist jeder Raum ein eigener Raum mit eigenem Kanban, eigenem Gedächtnis-Ausschnitt und eigenem Graphify-Graphen.
- **Quelle** ist alles, woraus der Raum liest. Ein Repo gehört je Workspace höchstens einem Raum, damit klar ist, wo seine Ereignisse landen.

## Wie die Konten getrennt bleiben

Unterschieden wird über **den Zugang, nicht über Raten**. Jede GitHub-Verbindung gehört genau zu einem Workspace, und ihr Token sieht nur, was er sehen darf.

Konten des Nutzers (Stand 2026-11-03):

| Konto | Besitzer der Repos | Workspace | Zugang |
| --- | --- | --- | --- |
| Firmen-User (selbst angelegt, nicht von der Firma verwaltet) | Repos und Orgs des Arbeitgebers | Job | erst nach Erlaubnis (#7). Dann Fine-grained Token mit Besitzer = Arbeitgeber-Org, nur freigegebene Repos |
| Privater User | Agentur-Organisation | Selbstständigkeit | Fine-grained Token mit Besitzer = Agentur-Org, oder GitHub App in der Org |
| Privater User | eigene Repos des Users | Privat | Fine-grained Token mit Besitzer = privater User, nur ausgewählte Repos |

Die Trennung zwischen Agentur und Privat ergibt sich damit von selbst: Ein Fine-grained Token hat genau einen Besitzer. Der Agentur-Token sieht nur die Org, der Privat-Token nur die eigenen Repos des Users. Liegen Agentur-Sachen noch unter dem privaten User, werden sie entweder in die Org verschoben oder im Privat-Token nicht ausgewählt und als eigene Quelle mit Freigabe der Selbstständigkeit zugeordnet.

Hinweise:
- Bei Org-Ressourcen kann die Org verlangen, dass ein Owner den Fine-grained Token bestätigt. In der Agentur-Org bist du selbst Owner. Beim Arbeitgeber entscheidet die Firma.
- Kunden-Orgs, in denen die Agentur arbeitet, bekommen je eine eigene Verbindung in der Selbstständigkeit.

- Fine-grained Tokens gelten immer für **einen Besitzer** (User oder Org) und eine Auswahl an Repos. Öffentliche Repos sind für jeden Token sichtbar, auch wenn sie nicht ausgewählt sind. Für mehrere Orgs gibt es mehrere Verbindungen. Eine GitHub App kann je Org installiert werden und wählt die Repos selbst aus.
- Der private User ist zweimal verbunden (Selbstständigkeit und Privat), mit zwei Tokens für verschiedene Besitzer. Ein Repo, das beide Tokens sehen, wird gesperrt, bis du es einem Workspace zuordnest.
- Erkennungsmerkmal eines Repos ist `github.com/<besitzer>/<repo>` plus die Verbindung, über die es kommt. Der Besitzer ist bei Org-Repos die Org.
- Tokens liegen verschlüsselt im Speicher des Workspaces und verlassen ihn nie.

## Orgs, Repos, Submodule

| Fall | Im Raum |
| --- | --- |
| Ein Repo | Quelle `besitzer/repo` |
| Ganze Org | Quelle `org/*`, optional mit Muster, z. B. `kunde-*` |
| Submodul | eigene Quelle unter dem Haupt-Repo, wird im Raum als Teilbereich gezeigt |
| Monorepo mit mehreren Apps | eine Quelle mit Pfadfilter je Bereich, z. B. `apps/shop` |

## Neue Repos

1. Ein Token sieht ein Repo, das noch keinem Raum gehört.
2. Es landet im **Eingang** des Workspaces, nie automatisch in einem Raum.
3. Der Assistent schlägt einen Raum vor (Org, Name, Topics). Du bestätigst mit einem Klick. Zuordnen ist eine Schreibaktion, daher mit Freigabe (#3).

## Datenmodell (Entwurf für #1)

```
github_connection  id, workspace_id, login, owner, kind (token|app), token_ref, repo_scope
room               id, workspace_id, name, slug, sort
room_source        id, room_id, connection_id, owner, repo (null = ganze Org), pattern, path_filter, parent_source_id (Submodul)
```

Regeln: `room.workspace_id = github_connection.workspace_id` für jede Quelle; `(workspace_id, owner, repo)` eindeutig.

## Im Studio

- Explorer: Workspace → Räume. Raum umbenennen per Doppelklick.
- Das Raumschild oben im 3D-Raum zeigt `Workspace / Raum`, z. B. `Selbstständigkeit / Shop Müller`.
- Die Agenten arbeiten immer in genau einem Raum. Ihr Name-Tag zeigt das Issue mit Raum-Kürzel, wenn mehrere Räume offen sind.
