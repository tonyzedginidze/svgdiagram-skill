# Umiejętność SVG Diagram dla agentów AI

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · **Polski**

Poproś agenta o diagram. Agent wybierze jeden z [1073 szablonów](https://svgdiagram.ai/pl/templates), wypełni go Twoją treścią i zapisze plik SVG. Jeśli usługa zapisze kopię do edycji, każda osoba z linkiem będzie mogła edytować ją w przeglądarce przez 30 dni. Z tej umiejętności możesz korzystać bezpłatnie, również komercyjnie. Nie potrzebujesz konta ani klucza API.

<a href="https://svgdiagram.ai/pl/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/pl/swot-quadrant-letter-badges-bullets.webp" width="460" alt="Analiza SWOT firmy Brightside, startupu dostarczającego zestawy składników do przygotowania posiłków" /></a>

## Instalacja

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[Narzędzie skills CLI](https://skills.sh) obsługuje Claude Code, Cursor, Codex, Windsurf, Antigravity i innych agentów. Do korzystania z umiejętności potrzebujesz Node.js w wersji 18.3 lub nowszej oraz dostępu do sieci.

## Przykładowe polecenia dla agenta

- Narysuj przebieg zamówienia online. Uwzględnij sytuacje, w których płatność się nie powiedzie lub zabraknie towaru.
- Narysuj architekturę tego repozytorium i zapisz diagram w tym samym katalogu co plik README.
- Przedstaw informacje o tych wydaniach na osi czasu.
- Na podstawie pliku `team.md` utwórz schemat organizacyjny.
- Porównaj nasze trzy plany cenowe w tabeli.

Agent może wyszukać schemat blokowy, plan działania, wykres, lejek, diagram cyklu lub mapę myśli. Może też sprawdzić pola szablonu oraz wybrać kolory, czcionki i inne ustawienia. Każdy szablon ma własne ograniczenia dotyczące długości tekstu i liczby elementów.

## Wypróbuj pełny przykład

W świeżo sklonowanym repozytorium uruchom poniższe polecenia, aby utworzyć pliki `design.json`, `content.json` i `swot.svg`. Zmień tekst w pliku `content.json` i ponownie uruchom ostatnie polecenie, aby narysować własną analizę.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language pl
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language pl > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language pl --parameters content.json --out swot.svg
```

Przy wyszukiwaniu, pobieraniu szczegółów szablonu i renderowaniu podawaj tę samą wartość opcji `--language`. Do wyboru masz `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` lub `pl`. Od tego ustawienia zależą przykłady, stałe etykiety i typografia. Wpisany przez Ciebie tekst pozostaje bez zmian. W przypadku znaków Han wspólnych dla kilku języków wybierz `zh-Hans` dla chińskiego uproszczonego, `zh-Hant` dla chińskiego tradycyjnego, `ja` dla japońskiego lub `ko` dla koreańskiego. Jeśli nie podasz tagu języka, silnik rozpozna japoński po znakach kana, koreański po znakach hangul, a chiński tradycyjny po znakach bopomofo. Jeśli tekst zawiera wyłącznie znaki Han, domyślnie użyje uproszczonych form chińskich.

W pliku `design.json` pole `example` zawiera przykładowe dane w wybranym języku, które możesz edytować. Pole `guidance` zawiera wskazówki dla agenta w języku angielskim dotyczące tworzenia treści. Edytując wartości skopiowane do `content.json`, zachowaj nazwy pól i używaj tylko wartości dozwolonych przez `parameterSchema`.

## Dokąd trafiają Twoje dane?

Agent przygotowuje dane. [Dołączony skrypt Node.js](../skills/svgdiagram) wysyła treść diagramu przez HTTPS do serwera MCP pod adresem `api.svgdiagram.ai`. Skrypt nie wymaga zewnętrznych pakietów i zapisuje otrzymany plik SVG na Twoim komputerze, nawet jeśli serwer nie zwróci opcjonalnego linku do edycji (`editUrl`). Aby wybrać inny punkt końcowy, ustaw `SVGDIAGRAM_MCP_URL`. Jeśli chcesz renderować bez wysyłania danych do svgdiagram.ai, skorzystaj z dostępnych oddzielnie [lokalnego narzędzia CLI, umiejętności dla agenta lub serwera MCP korzystającego ze stdio](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/pl.md).

## Zdalny serwer MCP

Połącz agenta bezpośrednio z tą samą biblioteką szablonów. Nie potrzebujesz konta.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Kod tej umiejętności jest dostępny na [licencji MIT](../LICENSE).
