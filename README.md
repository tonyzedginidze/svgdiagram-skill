# SVG Diagram skill

Your agent picks one of [SVG Diagram’s 1,073 templates](https://svgdiagram.ai/templates), fills it with your content and saves an SVG. Edit the result in your browser or use the [open-source CLI and MCP server](https://github.com/tonyzedginidze/svgdiagram) to draw locally.

Browse examples in [简体中文](https://svgdiagram.ai/zh-hans/templates?examples=1) · [Deutsch](https://svgdiagram.ai/de/templates?examples=1) · [Español](https://svgdiagram.ai/es/templates?examples=1) · [Français](https://svgdiagram.ai/fr/templates?examples=1) · [Português do Brasil](https://svgdiagram.ai/pt-br/templates?examples=1) · [日本語](https://svgdiagram.ai/ja/templates?examples=1).

It is free. There is no account, no API key, and nothing to configure. Diagrams you make are yours to use, including commercially.

## Install

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

This works with any agent the [skills CLI](https://skills.sh) supports, including Claude Code, Cursor, Codex, Windsurf and Antigravity. The agent needs Node.js 18 or later and network access.

## Use

Ask your agent for a diagram in your own words.

- “画一张网店订单流程图，标出缺货和付款失败时的处理步骤。”
- "Draw the architecture of this repository and save it next to the README."
- "Turn these release notes into a timeline."
- "Make an org chart of the team in `team.md`."
- "Compare our three pricing plans in a table."

The agent can:

- search the library for flowcharts, timelines, roadmaps, org charts, architecture diagrams, comparisons, charts, funnels, cycles, mind maps and more,
- read the template it chose and write your content into it,
- set the style, font, colors and the template's own options,
- save the result as an `.svg` file in your project,
- give you a link that opens the diagram on svgdiagram.ai, where you can edit it by hand for 30 days.

Labels can mix Latin text, Simplified Chinese and Japanese. Search in English, Chinese, Japanese, German, Spanish, French or Portuguese. Use `--language ja` for Japanese text written entirely in kanji. Each template sets its own limits on length and item counts.

## How it works

The skill is one instruction file and one dependency-free Node script in [`skills/svgdiagram`](skills/svgdiagram). The script sends your diagram's content to the svgdiagram.ai rendering service over HTTPS and writes the SVG it returns. No model runs on the server: your agent does the thinking.

You can run the script yourself:

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search release timeline
node skills/svgdiagram/scripts/svgdiagram.mjs design <id>
node skills/svgdiagram/scripts/svgdiagram.mjs render <id> --parameters content.json --out diagram.svg
```

Set `SVGDIAGRAM_MCP_URL` to send requests to another endpoint.

## Prefer MCP?

The same library is available as a hosted MCP server, with no account:

```
https://api.svgdiagram.ai/rest/v1/mcp
```

## License

The skill's code is released under the [MIT License](LICENSE).
