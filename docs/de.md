# SVG Diagram für deinen KI-Agenten

[English](../README.md) · [简体中文](./zh-Hans.md) · **Deutsch** · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Beschreibe deinem Agenten das gewünschte Diagramm. Er wählt eine von [1.073 Vorlagen](https://svgdiagram.ai/de/templates), füllt sie mit deinen Inhalten und speichert das Ergebnis als SVG. Speichert der Dienst eine bearbeitbare Kopie, kann jeder mit dem Link diese Kopie 30 Tage lang im Browser anpassen. Die Nutzung ist auch für kommerzielle Zwecke kostenlos. Du brauchst weder ein Konto noch einen API-Schlüssel.

[![SWOT-Analyse des Kochbox-Start-ups Brightside](https://svgdiagram.ai/examples/de/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/de/edit/swot-quadrant-letter-badges-bullets)

## Installation

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

Die [skills-CLI](https://skills.sh) unterstützt unter anderem Claude Code, Cursor, Codex, Windsurf und Antigravity. Der Skill benötigt Node.js ab Version 18.3 und einen Internetzugang.

## Beispiele für Aufträge

- Zeichne den Bestellablauf im Onlineshop. Zeige auch, was passiert, wenn eine Zahlung fehlschlägt oder ein Artikel ausverkauft ist.
- Stelle die Architektur dieses Repositorys grafisch dar und speichere die Datei neben der README.
- Erstelle aus diesen Versionshinweisen eine Zeitleiste.
- Erstelle ein Organigramm anhand der Datei `team.md`.
- Vergleiche unsere drei Tarife in einer Tabelle.

Der Agent kann nach Flussdiagrammen, Roadmaps, Diagrammen für Zahlenreihen, Trichtern, Kreisläufen und Mindmaps suchen. Er liest die Feldvorgaben und wählt Farben, Schriften und weitere Optionen. Jede Vorlage hat eigene Grenzen für Textlänge und Anzahl der Einträge.

## Vollständiges Beispiel

Führe die folgenden Befehle im Stammverzeichnis des frisch geklonten Repositorys aus. Sie erstellen `design.json`, `content.json` und `swot.svg`. Ändere die Texte in `content.json` und wiederhole den letzten Befehl für deine eigene Analyse.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language de
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language de > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language de --parameters content.json --out swot.svg
```

Verwende für Suche, Vorlagendetails und Ausgabe denselben Wert für `--language`. Du kannst zwischen `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` und `pl` wählen. Die Sprache bestimmt Beispiele, feste Beschriftungen und Schriftzeichen. Eigene Texte bleiben erhalten. Bei gemeinsamen Han-Schriftzeichen steht `zh-Hans` für vereinfachtes Chinesisch, `zh-Hant` für traditionelles Chinesisch, `ja` für Japanisch und `ko` für Koreanisch. Ohne Sprachangabe erkennt der Renderer Japanisch an Kana, Koreanisch an Hangul und traditionelles Chinesisch an Bopomofo. Bei reinen Han-Zeichen verwendet er die vereinfachten chinesischen Formen.

In `design.json` enthält das Feld `example` bearbeitbare Beispieldaten in der gewünschten Sprache. In `guidance` stehen englische Schreibhinweise für den Agenten. Bearbeite die nach `content.json` kopierten Inhalte und halte dich an die Feldnamen und zulässigen Werte in `parameterSchema`.

## Verarbeitung deiner Daten

Dein Agent bereitet die Daten vor. Das [mitgelieferte Node.js-Skript](../skills/svgdiagram) sendet den Diagramminhalt per HTTPS an den gehosteten MCP-Server unter `api.svgdiagram.ai`. Es kommt ohne externe Pakete aus und speichert die SVG-Datei lokal, auch wenn der Server keinen Bearbeitungslink (`editUrl`) zurückgibt. Mit `SVGDIAGRAM_MCP_URL` kannst du einen anderen Endpunkt auswählen. Möchtest du ohne Datenübertragung an svgdiagram.ai rendern, nutze [die lokale CLI, den lokalen Agenten-Skill oder den stdio-MCP-Server](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/de.md) aus dem separaten Projekt.

## Gehosteter MCP-Server

Dein Agent kann auch ohne Konto direkt auf dieselbe Vorlagenbibliothek zugreifen.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Für den Code des Skills gilt die [MIT-Lizenz](../LICENSE).
