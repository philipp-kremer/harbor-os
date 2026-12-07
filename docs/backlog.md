# Backlog: Persönlicher Assistent

Alle Einträge sind als Issues auf GitHub angelegt, die Nummer hier ist die Issue-Nummer (`#12` = Eintrag 12). Reihenfolge = Umsetzungsreihenfolge. Jedes Issue wird ein Branch `feat/<nr>-<name>` mit Commits `<type>(#<nr>): …`.

## Epic A: Fundament

1. #1 **Projektgerüst und Datenmodell**: Next.js (TypeScript), Postgres mit pgvector, Migrationen. Tabellen: workspace, credential, event, task, deadline_rule, memory, action_log, cost_log. Akzeptanz: Workspaces sind getrennte Mandanten, kein Join über Workspaces ohne Freigabe.
2. #2 **Workspace-Isolation**: Job, Selbstständigkeit, Privat mit eigenen Zugangsdaten, eigenem Gedächtnis, eigenem Speicher. Übergreifend lesbar sind nur Zeitblöcke. Akzeptanz: Test beweist, dass Inhalte aus Job nie in Privat-Kontext landen.
3. #3 **Freigabe-Stufen und Aktionslog**: Lesen frei, Schreiben mit Bestätigung, Senden und Löschen nie automatisch. Jede Aktion wird mit Zeit, Workspace und Modell protokolliert.
4. #4 **Modell-Router**: Regelbasiert nach Aufgabentyp (Haiku: Planen, Sortieren, Zusammenfassen; Sonnet: Code, Entwürfe; Opus: Architektur, wichtige Texte), später Haiku-Klassifizierer für die Komplexität. Akzeptanz: Router-Entscheidung steht im Log.
5. #5 **Kostenlimit**: Tagesbudget, Warnung bei 80 %, Herunterstufen statt Abbruch bei 100 %.

## Epic B: Anbindungen (je Workspace getrennt)

6. #6 **Google Kalender und Gmail** (Privat und Selbstständigkeit), OAuth, nur Lesen zum Start.
7. #7 **Arbeitskalender** (Job): vorher klären, ob der Arbeitgeber externe KI-Anbindung erlaubt. Bis dahin nur manueller Export.
8. #8 **GitHub**: privat und Firma getrennt, Issues, Projekte, Zyklusplanung lesen.
9. #9 **Kalender-Abgleich**: Privat als Busy-Blöcke in den Arbeitskalender spiegeln, Konflikte erkennen, freien gemeinsamen Block vorschlagen.
10. #10 **LinkedIn-Anbindung**: keine offene API für Jobsuche und Bewerbungsstatus. Weg über LinkedIn-Benachrichtigungsmails (Job-Alerts, Bewerbungsbestätigungen) und den Daten-Export. Browser-Automatisierung nur nach Prüfung der Nutzungsbedingungen.

## Epic C: Tagesablauf

11. #11 **Morgenbrief** als geplanter Task um 07:00: Aufgaben, Termine, Konflikte, Fristen, ruhigster Block.
12. #12 **Dashboard Heute** nach dem Entwurf (Stil `editorial-greeting`), Daten aus einem Datensatz, Zahlen berechnet.
13. #13 **Chat mit dem Assistenten** mit Workspace-Auswahl und Kostenanzeige je Antwort.
14. #14 **Fokus- und Energieplanung**: schwere Aufgaben in die produktiven Zeitfenster legen.
15. #15 **Wochenreview** und die Frage "Was habe ich gestern nicht geschafft?" mit automatischem Umplanen.

## Epic D: Posteingang

16. #16 **Mail-Triage**: Kategorien nach Absender und Inhalt, Bewerbungs-Mails nie automatisch archivieren.
17. #17 **Newsletter-Abmeldung** über List-Unsubscribe, immer erst als Vorschlag mit einem Klick bestätigen.
18. #18 **Mails zu Aufgaben**: Mails mit Handlungsbedarf werden Aufgaben mit Frist.

## Epic E: Fristen-Wächter

19. #19 **Wiederkehrende Fristen als Regeln** (Intervall, Vorlauf, Erinnerung), z. B. Haaranalyse für den MPU-Nachweis, Kontrolltermine nach OP, Umsatzsteuer-Voranmeldung.
20. #20 **Kalenderprüfung**: Fehlt zu einer fälligen Regel ein Termin, fragt der Assistent nach.
21. #21 **Schutz sensibler Daten**: verschlüsselt speichern, nicht an Dritttools weitergeben, nicht im Gedächtnis der anderen Workspaces.

## Epic F: Selbstständigkeit

22. #22 **Zeiterfassung** aus Kalender und Commits.
23. #23 **Rechnungen erzeugen** aus Zeiteinträgen, Entwurf, Prüfung, Freigabe, danach PDF. Versand nie automatisch.
24. #24 **Fristenübersicht** für Steuertermine und offene Rechnungen.

## Epic G: Bewerbung und Unterlagen

25. #25 **Personal Docs** mit Versionierung (Lebenslauf, Zeugnisse, Anschreiben-Bausteine).
26. #26 **Bewerbung zuschneiden** auf eine Stellenanzeige aus Unterlagen und Profil.
27. #27 **Job-Radar**: passende Stellen und laufende Bewerbungen aus #10.

## Epic H: Gedächtnis

28. #28 **Strukturiertes Gedächtnis** je Workspace, sichtbar und editierbar, plus Vektorsuche über Dokumente und Mails.

## Epic I: Entwicklungsumgebung

29. #29 **AGENTS.md mit Modellwahl**: siehe `AGENTS.md`. Skills-Repository und dieses Repo verwenden dieselbe Regel.
30. #30 **Graphify im Job-Workspace** getrennt vom privaten Repo einbinden.

## Epic J: Agent-Bühne (Inspiration: samsai.co)

31. #31 **Ereignisstrom**: Aktionslog als Live-Strom (Agent, Schritt, Workspace, Modell, Kosten), Grundlage für alle Ansichten.
32. #32 **Schrittleiste je Agent**: flache Ansicht, zeigt Issue, Branch, Commit, Push, Review als Linie. Zuerst bauen, echte Daten.
33. #33 **Freigabe-Karten**: „Hand heben" für Schreibaktionen mit Allow und Deny, Senden und Löschen bleibt gesperrt.
34. #34 **3D-Bühne**: ein Raum je Workspace, Schreibtisch je Agent, Karten steigen über dem Tisch auf (three.js oder CSS-3D), mit ruhiger Alternative bei reduzierter Bewegung.
40. #40 **Räumliche Oberfläche (Stil Studio)**: App-Hülle mit 3D-Raum, Ereignisstrom, Modellen und Freigabe-Karte. Siehe `docs/design/studio-sheet.md`.
38. #38 **Name-Tags über den Agenten**: jeder Mini-Charakter trägt über dem Kopf ein Schild mit seinem Squad-Namen (wie in Minecraft), darunter der aktuelle Schritt. Siehe `docs/squad.md`.

## Epic I, Nachtrag

35. #35 **Backlog, AGENTS.md und Design-Doku** regelkonform ins Repo bringen.
36. #36 **Graphify für dieses Repo**: Wissensgraph, den Coding-Agents zuerst fragen. Siehe `docs/graphify.md`.
37. #37 **Squad mit Farbnamen**: Gold, Blue, Amber, Coral, Slate, Violet, Ivory. Siehe `docs/squad.md`.
39. #39 **Docs zu den wichtigen Themen** (keine ADRs). Einstieg `docs/README.md`.
41. #41 **Ponytail und Caveman**: sparsam programmieren und antworten.
42. #42 **SCSS statt reinem CSS**: Tokens in `_tokens.scss`.
43. #43 **Räume und GitHub-Zuordnung**: siehe `docs/rooms.md`.

## Epic K: Persönliche Entwicklung (Privat)

45. #45 **Epic K**: Journal, Erinnerungen, Impuls und Reflexion für Motivation und Selbstwert. Nur Privat, freiwillig, abschaltbar.
46. #46 **Journal** im Privat-Workspace, verschlüsselt, nie im Graphen.
47. #47 **Erinnerungen** als Gedächtnis (Privat), mit Jahrestags-Hinweisen.
48. #48 **Spruch des Tages**: eigene Sammlung, nur belegte Zitate, kein Druck.
49. #49 **Wochenreflexion** für Selbstwert und Weiterentwicklung, ohne Diagnose.

## Epic L: Alltag und Reisen (Privat)

50. #50 **Epic L**: Wetter am Standort und Reisen mit Countdown. Freiwillig, Standort sensibel.
51. #51 **Wetter nach Standort**: nur auf Wunsch, grobe Position (ca. 10 km), Standard: fester Ort, nie als Verlauf gespeichert.
52. #52 **Nächste Reise mit Countdown** aus dem Privatkalender, mit Erinnerung für Packliste und Buchung.

