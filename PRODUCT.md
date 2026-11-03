# PRODUCT: Harbor OS

## Was es ist

Harbor OS ist ein persönlicher Assistent für eine einzelne Person. Er plant, sortiert, erinnert und baut Dinge, mit einem Squad aus sieben Agenten. Er begleitet die Arbeit und das Privatleben: Job, Selbstständigkeit und Privat sind getrennte Workspaces.

## Für wen

der Nutzer selbst, als Entwickler und Selbstständiger, der Web-Technik kennt. Nutzer sind nicht Dritte. Alle Daten gehören ihm.

## Arbeit und Leben

Harbor OS hilft beruflich und privat. Im Privat-Workspace unterstützt es Motivation, Reflexion, Selbstwert und Weiterentwicklung: Journal, Erinnerungen, ein Impuls am Morgen, Wochenreflexion (Epic K, #45–#49). Dazu Alltagshilfen wie Wetter am Standort und Reise-Countdown (Epic L, #50–#52). Diese Funktionen sind freiwillig, einzeln abschaltbar und sensibel behandelt.

Für diesen Bereich gilt zusätzlich:
- Keine Diagnosen und keine Therapie-Rolle. Der Assistent beschreibt Muster, deutet sie nicht.
- Bei Hinweisen auf Krise oder starke Belastung verweist er auf menschliche Hilfe.
- Kein Druck: keine Serien, keine Schuldgefühle bei verpassten Tagen.
- Journal-Inhalte verlassen das Gerät nur nach Freigabe je Vorgang.

## Die eine Aufgabe jeder Oberfläche

Zeigen, was gerade passiert, und der Nutzer die Kontrolle lassen. Schreibaktionen gehen nur über eine Freigabe. Senden und Löschen sind nie automatisch.

## Leitsätze

- **Getrennt heißt getrennt.** Ein Workspace sieht nie Inhalte eines anderen. Nur Zeitblöcke sind übergreifend.
- **Lesen frei, Schreiben mit Bestätigung, Senden und Löschen nie automatisch.**
- **Jede Aktion ist sichtbar:** Ereignisstrom, Aktionslog mit Workspace, Agent, Modell und Kosten.
- **Wachsen statt Druck.** Im Privaten geht es um Entwicklung, nicht um Leistung.
- **Ruhig statt laut.** Die Oberfläche soll sich wie ein Arbeitsraum anfühlen, nicht wie ein Spiel. Der 3D-Raum ist Orientierung, die Liste ist die gleichwertige ruhige Ansicht.
- **Ehrlich über Kosten.** Modelle und Tagesbudget stehen immer sichtbar.
- **Sprache:** Deutsch, in Oberflächen und Docs. Code-Bezeichner englisch.

## Ausführung der Agenten (Vorschlag, noch zu bestätigen)

Harbor OS ruft die Claude API nicht mit eigenen API-Keys auf. Die Agenten laufen als Claude-Code-Sitzungen auf dem eigenen Rechner, mit dem normalen Login. Harbor OS startet diese Sitzungen, liest ihre Ereignisse über Hooks und zeigt sie im Raum. Schreibaktionen gehen über eine Freigabe-Karte, die Harbor OS über einen Hook auslöst.

- Jeder Workspace hat seinen eigenen Squad, eigene Räume, eigenen Gedächtnis-Ordner und eigene CLAUDE.md. Sitzungen starten im Ordner des Workspaces, mit einem eigenen Konfigurationsverzeichnis (`CLAUDE_CONFIG_DIR`, vor der Umsetzung prüfen).
- Job-Agenten laufen nur, wenn der Arbeitgeber es erlaubt (#7).
- Folge: Es gibt keine Kosten in Euro je Aufruf. Das Kostenlimit (#4, #5) wird zu einer Nutzungsanzeige (Limits, Verbrauch, Herunterstufen bei hohem Verbrauch). Ob das so gewollt ist, bestätigt der Nutzer.
- Vor dem Bau von Harbor OS-Laufzeit prüfe ich die aktuellen Nutzungsbedingungen, ob ein eigenes Werkzeug die Anmeldung über das Abo nutzen darf. Für den persönlichen Gebrauch von Claude Code auf dem eigenen Rechner ist das der vorgesehene Weg.

## Stil

Stil Studio, siehe `docs/design/studio-sheet.md`. Prototyp: `docs/design/studio-prototype.html`. Styles in SCSS, Tokens in `_tokens.scss` (#42). Die Figuren des Squads heißen nach Farben und stehen für echte Rollen.

## Nicht-Ziele

- Keine Veröffentlichung, kein Mehrbenutzer-Betrieb. Es ist ein Werkzeug für eine Person.
- Keine Anbindung an Dienste, die der Arbeitgeber nicht erlaubt hat. Der Arbeitskalender bleibt bis zur Klärung aus (#7).
- Keine automatische Newsletter-Abmeldung und keine automatische Archivierung von Bewerbungs-Mails.
- Kein Ersatz für ein Projektmanagement-Tool des Arbeitgebers.
- Keine Therapie, keine Diagnose, kein Ersatz für professionelle Hilfe.

## Name

Harbor OS: die Zentrale, die Abläufe überwacht und Schreibaktionen freigibt. Vor einer Veröffentlichung Namensrechte und Domain prüfen. Es gibt andere Projekte mit diesem Namen auf GitHub.

## Stack

TypeScript mit Next.js, Postgres mit pgvector, Claude API, three.js für den Raum.

## Entschieden

- **Ausführung (#4, #5):** Die Agenten laufen als Claude-Code-Sitzungen auf dem eigenen Rechner mit dem normalen Login. Harbor OS startet und beobachtet sie. Es gibt keine API-Keys und keine Euro-Beträge je Aufruf. Das Kostenlimit ist eine Nutzungsanzeige mit Herunterstufen bei hohem Verbrauch. Vor dem Bau der Laufzeit wird geprüft, ob das Abo-Login für ein eigenes Werkzeug zulässig ist.
- **Datenweg Journal und Reflexion (#46, #49):**
  - Q1: Journal-Einträge sind verschlüsselt auf dem Gerät gespeichert, mit einem Schlüssel, der nur beim Nutzer liegt. Nie im Klartext in Repos, Logs oder dem Graphen. Wiederherstellung über eine Sicherung, die der Nutzer selbst verwahrt.
  - Q2: Auswertung nur lokal, mit einem Modell auf dem eigenen Server. Eine Auswertung über Claude ist ausdrücklich nur pro Eintrag freigegeben. Ohne Freigabe findet sie nicht statt.
  - Q3: Stimmung, Energie und Erledigtes werden als Zahlen ausgewertet, Durchschnitt und Trend, ohne Sprachmodell. Der Assistent zeigt Kurven, er deutet sie nicht.
  - Q4: Journal-Inhalte gelangen nie in eine Agenten-Sitzung oder ein Transkript. Agenten sehen nur Zahlen aus der Auswertung.

## Offene Entscheidungen

- Keine offenen Grundsatzentscheidungen. Der Name Harbor OS gilt, Namensrechte und Domain vor einer Veröffentlichung prüfen.
