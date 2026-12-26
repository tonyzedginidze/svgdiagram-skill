# Skill di SVG Diagram

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · **Italiano** · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Chiedi al tuo agente di creare un diagramma. L’agente sceglie uno dei [1073 modelli](https://svgdiagram.ai/it/templates), lo compila con i tuoi contenuti e salva un file SVG. Se il servizio salva una copia modificabile, chiunque abbia il link può modificarla nel browser per 30 giorni. La skill è gratuita anche per uso commerciale. Non servono un account o una chiave API.

<a href="https://svgdiagram.ai/it/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/it/swot-quadrant-letter-badges-bullets.webp" width="460" alt="Analisi SWOT di Brightside, una startup che consegna kit di ingredienti per cucinare a casa" /></a>

## Installazione

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

La [CLI di skills](https://skills.sh) supporta Claude Code, Cursor, Codex, Windsurf, Antigravity e altri agenti. Per usare la skill servono Node.js 18.3 o una versione successiva e una connessione di rete.

## Come chiedere un diagramma

- Rappresenta il processo di ordinazione online, compresi i casi in cui il pagamento non va a buon fine o un articolo è esaurito.
- Disegna l’architettura di questo repository e salva il diagramma nella stessa cartella del README.
- Trasforma queste note di rilascio in una sequenza temporale.
- Crea un organigramma a partire da `team.md`.
- Confronta i nostri tre piani tariffari in una tabella.

L’agente può cercare diagrammi di flusso, roadmap, grafici, imbuti, cicli o mappe mentali, esaminare i campi di un modello e scegliere colori, caratteri e altre opzioni. Ogni modello ha limiti specifici per la lunghezza dei testi e il numero di elementi.

## Prova un esempio completo

Nella cartella di una copia appena clonata del repository, esegui questi comandi per creare `design.json`, `content.json` e `swot.svg`. Modifica i testi in `content.json` e ripeti l’ultimo comando per disegnare la tua analisi.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language it
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language it > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language it --parameters content.json --out swot.svg
```

Usa lo stesso valore di `--language` per la ricerca, i dettagli del modello e il rendering. Puoi scegliere `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` o `pl`. La scelta determina gli esempi, le etichette predefinite e la tipografia. Il testo che inserisci rimane invariato. Per i caratteri Han comuni a più lingue, scegli `zh-Hans` per il cinese semplificato, `zh-Hant` per il cinese tradizionale, `ja` per il giapponese o `ko` per il coreano. Se non specifichi la lingua, il motore riconosce il giapponese dai kana, il coreano dall’hangul e il cinese tradizionale dal bopomofo. Se il testo contiene solo caratteri Han, usa le forme del cinese semplificato.

In `design.json`, `example` contiene dati di esempio modificabili nella lingua richiesta. Il campo `guidance` contiene le istruzioni di scrittura per l’agente in inglese. Modifica i valori copiati in `content.json` rispettando i nomi dei campi e i valori consentiti da `parameterSchema`.

## Dove vengono inviati i dati?

L’agente prepara i dati. Lo [script Node.js incluso](../skills/svgdiagram) invia il contenuto del diagramma tramite HTTPS al server MCP ospitato su `api.svgdiagram.ai`. Lo script non dipende da pacchetti di terze parti e salva il file SVG sul tuo computer anche se il server omette il link facoltativo per la modifica (`editUrl`). Per scegliere un altro endpoint, imposta `SVGDIAGRAM_MCP_URL`. Per eseguire il rendering senza inviare dati a svgdiagram.ai, usa [la CLI, la skill per agenti o il server MCP stdio per l’uso in locale](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/it.md), disponibili separatamente.

## Server MCP ospitato

Collega il tuo agente direttamente alla stessa libreria senza bisogno di un account.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Il codice della skill è disponibile con [licenza MIT](../LICENSE).
