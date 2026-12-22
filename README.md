# SVG Diagram skill

An agent skill that draws diagrams with [SVG Diagram](https://svgdiagram.ai). Your agent picks from 1,073 free designed templates across 27 categories, fills it with your content, and saves a clean SVG file. Also available as a free visual browser editor at [svgdiagram.ai](https://svgdiagram.ai) and an offline open-source local CLI & stdio MCP server at [github.com/tonyzedginidze/svgdiagram](https://github.com/tonyzedginidze/svgdiagram).

It is free. There is no account, no API key, and nothing to configure. Diagrams you make are yours to use, including commercially.

## Install

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

This works with any agent the [skills CLI](https://skills.sh) supports, including Claude Code, Cursor, Codex and Windsurf. The agent needs Node.js 18 or later and network access.

## Use

Ask your agent for a diagram in your own words:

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

Text is drawn in Latin script, and each template sets its own limits on the length and number of items.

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
