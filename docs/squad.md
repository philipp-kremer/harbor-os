# Squad

Feste Agenten mit Farbnamen. Keine Personennamen. Der Name ist überall derselbe Bezeichner: in `.claude/agents/`, im Aktionslog, im Ereignisstrom (#31), in der Schrittleiste (#32) und auf dem Name-Tag der 3D-Bühne (#34, #38).

| Name | Rolle | Modell | Kennfarbe | Macht |
| --- | --- | --- | --- | --- |
| **Gold** | Lead | Opus | `#c9a227` | Issues zerlegen, Architektur, Arbeit verteilen, letztes Review |
| **Blue** | Builder | Sonnet | `#3b6fd8` | Code schreiben und ändern, Migrationen |
| **Amber** | Scout | Haiku | `#e08a1e` | Suchen, Graph fragen, zusammenfassen, Commit-Texte |
| **Coral** | Design | Sonnet | `#e5735c` | Oberflächen nach Stil Studio, UI-Prüfungen |
| **Slate** | Tester | Sonnet | `#64748b` | Tests, Akzeptanzkriterien, Browserprüfung |
| **Violet** | Wächter | Opus | `#7c5cc4` | Sicherheit, Isolation, Freigaben, sensible Daten |
| **Ivory** | Chronist | Haiku | `#e9e4d4` | Docs und Graphify-Graph aktuell halten |

Die Modelle folgen der Modellwahl in `AGENTS.md`: Standard Sonnet, Haiku für Suchen und Zusammenfassen, Opus nur für Architektur und Sicherheit.

## Ablauf eines Issues

```
Gold plant  →  Amber sucht (Graph zuerst)  →  Blue baut / Coral gestaltet
            →  Slate testet  →  Violet prüft (wenn Zugänge, Daten, Freigaben)
            →  Ivory aktualisiert Docs und Graph  →  Gold reviewt, Merge nach develop
```

- Kleine Issues brauchen nicht jeden Schritt. Gold entscheidet, wer dran ist.
- Scheitert ein Agent zweimal, übernimmt die nächste Modellstufe (Amber → Blue → Gold).
- Senden und Löschen bleibt für alle gesperrt. Schreibaktionen heben die Hand (#33).

## Aufrufen

In Claude Code: „lass Amber suchen, wo …" oder `@gold plane #12`. Die Definitionen liegen in `.claude/agents/<name>.md`. Copilot liest den Squad aus `AGENTS.md`.

## Im Produkt: Name-Tags auf der Bühne (#38)

Jeder Mini-Charakter in der 3D-Welt trägt ein Schild über dem Kopf, wie in Minecraft.

```
        ┌───────────────────┐
        │ ● Amber            │   ← Punkt in Kennfarbe, Name weiß, 600
        │   #12 · sucht      │   ← aktueller Schritt, klein, 400, 70 % Deckkraft
        └───────────────────┘
               ▲
             (Figur)
```

- **Plakette:** Schwarz mit 62 % Deckkraft (dunkel 72 %), Radius 6, kein Schatten, kein Glow. Text Instrument Sans, Schritt in JetBrains Mono, tabellarische Ziffern. So umgesetzt im Prototyp `docs/design/studio-prototype.html`.
- **Billboard:** dreht sich immer zur Kamera, bleibt auf dem Bildschirm zwischen 11 und 16 px Schriftgröße, egal wie weit gezoomt ist.
- **Status aus dem Ereignisstrom:** zweite Zeile ist der letzte Schritt des Agenten (`#<issue> · <schritt>`). Ohne Aufgabe steht dort `frei`.
- **Hand heben:** wartet ein Agent auf Freigabe, hebt die Figur die Hand und die zweite Zeile wird `wartet auf dich`. Klick auf das Schild öffnet die Freigabe-Karte.
- **Überlappung:** Schilder weichen sich vertikal aus, das vordere liegt oben. Verdeckte Figuren zeigen ihr Schild trotzdem, mit 40 % Deckkraft.
- **Ruhige Ansicht:** bei `prefers-reduced-motion` und in der flachen Schrittleiste steht derselbe Name als Text in der Zeile, ohne Bewegung.
- **Zugänglich:** jede Figur hat ein Label „Amber, Scout, sucht in #12". Tastatur: Tab springt von Agent zu Agent.
- **Farbe:** die Kennfarbe ist nur der Punkt. Workspace-Farben (Job blau, Selbstständigkeit rosé, Privat grün) gehören zum Raum, nicht zum Agenten.

Umsetzung: three.js mit `CSS2DRenderer` (HTML-Schild über der Figur, scharf und zugänglich) oder Sprite-Text. Empfehlung: `CSS2DRenderer`, weil das Schild dann normales HTML ist und dieselben Schriften und Labels nutzt wie das Dashboard.
