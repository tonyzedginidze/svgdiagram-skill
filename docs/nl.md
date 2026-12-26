# SVG Diagram voor AI-agenten

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · **Nederlands** · [Türkçe](./tr.md) · [Polski](./pl.md)

Vraag je agent om een diagram. De agent kiest een van de [1.073 sjablonen](https://svgdiagram.ai/nl/templates), vult je gegevens in en slaat het resultaat op als SVG. Als de dienst een bewerkbare kopie opslaat, kan iedereen met de link die kopie 30 dagen lang in de browser bewerken. Je kunt de skill gratis gebruiken, ook voor commerciële doeleinden. Je hebt geen account of API-sleutel nodig.

<a href="https://svgdiagram.ai/nl/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/nl/swot-quadrant-letter-badges-bullets.webp" width="460" alt="SWOT-analyse van Brightside, een start-up die maaltijdboxen levert" /></a>

## Installatie

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

De [CLI van skills](https://skills.sh) ondersteunt Claude Code, Cursor, Codex, Windsurf, Antigravity en andere agenten. Voor de skill heb je Node.js 18.3 of hoger en een netwerkverbinding nodig.

## Voorbeelden van opdrachten

- Breng het online bestelproces in kaart. Laat ook zien wat er gebeurt als een betaling mislukt of een artikel niet op voorraad is.
- Teken de architectuur van deze repository en sla het diagram op in dezelfde map als de README.
- Maak een tijdlijn van deze releaseopmerkingen.
- Maak een organogram op basis van `team.md`.
- Vergelijk onze drie abonnementen in een tabel.

Je agent kan zoeken naar een stroomdiagram, roadmap, grafiek, trechterdiagram, cyclus of mindmap. De agent kan ook de velden van een sjabloon bekijken en kleuren, lettertypen en andere opties kiezen. De maximale tekstlengte en het aantal toegestane items verschillen per sjabloon.

## Probeer een volledig voorbeeld

Kloon deze repository en voer de volgende opdrachten uit in de nieuwe map om `design.json`, `content.json` en `swot.svg` te maken. Pas de tekst in `content.json` aan en voer de laatste opdracht opnieuw uit om je eigen analyse te tekenen.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language nl
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language nl > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language nl --parameters content.json --out swot.svg
```

Gebruik dezelfde waarde voor `--language` bij het zoeken, het opvragen van sjabloongegevens en het renderen. Je kunt kiezen uit `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` of `pl`. De keuze bepaalt de voorbeelden, vaste labels en typografie. De tekst die je zelf invoert blijft ongewijzigd. Voor Han-tekens die in meerdere talen voorkomen, kies je `zh-Hans` voor vereenvoudigd Chinees, `zh-Hant` voor traditioneel Chinees, `ja` voor Japans of `ko` voor Koreaans. Zonder taalcode herkent de renderer Japans aan kana, Koreaans aan hangul en traditioneel Chinees aan bopomofo. Als er alleen Han-tekens staan, gebruikt de renderer de vereenvoudigde Chinese vormen.

In `design.json` bevat `example` bewerkbare voorbeeldgegevens in de gevraagde taal. In `guidance` staan Engelstalige schrijfinstructies voor de agent. Bewerk de waarden die naar `content.json` zijn gekopieerd. Laat de veldnamen intact en gebruik alleen de waarden die `parameterSchema` toestaat.

## Waar gaan je gegevens naartoe?

Je agent bereidt de gegevens voor. Het [meegeleverde Node.js-script](../skills/svgdiagram) stuurt de inhoud van het diagram via HTTPS naar de gehoste MCP-server op `api.svgdiagram.ai`. Het script heeft geen externe pakketten nodig en slaat het SVG-bestand op je computer op, ook als de server de optionele bewerkingslink (`editUrl`) weglaat. Stel `SVGDIAGRAM_MCP_URL` in om een ander eindpunt te kiezen. Wil je renderen zonder gegevens naar svgdiagram.ai te sturen? Gebruik dan de apart verkrijgbare [lokale CLI, agentskill of MCP-server via stdio](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/nl.md).

## Gehoste MCP-server

Verbind je agent rechtstreeks met dezelfde bibliotheek. Je hebt geen account nodig.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

De code van de skill is beschikbaar onder de [MIT-licentie](../LICENSE).
