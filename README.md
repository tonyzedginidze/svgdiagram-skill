# SVG Diagram skill

**English** · [简体中文](docs/zh-Hans.md) · [Deutsch](docs/de.md) · [Español](docs/es.md) · [Français](docs/fr.md) · [Português (Brasil)](docs/pt-BR.md) · [日本語](docs/ja.md) · [Bahasa Indonesia](docs/id.md) · [繁體中文](docs/zh-Hant.md) · [Tiếng Việt](docs/vi.md) · [한국어](docs/ko.md) · [Italiano](docs/it.md) · [Nederlands](docs/nl.md) · [Türkçe](docs/tr.md) · [Polski](docs/pl.md)

Ask your agent for a diagram. It picks one of [1,073 templates](https://svgdiagram.ai/templates), fills it with your content and saves an SVG. If the service saves an editable copy, anyone with the link can edit it in the browser for 30 days. The skill is free to use, including commercially, with no account or API key.

[![SWOT analysis of Brightside, a meal-kit startup](https://svgdiagram.ai/rest/v1/designs/swot-quadrant-letter-badges-bullets/preview.png)](https://svgdiagram.ai/edit/swot-quadrant-letter-badges-bullets)

## Install

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

The [skills CLI](https://skills.sh) supports Claude Code, Cursor, Codex, Windsurf, Antigravity and other agents. The skill needs Node.js 18.3 or later and network access.

## Ask for a diagram

- Draw the online ordering process, including what happens if a payment fails or an item is out of stock.
- Draw the architecture of this repository and save it next to the README.
- Turn these release notes into a timeline.
- Use `team.md` to make an org chart.
- Compare our three pricing plans in a table.

Your agent can search for a flowchart, roadmap, chart, funnel, cycle or mind map, inspect a template’s fields and choose colors, fonts and other options. Each template has its own limits for text length and item counts.

## Try a complete example

From a fresh checkout of this repository, run these commands to create `design.json`, `content.json` and `swot.svg`. Change the text in `content.json` and repeat the last command to draw your own analysis.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language en
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language en > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language en --parameters content.json --out swot.svg
```

Use the same `--language` value for search, template details and rendering. Choose `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` or `pl`. This selects examples, fixed labels and typography. Your own text stays as written. For shared Han characters, choose `zh-Hans` for Simplified Chinese, `zh-Hant` for Traditional Chinese, `ja` for Japanese or `ko` for Korean. With no language tag, kana indicate Japanese, Hangul indicates Korean and Bopomofo indicates Traditional Chinese. Han alone defaults to Simplified Chinese.

In `design.json`, `example` contains editable sample data in the requested language. The `guidance` field contains writing instructions in English for the agent. Edit the values copied to `content.json`, keeping the field names and allowed values defined by `parameterSchema`.

## Where your data goes

Your agent prepares the data. The [bundled Node.js script](skills/svgdiagram) sends diagram content over HTTPS to the hosted MCP server at `api.svgdiagram.ai`. It uses no third-party dependencies and saves the returned SVG locally, even when the server omits the optional edit link (`editUrl`). Set `SVGDIAGRAM_MCP_URL` to select another endpoint. To render without sending data to svgdiagram.ai, use the separate [local CLI, agent skill or stdio MCP server](https://github.com/tonyzedginidze/svgdiagram).

## Hosted MCP server

Connect your agent directly to the same library without an account.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

The skill’s code is available under the [MIT License](LICENSE).
