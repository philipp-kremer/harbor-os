# Architektur

Stand: Planung, noch kein Code. Stack: TypeScript mit Next.js, Postgres mit pgvector, Claude API mit Tool Use, three.js für den Raum.

## Workspaces

| Workspace | Quellen | Speicher |
| --- | --- | --- |
| Job | Firmen-GitHub, Arbeitskalender (erst nach Erlaubnis, #7), eigenes Graphify (#30) | eigene Zugänge, eigenes Gedächtnis |
| Selbstständigkeit | privates GitHub, Kunden-Mail, Zeiterfassung, Rechnungen | eigene Zugänge, eigenes Gedächtnis |
| Privat | Gmail, Privatkalender, Fristen, Bewerbung, Personal Docs | eigene Zugänge, eigenes Gedächtnis |

**Isolation (#2):** Jeder Workspace ist ein eigener Mandant. Übergreifend sichtbar sind nur Zeitblöcke (Busy-Blöcke, #9), nie Inhalte. Kein Join über Workspaces ohne Freigabe. Ein Test beweist, dass Job-Inhalte nie im Privat-Kontext landen.

## Räume (#43)

Innerhalb eines Workspaces gibt es frei benannte Räume (Projekte) mit Quellen: Repos, ganze Orgs, Submodule. GitHub-Konten werden über den Token-Umfang getrennt, nicht über Raten. Details in `rooms.md`.

## Freigaben (#3, #33)

| Aktion | Regel |
| --- | --- |
| Lesen | frei |
| Schreiben (Entwurf, Termin, Aufgabe) | nur nach Bestätigung, Agent hebt die Hand |
| Senden, Löschen | nie automatisch |

Jede Aktion landet im Aktionslog: Zeit, Workspace, Agent (Squad-Name), Modell, Kosten.

Umsetzung (#3): `decide(actionKind, context)` in `src/domain/freigabe.ts` liefert `frei`, `bestaetigen` oder `gesperrt`. Senden und Löschen sind gesperrt, egal welche Einstellung. Tabelle `action_log` (Migration 0003) mit den Feldern `occurred_at`, `workspace_id`, `agent`, `model`, `task_type`, `action_kind`, `level`, `outcome`, `cost_units` (Nutzungseinheiten, nicht Euro). Sie ist append-only: Trigger lehnen UPDATE, DELETE und TRUNCATE ab.

Verdrahtung (#3): `planAction(task, usage, limit)` in `src/domain/plan.ts` ruft `route`, `budgetStatus` und `downgrade` auf und gibt `{ model, reason, budget, action }` zurück. Bei `grenze` wird eine Stufe herabgestuft, die Begründung nennt es, kein Abbruch. `recordAction(db, entry)` in `src/db/action-log.ts` ruft vorher `decide` auf. Ist die Aktion `gesperrt`, wird nichts ausgeführt und der Eintrag bekommt `outcome` `gesperrt`. Ohne `workspace_id` wird abgelehnt. Die Funktion nimmt nur die Tabellenfelder, keine Texte.

**Keine Journal-Inhalte im Log.** Das Log hält nur Metadaten. Es gibt bewusst kein Feld für Text, Inhalt oder Beschreibung, und neue Felder dürfen keine Journal-, Mail- oder Notizinhalte aufnehmen (Regel aus `AGENTS.md`, Abschnitt Journal).

## Agenten-Ausführung

Harbor OS startet und beobachtet Claude-Code-Sitzungen je Workspace, statt die API mit Schlüsseln aufzurufen. Jeder Workspace hat eigenen Ordner, eigene CLAUDE.md und eigenes Konfigurationsverzeichnis. Hooks melden Ereignisse an den Ereignisstrom (#31) und lösen Freigaben aus (#33). Details und offene Punkte: `PRODUCT.md`.

## Modell-Router (#4, #5)

Regelbasiert nach Aufgabentyp, später mit Haiku-Klassifizierer. Haiku für Planen, Sortieren, Zusammenfassen, Sonnet als Standard, Opus für Architektur und wichtige Texte. Tagesbudget, Warnung bei 80 %, bei 100 % herunterstufen statt abbrechen.

Kostenlimit (#5): Stellwerk läuft über Claude-Code-Abos, es gibt keine Euro-Beträge je Aufruf. Das Tageslimit ist eine Nutzungsanzeige in abstrakten Einheiten (Aufrufe oder Nutzungspunkte), die der Nutzer selbst festlegt. Ab 80 % der Einheiten gibt es eine Warnung, ab 100 % wird eine Stufe heruntergestuft (Opus, Sonnet, Haiku; Haiku bleibt Haiku), nie abgebrochen. Limit 0 und negative Nutzung sind Fehler. Die Schwellen sind Konstanten in `src/domain/budget.ts`.

## Datenfluss

```
Quellen (OAuth/MCP je Workspace)
   → Abruf, nur lesen
   → Workspace-Speicher (Postgres, Schema je Workspace) + Vektorindex
   → Agent mit Tools  ── Schreibwunsch ──→ Freigabe-Karte → der Nutzer
   → Aktionslog → Ereignisstrom (#31) → Dashboard, Schrittleiste (#32), 3D-Bühne (#34)
```

## Standort (#51)

Standort ist sensibel. Er wird nur auf ausdrücklichen Wunsch gelesen, für die Wetterabfrage auf etwa 10 km gerundet und nie als Verlauf gespeichert. Der Wetterdienst bekommt nur diese grobe Position. Hintergrund-Ortung gibt es nicht.

## Sensible Daten (#21)

Gesundheit, Fristen, Nachweise: verschlüsselt speichern, nie an Dritttools, nie in andere Workspaces, nie in den Graphify-Graphen, nie in Issues oder Commits.

## Journal und Reflexion (#45–#49)

Nur im Privat-Workspace. Verschlüsselt, nie im Graphen, nie in Job oder Selbstständigkeit. Die Verarbeitung durch den Assistenten braucht eine Freigabe je Vorgang. Verschlüsselt auf dem Gerät. Auswertung nur lokal, über ein Modell auf dem eigenen Server. Claude-Auswertung nur pro Eintrag freigegeben. Agenten sehen nie den Text, nur Zahlen (PRODUCT.md, Q1 bis Q4).

## Gedächtnis (#28)

Strukturierte Einträge je Workspace, sichtbar und editierbar, plus Vektorsuche über Dokumente und Mails. Getrennt davon: der Graphify-Graph beschreibt nur das Repo, nie Nutzerdaten.

## Zeiterfassung (#22)

Zeiten kommen aus Commits. `src/domain/timesheet.ts` gruppiert Commit-Zeitstempel je Tag (Europe/Berlin) und Workspace zu Zeitblöcken: Eine Lücke von mehr als 60 Minuten startet einen neuen Block, jeder Block zählt mindestens 15 Minuten. Die Funktionen sind rein und lesen nichts von GitHub. Der Kalender (#6) hängt später über `CalendarBlock` und `merge` an, beides noch ungenutzt. Übergreifend sind nur diese Zeitblöcke erlaubt, nie Inhalte (AGENTS.md).

## Fristen-Regeln (#19)

Wiederkehrende Fristen sind Regeln (`deadline_rule`: Intervall, Vorlauf, Erinnerung). `src/domain/deadlines.ts` rechnet rein in Tagen (UTC): nächste Fälligkeit, Erinnerungsdatum, fällige und bald fällige Regeln. Die Liste filtert hart auf einen Workspace; sensible Regeln (Gesundheit, Nachweise) erscheinen nie außerhalb ihres Workspaces. `workspace_id` ist unveränderlich (Trigger `forbid_workspace_change`).

## Tagesplanung und To-do-Liste (#53)

Die To-do-Logik liegt als reine Funktionen in `src/domain/todo.ts`. Aufgaben tragen ihren Workspace, jede Funktion filtert darauf. `planToday` nimmt höchstens fünf offene Hauptaufgaben, der Rest bleibt darunter sichtbar. Nichts erledigt oder löscht sich von selbst. Die Startseite hält die Liste vorerst nur im Speicher, die Speicherung in der Datenbank folgt in einem eigenen Schritt.

## Fokus- und Energieplanung (#14)

`src/domain/fokus.ts` verteilt Aufgaben (Dauer in Minuten, Schwere hoch, mittel, niedrig) auf Zeitfenster `{ start, ende, energie }`. Die Energie (1 bis 5) gibt der Nutzer selbst als Zahl ein, es gibt keine Deutung. Schwere Aufgaben kommen zuerst in die Fenster mit der höchsten Energie, Fenster ohne gültige Energie zählen nicht. Aufgaben werden nie geteilt oder gekürzt: was nicht passt, steht in `rest`. Die Funktionen sind rein, ohne Kalender und ohne Datenbank, eine Migration gibt es nicht.

## Kalenderprüfung (#20)

Fehlt zu einer fälligen Regel ein Termin, fragt der Assistent nach. `src/domain/termin-check.ts` (`checkDueWithoutAppointment`) liefert dafür Rückfragen: fällige Regeln des Workspaces ohne Termin im Zeitraum Fälligkeit minus Vorlauf bis Fälligkeit plus 1 Tag. Regeln und Termine anderer Workspaces zählen nie. Die Rückfrage ist nur ein Vorschlag, nichts wird automatisch angelegt. Die Termine kommen später aus dem Kalender (#6); bis dahin gibt es nur die Logik.

## Wochenreview (#15)

`src/domain/wochenreview.ts` wertet nur Zahlen aus, ohne Sprachmodell und ohne Deutung (Q3). `wochenZahlen` zählt für einen Workspace und eine Woche (Montag bis Sonntag, UTC) erledigte und offene Aufgaben sowie gehaltene Fristen und gibt den Anteil erledigt in Prozent an, bei 0 Einträgen 0. `trend` vergleicht die letzte mit der vorletzten Woche: steigend, gleich oder fallend, mit 5 Prozentpunkten Toleranz. Beide filtern hart auf den Workspace. Die Eingabe ist eine Liste, eine Datenbank und eine Migration gibt es in diesem Schritt nicht. Die Journal-Auswertung ist ein eigenes Issue (#49).

## Ereignisstrom (#31)

Der Ereignisstrom ist eine reine Lesesicht auf `action_log`. `src/db/ereignisse.ts` liest mit einem parametrisierten SELECT die letzten Einträge eines Workspaces (Join auf `workspace.kind`, nie schreibend). `src/domain/ereignisse.ts` filtert hart auf den Workspace, sortiert neueste zuerst, begrenzt auf 50 und formatiert je Zeile Zeit (Europe/Berlin), Workspace, Agent, Schritt (`task_type`), Modell, Kosteneinheiten und Ergebnis. Die Anzeige nutzt nur Tabellenfelder, nie Journal-Inhalte. Die Startseite zeigt die Liste unter den Freigaben, solange keine Datenbankverbindung steht, mit Leerzustand.

## Chat mit dem Assistenten (#13)

Der Chat läuft später über eine Claude-Code-Sitzung je Workspace, ohne API-Key (PRODUCT.md, Ausführung). Dieser Schritt baut nur das Gerüst. `src/domain/chat.ts` (`sitzungsBefehl`) gibt Programm und Argumente für `scripts/workspace-run.sh <workspace> claude -p <nachricht>` zurück. Die Nachricht ist ein einzelnes Argument und wird nie in eine Shell-Zeile gesetzt. Unbekannte Workspaces und leere Nachrichten werden abgelehnt, über 4000 Zeichen wird abgeschnitten, mit Hinweis. Die Startseite zeigt das Feld "Frag den Assistenten" mit Workspace-Anzeige und beim Absenden nur "Der Chat ist noch nicht verbunden." Es gibt weder Abruf noch Ausführung.

## Schrittleiste (#32)

`src/domain/schritte.ts` (`schrittLinie`) ordnet die Schritte eines Agenten als Linie: Issue, Branch, Commit, Push, Review. Die Eingabe sind Zeilen des Ereignisstroms, der Schritt ist der `task_type`. Die Funktion filtert hart auf Workspace und Agent, liefert immer fünf Punkte in fester Reihenfolge und nimmt je Schritt das jüngste Ergebnis, `null` heißt noch nicht geschehen. Die Startseite zeigt eine flache Liste unter dem Ereignisstrom, je Agent ein Punkt in der Kennfarbe. Ohne Datenbankverbindung steht dort der Leerzustand.
## Freigabe-Karten (#33)

`src/domain/freigabe-karte.ts` (`freigabeKarten`) macht aus Handzeichen der Agenten Karten für die Startseite. Die Stufe kommt allein aus `decide` (#3): Schreiben ergibt eine wartende Karte mit den Knöpfen Freigeben und Ablehnen (mindestens 44 px hoch), Senden und Löschen ergeben eine gesperrte Karte ohne Knopf, Lesen ist frei und bekommt keine Karte. Die Funktion filtert hart auf den Workspace. Die Startseite hat noch keine Datenbankverbindung und zeigt den Leerzustand „Nichts wartet auf dich.“, die Knöpfe lösen noch nichts aus. Die Anbindung folgt in einem eigenen Schritt.

## Verschlüsselte Fristen (#60)

Sensible Regeln (`deadline_rule.sensibel = true`) speichern ihren Namen nur verschlüsselt. `src/domain/crypto.ts` leitet den Schlüssel per scrypt (N=16384, r=8, p=1) aus einer Passphrase ab und verschlüsselt mit AES-256-GCM (`node:crypto`, keine neue Abhängigkeit). Das Payload hält Nonce, Auth-Tag und Chiffretext, `decrypt` wirft bei falschem Schlüssel oder verändertem Payload. Migration 0005 ergänzt `name_verschluesselt bytea` (Salt, Nonce, Tag, Chiffretext; Salt je Datensatz); ein CHECK verlangt für sensible Regeln den Platzhalter `[verschlüsselt]` statt des Namens. `src/db/deadline-crypto.ts` speichert und liest: ohne Passphrase werden sensible Regeln nicht geliefert. Die Passphrase kommt zur Laufzeit aus `HARBOR_PASSPHRASE`, steht nie im Repo und nie in Logs, der Schlüssel wird nie gespeichert. Die Notiz-Spalte existiert noch nicht und folgt, sobald Regeln eine Notiz bekommen. Violet prüft den Schlüsselweg, #21 liefert später die Eingabe beim Serverstart.

## App-Hülle (#61)

Die Oberfläche folgt dem Stil Studio. `src/app/shell/` hält den Rahmen aus SCSS-Modulen: `Shell` (Leiste oben, Explorer links, Hauptbereich mit Dock darunter, Seitenspalte rechts), `TopBar` und `Explorer` (Workspaces, Squad, Repo). `page.tsx` hält den Zustand und füllt die Plätze mit den bestehenden Panels, die Logik in `src/domain` bleibt unberührt. Unter 1280 px rutscht die Seitenspalte unter den Hauptbereich, unter 900 px wird der Explorer zur waagrechten Leiste, unter 600 px bleiben nur Heute, Freigaben, Ereignisstrom und Chat. Die 3D-Bühne (#34) und die Name-Tags (#38) fehlen noch, in der Mitte steht die flache Ansicht.
## GitHub-Anbindung, Schritt 1 (#8)

`src/domain/github-sync.ts` enthält die reinen Funktionen für den Abgleich. `abgleich(lokal, entfernt, letzterStand)` vergleicht je Issue (Nummer) die Felder Titel, Status, Zyklus (Milestone), Tags (Labels) und Zuständige: nur lokal geändert geht nach GitHub, nur entfernt geändert geht nach lokal, auf beiden Seiten geändert mit verschiedenem Ergebnis ist ein Konflikt. Konflikte werden nie aufgelöst, sie gehen als Liste an die Oberfläche. Jede Änderung nach GitHub wird zuerst ein Schreibvorschlag im Zustand "wartet" (Stufe aus `decide("schreiben")`, #3); `ausfuehren` tut ohne `bestaetigen` nichts. Die Zuständigkeit hat zwei Quellen, GitHub-Assignee und Squad-Agent aus dem Aktionslog, jede mit Kennzeichnung. `src/github/client.ts` ist der schmale Client (`listIssues`, `listMilestones`, `listLabels`, `updateIssue`) über `fetch`. Das Token liest `tokenFuer` je Workspace aus `GITHUB_TOKEN_JOB`, `GITHUB_TOKEN_SELBSTSTAENDIG` oder `GITHUB_TOKEN_PRIVAT`, ohne Token wirft der Client einen klaren Fehler. `testdatenClient` erfüllt dieselbe Schnittstelle für Tests und den Testmodus. Alle Tests laufen ohne Netz. Offen: Dashboard, Abfrage alle 5 Minuten, Paginierung über 100 Issues, Live-Test mit echten Tokens.

## Listen an der Datenbank (#63)

Die Startseite lädt serverseitig (`src/app/page.tsx`), wenn `DATABASE_URL` gesetzt ist; die Anzeige liegt unverändert in `src/app/Startseite.tsx`. Ohne Variable oder bei einem Verbindungsfehler bleiben die Leerzustände, die Seite bricht nie ab. `src/db/listen.ts` liest Ereignisse, Freigaben (gesperrte Schreib-, Sende- und Löschaktionen) und Schritte aus `action_log`, ohne neue Schreibwege. Migration 0006 legt `todo` an (Text, erledigt, angelegt_am, `workspace_id` unveränderlich); `src/db/todos.ts` hat `listeFuer`, `anlegen`, `abhaken` und `streichen`. Jede Abfrage ist parametrisiert und filtert hart auf den Workspace. Offen: Die Knöpfe der Aufgabenliste schreiben noch nicht in die Datenbank, und wartende Freigaben brauchen einen eigenen Zustand, den `action_log` nicht hat.
## GitHub-Anbindung, Schritt 2: Dashboard (#8)

Die Ansicht "GitHub" (`src/app/github/GitHubSeite.tsx`, Umschalter in der `TopBar`) steckt in der Studio-Hülle (`Shell` hat jetzt ein optionales Dock). Oben die Workspace-Leiste mit Verbindungsstatus je Workspace, darunter Suche, Zyklus, Tags, Zuständigkeit und Liste/Kanban, im Hauptteil die Issues, rechts die Bänder Konflikte, Änderungen auf Bestätigung und der Abgleich-Knopf. Filter und Zählung stehen als reine Funktionen in `src/domain/github-dashboard.ts`, die Auswahl der Zyklen und Tags kommt aus den Daten. Eine Quelle gibt es nur im Testmodus (`src/github/testdaten.ts`, Schalter `NEXT_PUBLIC_GITHUB_TESTDATEN=1`, standardmäßig aus, zeigt den Hinweis "Beispieldaten"); sonst steht dort "Nicht verbunden". Abgefragt wird beim Öffnen, bei "Jetzt abgleichen" und alle 5 Minuten. Nach GitHub schreibt allein `ausfuehren` aus `github-sync.ts`, und nur nach Klick auf "Bestätigen". "Lokal behalten" entscheidet den Konflikt nur in der Oberfläche und legt die Änderung als Vorschlag zur Bestätigung ab, "GitHub übernehmen" ändert nichts. Kanban kennt nur Offen und Geschlossen, weil `GitIssue` nicht mehr Status kennt. Offen: Live-Anbindung (Token und Repo je Workspace auf dem Server, Token erreicht nie den Browser), lokale Ablage für Stand und Entscheidungen, Paginierung über 100 Issues.


## To-dos verdrahtet (#63)

`Todo.id` ist jetzt die uuid aus der Datenbank (string). Die Knöpfe Hinzufügen, Abhaken und Streichen rufen Server Actions (`src/app/todo-actions.ts`), die nur `src/db/todo-aktionen.ts` aufrufen: Text getrimmt, 1 bis 200 Zeichen, Workspace nur aus der bekannten Liste, id nur als uuid, Abfragen filtern hart auf den Workspace. Die Seite reicht ihren gewählten Workspace als Argument, die Aktion prüft ihn und vertraut keinem anderen Wert. Ohne `DATABASE_URL` antworten die Actions mit `speicher`, dann ändert die Seite ihre Liste wie bisher im Speicher; bei Fehlern erscheint eine Meldung. Tests gegen PGlite liegen in `db/todo-aktionen.test.ts`. Offen: wartende Freigaben (#33).

## Wartende Freigaben (#33)

Migration 0007 legt `freigabe` an (Agent, Aktion, kurzes Ziel, Stufe `bestaetigen` oder `gesperrt`, Zustand `wartet`, `bestaetigt` oder `verworfen`; `workspace_id` unveränderlich). CHECKs halten die Regeln auch gegen direkte Updates: die Stufe folgt der Aktion, gesperrte Aktionen werden nie bestätigt, bestätigt wird nur mit `bestaetigt_durch = oberflaeche`. `src/db/freigaben.ts` legt nur über `decide` an (Lesen legt nichts an), liest wartende Freigaben je Workspace als Handzeichen für `freigabeKarten`, und setzt per `bestaetigen` oder `verwerfen` den Zustand; beide ändern gesperrte Aktionen, fremde Workspaces und schon entschiedene Freigaben nicht. Die Karten stehen weiter in `src/app/Startseite.tsx` (die Hülle in `src/app/shell/` liefert nur den Platz). Die Knöpfe rufen die Server Actions `src/app/freigabe-actions.ts`, die Workspace und id prüfen. Es wird nichts ausgeführt, die Aktion geht nur in den Zustand `bestaetigt`. Offen: ein Ausführer, der bestätigte Freigaben abholt und ins Aktionslog schreibt; `freigabenFuer` in `src/db/listen.ts` wird von der Startseite nicht mehr gelesen.

## Journal-Speicher (#46)

Migration 0008 legt `journal_eintrag` an (Zeit, Stimmung 1 bis 5 oder leer, Tags, `text_verschluesselt`; `workspace_id` unveränderlich). Nur der Workspace `privat` darf Einträge haben: eine `kind`-Spalte mit CHECK und ein zusammengesetzter Fremdschlüssel auf `workspace (id, kind)` halten das auch gegen direktes SQL. `src/db/journal.ts` hat `anlegen`, `lesen` (neueste zuerst) und `loeschen`; der Text wird wie bei den Fristen mit der Passphrase aus `src/domain/crypto.ts` verschlüsselt (Salt je Eintrag), ohne Passphrase gibt es einen Fehler und nie Klartext. Die Zahlen für die Wochenreflexion (`src/domain/journal-zahlen.ts`, Durchschnitt und Trend der Stimmung) lesen nur Stimmung und Datum, nie den Text (Q3, Q4). Offen: Oberfläche mit Bestätigung vor dem Löschen, Suche (läuft nach dem Entschlüsseln im Speicher), Schlüssel nur auf dem Gerät (Datenweg offen).

## Apple-Health-Empfänger (#58)

`POST /api/health` (`src/app/api/health/route.ts`, Ablauf in `empfang.ts`) nimmt Messungen (Typ, Start, Wert, Einheit) als JSON an, höchstens 1 MB. Der Token kommt aus `HARBOR_HEALTH_TOKEN` (ohne ihn antwortet der Endpunkt 503, ein falscher Token 401, verglichen mit `timingSafeEqual` über SHA-256), die Passphrase aus `HARBOR_PASSPHRASE` (ohne sie 503, nichts wird gespeichert). Gespeichert werden nur die Typen Training, Schlaf, Puls und Schritte, andere werden verworfen und gezählt; das Log nennt nur beide Anzahlen. Migration 0009 legt `gesundheit_messung` an: nur im Workspace `privat` (wie beim Journal), `workspace_id` unveränderlich, der Wert (mit Einheit) verschlüsselt, Typ und Zeit lesbar für Anzahl, Durchschnitt und Trend. Offen: doppeltes Senden wird nicht erkannt, Auswertung für die Wochenreflexion, Hosting (#55) und eine Ratenbegrenzung vor dem Endpunkt.

## Anbindungen, Übersicht (#6, #8, #58)

Die Ansicht "Anbindungen" (`src/app/anbindungen/AnbindungenSeite.tsx`, Umschalter in der `TopBar`) listet Google, GitHub, Apple Health, Hevy, Strava, Wetter und Arbeitskalender mit Workspace, Status und einem Satz, was fehlt. Der Status kommt aus der reinen Funktion `anbindungen(zustaende)` in `src/domain/anbindungen.ts`: ohne Angaben "nicht verbunden", sonst die erste fehlende Voraussetzung (Token vor Erlaubnis), der Arbeitskalender immer "wartet auf Erlaubnis des Arbeitgebers". Die Seite liest noch keine echten Zustände, alles bleibt leer; Beispielzustände gibt es nur mit `NEXT_PUBLIC_ANBINDUNGEN_VORSCHAU=1` (standardmäßig aus, mit Hinweis "Beispieldaten"). Offen: echte Zustände vom Server (Token vorhanden, Erlaubnis erteilt), die Anbindungen selbst.

## Journal, Oberfläche (#46)

Im Workspace Privat zeigt die Heute-Ansicht das Panel "Journal" (`src/app/journal/Journal.tsx`): Textfeld, Stimmung 1 bis 5 als Knöpfe (mindestens 44 px) und ein gesperrter Speichern-Knopf mit dem Hinweis "Speicherung kommt mit der Journal-Anbindung". Text und Stimmung leben nur im Zustand des Panels, es gibt keine Liste und keinen Log-Aufruf; beim Wechsel des Workspace verschwindet das Panel samt Text (`journalSichtbar` in `src/domain/journal.ts`). Das Panel "Wochenreflexion" zeigt nur Zahlen (Stimmung als Durchschnitt aus `stimmungSchnitt`, Anzahl), ohne Deutung, ohne Daten "Noch keine Einträge." Offen: Server Action und verschlüsselte Ablage (Journal-Anbindung), die Werte für die Wochenreflexion.
