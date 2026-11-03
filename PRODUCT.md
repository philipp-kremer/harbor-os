# PRODUCT: Stellwerk

## Was es ist

Stellwerk ist ein persönlicher Assistent für eine einzelne Person. Er plant, sortiert, erinnert und baut Dinge, mit einem Squad aus sieben Agenten. Er begleitet die Arbeit und das Privatleben: Job, Selbstständigkeit und Privat sind getrennte Workspaces.

## Für wen

der Nutzer selbst, als Entwickler und Selbstständiger, der Web-Technik kennt. Nutzer sind nicht Dritte. Alle Daten gehören ihm.

## Arbeit und Leben

Stellwerk hilft beruflich und privat. Im Privat-Workspace unterstützt es Motivation, Reflexion, Selbstwert und Weiterentwicklung: Journal, Erinnerungen, ein Impuls am Morgen, Wochenreflexion (Epic K, #45–#49). Dazu Alltagshilfen wie Wetter am Standort und Reise-Countdown (Epic L, #50–#52). Diese Funktionen sind freiwillig, einzeln abschaltbar und sensibel behandelt.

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

## Stil

Stil Studio, siehe `docs/design/studio-sheet.md`. Prototyp: `docs/design/studio-prototype.html`. Styles in SCSS, Tokens in `_tokens.scss` (#42). Die Figuren des Squads heißen nach Farben und stehen für echte Rollen.

## Nicht-Ziele

- Keine Veröffentlichung, kein Mehrbenutzer-Betrieb. Es ist ein Werkzeug für eine Person.
- Keine Anbindung an Dienste, die der Arbeitgeber nicht erlaubt hat. Der Arbeitskalender bleibt bis zur Klärung aus (#7).
- Keine automatische Newsletter-Abmeldung und keine automatische Archivierung von Bewerbungs-Mails.
- Kein Ersatz für ein Projektmanagement-Tool des Arbeitgebers.
- Keine Therapie, keine Diagnose, kein Ersatz für professionelle Hilfe.

## Name

Stellwerk: die Zentrale, die Abläufe überwacht und Schreibaktionen freigibt. Vor einer Veröffentlichung Namensrechte und Domain prüfen. Es gibt andere Projekte mit diesem Namen auf GitHub.

## Stack

TypeScript mit Next.js, Postgres mit pgvector, Claude API, three.js für den Raum.

## Offene Entscheidungen

- Datenweg für Journal und Reflexion: rein lokal, oder über die Claude API nach Freigabe je Vorgang. Die Antwort bestimmt, was in #46 und #49 gebaut wird.
- Ob die Ansicht „Heute“ die Serif-Begrüßung aus `editorial-greeting` behält.
