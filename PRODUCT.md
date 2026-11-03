# PRODUCT

## Was es ist

Ein persönlicher Assistent für eine einzelne Person. Er plant, sortiert, erinnert und baut Dinge, mit einem Squad aus sieben Agenten. Er arbeitet in drei getrennten Workspaces: Job, Selbstständigkeit, Privat.

## Für wen

der Nutzer selbst, als Entwickler und Selbstständiger, der Web-Technik kennt. Nutzer sind nicht Dritte. Alle Daten gehören ihm.

## Die eine Aufgabe jeder Oberfläche

Zeigen, was gerade passiert, und der Nutzer die Kontrolle lassen. Schreibaktionen gehen nur über eine Freigabe. Senden und Löschen sind nie automatisch.

## Leitsätze

- **Getrennt heißt getrennt.** Ein Workspace sieht nie Inhalte eines anderen. Nur Zeitblöcke sind übergreifend.
- **Lesen frei, Schreiben mit Bestätigung, Senden und Löschen nie automatisch.**
- **Jede Aktion ist sichtbar:** Ereignisstrom, Aktionslog mit Workspace, Agent, Modell und Kosten.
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

## Stack

TypeScript mit Next.js, Postgres mit pgvector, Claude API, three.js für den Raum.

## Offene Entscheidungen

- Produktname (noch „Assistent“, Arbeitsname).
- Ob die Ansicht „Heute“ die Serif-Begrüßung aus `editorial-greeting` behält.
