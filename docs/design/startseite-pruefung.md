# Prüfung der Startseite (#12)

Stand: 2026-11-03. Erzeugt mit `npm run check:startseite` (Playwright, Chromium, Skript `scripts/check-startseite.ts`). Die Prüfung läuft nicht in `npm test`, weil sie einen Browser braucht. Sie baut die App, startet sie, füllt die Liste (7 Aufgaben, eine erledigt) und prüft hell und dunkel bei 1440, 768 und 390 Pixel.

`lint.mjs`, `inspect.mjs` und `impeccable` gibt es im Repo nicht, deshalb das eigene Skript.

## Ergebnis

Keine Befunde. Es war keine Korrektur am Code nötig.

| Prüfung | Ergebnis |
|---|---|
| Kontrast aller Textfarben (inkl. Platzhalter, erledigte Aufgaben, aktiver Workspace-Schalter) | alle über Soll |
| Horizontaler Überlauf (`scrollWidth` gleich `clientWidth`), 6 Kombinationen | keiner |
| Ziele (Buttons, Eingabe, Checkbox-Label) mindestens 44 Pixel hoch | alle erfüllt |
| Konsolenfehler und Seitenfehler | keine |

## Kontrast (WCAG 2.x)

Soll: 4,5 zu 1 für Fließtext, 3 zu 1 ab 24 Pixel (oder 18,66 Pixel fett).

| Thema | Text auf Grund | Soll | Ist | Wo |
|---|---|---|---|---|
| hell | `#121726` auf `#f3f5fa` | 3:1 (groß) | 16,37 | Begrüßung (h1) |
| hell | `#121726` auf `#f3f5fa` | 4,5:1 | 16,37 | Markenname |
| hell | `#121726` auf `#ffffff` | 4,5:1 | 17,85 | Panel-Überschriften |
| hell | `#121726` auf `#f7f8fc` | 4,5:1 | 16,82 | Code-Beispiel |
| hell | `#687089` auf `#f3f5fa` | 4,5:1 | 4,51 | Datum, "Noch ohne Daten" (knapp) |
| hell | `#687089` auf `#ffffff` | 4,5:1 | 4,92 | Hinweise, Zähler, erledigte Aufgaben, Schalter |
| hell | `#687089` auf `#f7f8fc` | 4,5:1 | 4,64 | Platzhalter im Eingabefeld |
| hell | `#ffffff` auf `#121726` | 4,5:1 | 17,85 | aktiver Workspace |
| hell | `#ffffff` auf `#2f62f0` | 4,5:1 | 5,09 | Button "Hinzufügen" |
| dunkel | `#e9edf7` auf `#0d111b` | 3:1 (groß) | 16,10 | Begrüßung (h1) |
| dunkel | `#e9edf7` auf `#0d111b` | 4,5:1 | 16,10 | Markenname |
| dunkel | `#e9edf7` auf `#141a28` | 4,5:1 | 14,83 | Panel-Überschriften |
| dunkel | `#e9edf7` auf `#192033` | 4,5:1 | 13,83 | Code-Beispiel |
| dunkel | `#9aa3bb` auf `#0d111b` | 4,5:1 | 7,48 | Datum, "Noch ohne Daten" |
| dunkel | `#9aa3bb` auf `#141a28` | 4,5:1 | 6,90 | Hinweise, Zähler, erledigte Aufgaben, Schalter |
| dunkel | `#9aa3bb` auf `#192033` | 4,5:1 | 6,43 | Platzhalter im Eingabefeld |
| dunkel | `#141a28` auf `#e9edf7` | 4,5:1 | 14,83 | aktiver Workspace |
| dunkel | `#0d111b` auf `#6d93ff` | 4,5:1 | 6,53 | Button "Hinzufügen" |

## Screenshots (Befunde)

- 1440: zwei Spalten, Header mit Schalter rechts, saubere Abstände, nichts abgeschnitten.
- 768: eine Spalte (Umbruch bei 900), Schalter über die volle Breite, Panels ohne Überlauf.
- 390: eine Spalte, Schalter und Eingabe samt Button passen in die Zeile, lange Aufgabentexte brechen um (`overflow-wrap: anywhere`).
- Dunkel wirkt wie hell: gleiche Hierarchie, durchgestrichene erledigte Aufgaben bleiben lesbar.
- Plan, "Danach" und "Erledigt" sind klar getrennt.

## Offen (keine Korrektur, weil Designentscheidung oder außerhalb der Aufgabe)

- Hell: Grau `#687089` auf dem Seitenhintergrund hat nur 4,51 zu 1. Besteht knapp. Wer `--muted` oder `--bg` ändert, fällt durch. Das Skript fängt das ab.
- Nicht-Text-Kontrast (WCAG 1.4.11, 3 zu 1): Rand des Eingabefelds (`--line` auf `--panel-2`) liegt bei etwa 1,2 zu 1. Das Feld ist über Hintergrund und Platzhalter erkennbar, der Rand allein reicht nicht. Entscheidung über einen dunkleren Rand liegt bei der Nutzer.
- Nicht geprüft: Hover- und Fokuszustände, Kontrast der Fokus-Outline, Tastaturbedienung, Bildschirmleser, Reduced Motion.
