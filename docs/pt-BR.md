# SVG Diagram para seu agente de IA

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · **Português (Brasil)** · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Descreva o diagrama que você precisa. Seu agente escolhe um dos [1.073 modelos](https://svgdiagram.ai/pt-br/templates), preenche os campos com seu conteúdo e salva o resultado em SVG. Se o serviço salvar uma cópia editável, qualquer pessoa com o link poderá alterá-la no navegador por 30 dias. O uso é gratuito, inclusive para fins comerciais. Você não precisa de conta nem de chave de API.

[![Análise SWOT da Brightside, uma startup de kits de refeições](https://svgdiagram.ai/examples/pt-BR/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/pt-br/edit/swot-quadrant-letter-badges-bullets)

## Instalação

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

A [ferramenta de linha de comando skills](https://skills.sh) funciona com Claude Code, Cursor, Codex, Windsurf, Antigravity e outros agentes. Você precisa do Node.js 18.3 ou mais recente e de acesso à internet.

## O que pedir ao agente

- Desenhe o fluxo de pedidos da loja virtual. Mostre o que fazer quando o pagamento falha ou um produto está em falta.
- Represente a arquitetura deste repositório e salve o diagrama na mesma pasta do README.
- Transforme estas notas de versão em uma linha do tempo.
- Crie um organograma a partir de `team.md`.
- Compare nossos três planos de preços em uma tabela.

O agente pode buscar fluxogramas, roteiros, gráficos, funis, ciclos e mapas mentais. Ele consulta os campos do modelo e escolhe as cores, a fonte e outras opções. Cada modelo tem seus próprios limites de tamanho de texto e de quantidade de itens.

## Exemplo completo

Na raiz do repositório que você acabou de clonar, execute estes comandos para criar `design.json`, `content.json` e `swot.svg`. Para montar sua própria análise, edite os textos de `content.json` e repita o último comando.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language pt-BR
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language pt-BR > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language pt-BR --parameters content.json --out swot.svg
```

Use o mesmo valor de `--language` na busca, na consulta ao modelo e na renderização. Escolha entre `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` e `pl`. O idioma define os exemplos, os rótulos fixos e a tipografia. O texto que você digitar será mantido. Para caracteres Han usados em vários idiomas, informe `zh-Hans` para chinês simplificado, `zh-Hant` para chinês tradicional, `ja` para japonês ou `ko` para coreano. Sem essa indicação, o mecanismo identifica o japonês pela presença de kana, o coreano pelo hangul e o chinês tradicional pelo bopomofo. Se houver apenas caracteres Han, usa as formas do chinês simplificado.

Em `design.json`, o campo `example` contém dados de exemplo editáveis no idioma solicitado. O campo `guidance` traz instruções de redação em inglês para o agente. Ao editar os dados copiados para `content.json`, respeite os nomes dos campos e os valores aceitos por `parameterSchema`.

## Como os dados são processados

Seu agente prepara os dados. O [script de Node.js incluído](../skills/svgdiagram) envia o conteúdo do diagrama por HTTPS ao servidor MCP hospedado em `api.svgdiagram.ai`. Ele não depende de pacotes de terceiros e salva o SVG no computador, mesmo se o servidor não retornar o link de edição opcional (`editUrl`). Para escolher outro endereço, defina `SVGDIAGRAM_MCP_URL`. Para renderizar sem enviar dados ao svgdiagram.ai, use [a CLI, a habilidade para agentes ou o servidor MCP via stdio do projeto local](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/pt-BR.md).

## Serviço MCP hospedado

Você também pode conectar seu agente diretamente à mesma biblioteca de modelos sem criar uma conta.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

O código está disponível sob a [licença MIT](../LICENSE).
