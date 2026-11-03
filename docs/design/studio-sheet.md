# Stilblatt „Studio“

Design-Richtung der App-Oberfläche ab #40. Inspiration: die Marketing-Screens von SAMS (samsai.co). Übernommen wird die Idee (heller Arbeitsraum, isometrischer 3D-Raum mit Figuren, Ereignisstrom, Freigabe-Karte), nicht das Produkt: eigener Name, eigenes Zeichen, eigene Figuren, eigene Farben. Prototyp: `docs/design/studio-prototype.html`.

Löst `editorial-greeting` für die App-Hülle ab. Offen: ob die Ansicht „Heute“ ihre Serif-Begrüßung behält.

## Aufbau

```
┌ Zeichen · Assistent ─────── Ziel eingeben … ⌘K ─────── Beispieldaten · Uhrzeit ┐
│ Leiste │ Explorer      │ Raum (3D, isometrisch)              │ Modelle heute    │
│        │ Workspaces    │ Objekte mit Schild, Figuren mit     │ Freigabe-Karte   │
│        │ Squad         │ Name-Tag                            │ Ausgewählter     │
│        │ Repo          ├─────────────────────────────────────┤ Agent            │
│        │               │ Ereignisstrom │ Steuerung │ Dienste │                  │
└────────┴───────────────┴─────────────────────────────────────┴──────────────────┘
```

- Desktop: ein Bildschirm, nichts scrollt außer Explorer, Ereignisstrom und rechte Spalte.
- Unter 1280 px rutscht die rechte Spalte unter den Raum. Unter 900 px wird der Explorer zur waagrechten Leiste, Ziele mindestens 44 px. Unter 600 px nur noch Name-Tags im Raum, Objekt-Schilder aus.
- Umschalter „Raum / Liste“: die Liste ist die ruhige Ansicht (#32) und Pflicht bei reduzierter Bewegung oder ohne WebGL.

## Tokens

Als SCSS in `docs/design/studio-tokens.scss` (#42).

| Token | Hell | Dunkel | Wofür |
| --- | --- | --- | --- |
| `--bg` | `#f3f5fa` | `#0d111b` | Seite |
| `--wash` | `#dfe7ff` | `#16244d` | weicher Farbschleier oben rechts und unten links |
| `--panel` | `#ffffff` | `#141a28` | Panels |
| `--line` | `#e4e8f1` | `#242c40` | Ränder |
| `--text` / `--muted` | `#121726` / `#687089` | `#e9edf7` / `#9aa3bb` | Schrift |
| `--accent` | `#2f62f0` | `#6d93ff` | Primärbutton, aktive Auswahl, Sonnet-Balken |
| `--ok` / `--warn` / `--bad` | `#1f9d55` / `#c27a00` / `#d23c3c` | heller | Status |
| `--tag-bg` | Schwarz 62 % | Schwarz 72 % | Name-Tags |

Panels: Radius 16, Rand 1 px, sehr weicher Schatten. Karten in Panels: Radius 10–12, nur Rand.

Schrift: Instrument Sans (400, 500, 600) für alles, JetBrains Mono für Ereignisstrom, Pfade, Schritte im Name-Tag. Zahlen mit tabellarischen Ziffern, Einheiten dabei, Summen aus den Zeilen berechnet.

## Der Raum

- three.js, orthografische Kamera von vorne rechts oben, weiche Schatten, kein Bloom.
- Boden und zwei niedrige Wände in Seitenfarbe, Möbel in echten Materialien (Holz, Metall, dunkle Bildschirme).
- Jedes Objekt steht für ein echtes Konzept und hat ein Schild (Punkt, Titel, eine Zeile):

| Objekt | Konzept | Agent |
| --- | --- | --- |
| Schreibtisch | Code, Issue-Branch | Blue |
| Whiteboard | Planung, Schritte | Gold |
| Tresor | Gedächtnis je Workspace (#28) | Ivory |
| Regal | Skills | Amber |
| Design-Board | UI | Coral |
| Kanban | Aufgaben | Slate |
| Freigabe-Schleuse | Freigaben (#3, #33) | Violet |

- Figuren: runder Körper und Kopf in der Kennfarbe des Agenten, dunkles Visier, zwei helle Augen. Leichtes Wippen, Kopf dreht sich, Amber läuft zwischen Regal und Tresor. Alles aus bei `prefers-reduced-motion`.
- Wartet ein Agent auf Freigabe, hebt die Figur die Hand und der Name-Tag bekommt einen gelben Rand. Spezifikation der Name-Tags: `docs/squad.md`.
- Ein Raum je Workspace. Wechseln zeigt nur den anderen Raum, keine Inhalte wandern mit.

## Farbe

- Kennfarben der Agenten nur auf Figuren, Punkten und Namen im Ereignisstrom. Ivory nutzt im Text die dunklere Tinte `#a0957a`.
- Workspace-Farben (Job blau, Selbstständigkeit rosé, Privat grün) nur für Initialen und Chips.
- Ein gefüllter Primärbutton je Bildschirm, in Akzentblau.

## Verboten

- Den Namen, das Logo oder die Figuren von SAMS übernehmen.
- Glas-Panels mit Unschärfe, Glow um Figuren, Regenbogen-Verläufe. Der Farbschleier im Hintergrund ist die einzige Fläche mit Verlauf.
- Emojis, Lorem ipsum, erfundene Kennzahlen ohne Hinweis. Prototyp-Daten tragen sichtbar „Beispieldaten“.
- Senden und Löschen als Button, der etwas auslöst. Sie stehen in der Freigabe-Karte als gesperrt.
