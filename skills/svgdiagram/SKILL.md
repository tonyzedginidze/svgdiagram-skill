---
name: svgdiagram
description: Draws polished SVG diagrams by filling one of 1,073 designed templates from svgdiagram.ai with the user's content. Use when the user asks for a diagram, chart, flowchart, timeline, roadmap, process or steps graphic, architecture or system diagram, org chart, tree, mind map, comparison, table, matrix, SWOT, funnel, cycle, pyramid, Venn diagram, customer journey, KPI or stats cards, or an infographic, or wants a visual for a README, document or slide. Saves an SVG file and provides a web edit link when available. Free, with no account or API key.
license: MIT
compatibility: Requires Node.js 18.3 or later and network access to api.svgdiagram.ai.
---

# SVG Diagram

You choose a template and write its content as JSON. The bundled script sends the diagram content over HTTPS to the hosted MCP server at api.svgdiagram.ai for rendering. Use the separate local svgdiagram CLI skill if the content must stay on the device. Never write the SVG yourself. The service is free, needs no account, and its output may be used commercially.

Every step is one command of the bundled script, with paths relative to this skill's folder:

```bash
node scripts/svgdiagram.mjs <command>
```

## Workflow

1. **Search** for designs that fit what the content is.
2. **Compare** two or three candidates with `design <id>` and choose one.
3. **Write the content** as JSON that follows the chosen design's schema.
4. **Render** it to an `.svg` file.
5. **Tell the user** the saved file path and share the edit link only if the service returned one.

## 1. Search

```bash
node scripts/svgdiagram.mjs search team structure
node scripts/svgdiagram.mjs search vertical milestones --category timeline
node scripts/svgdiagram.mjs search --category funnel
node scripts/svgdiagram.mjs search
```

Search by the shape of the content, not its topic. A request about "our hiring pipeline" is a funnel or a process, not a search for "hiring".

| The content is | Categories |
| --- | --- |
| Steps in order | `process`, `flowchart` (when it branches), `journey` |
| Events or plans in time | `timeline`, `roadmap` |
| A loop | `cycle` |
| Stages that narrow | `funnel` |
| A hierarchy | `org-chart`, `tree`, `pyramid`, `mind-map` |
| Options side by side | `comparison`, `table`, `pricing`, `matrix`, `swot`, `venn` |
| Parts of a whole or a system | `architecture`, `layers`, `hub-and-spoke`, `anatomy`, `framework` |
| Numbers | `chart`, `stats` |
| Separate points | `list`, `cards` |
| Places | `map` |

- Results come best match first, 25 at a time. A few plain words work best ("pros and cons", "customer journey", "steps in a process"); add a word about the form (`vertical`, `cards`, `isometric`) to move those designs up.
- `--category` limits the search to one category, or lists that category when given alone.
- Each result carries a note saying what the design is for and what it is not for. Choose by that note.
- Run `search` without filters to browse all templates, featured layouts first. Keep the same language and filters and use `--offset 25`, `--offset 50` and so on to continue.
- Match the form to where the diagram will live: plain layouts for documentation and READMEs, illustrative ones (3D, or a metaphor such as a mountain or a bridge) for slides and infographics.

## 2. Compare and choose

```bash
node scripts/svgdiagram.mjs design timeline-vertical-center-rail-icon-cards
```

`design` returns `parameterSchema` (the JSON Schema of the content), `guidance` (writing instructions for the agent in English), `design.options` (styling choices) and `example` (editable sample content in the requested language). Choose the design whose required fields and item counts (`minItems`, `maxItems`) hold the user's content without padding it or dropping any.

Use only IDs that `search` returned. Never guess or shorten an ID.

## 3. Write the content

Write one JSON object that validates against `parameterSchema` and follows `guidance`.

- Use only the properties the schema defines, and include every required one.
- Stay within every `maxLength`, `minItems` and `maxItems`. Shorten the wording to fit; when the content still does not fit, choose another design.
- Use the user's facts. Do not invent numbers, dates, names or extra items to fill a slot.
- Preserve the requested language, proper names and punctuation. Labels can mix Latin text, Simplified and Traditional Chinese, Japanese and Korean. Use icons for symbols and emoji. Report unsupported glyphs instead of silently changing the text.
- Pass the same `--language` tag (`en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` or `pl`) to `search`, `design` and `render`. This selects translated titles, usage notes and examples across the entire catalog, built-in annotations and regional glyphs. For shared Han characters, choose `zh-Hans` for Simplified Chinese, `zh-Hant` for Traditional Chinese, `ja` for Japanese or `ko` for Korean. With no language tag, kana indicate Japanese, Hangul indicates Korean and Bopomofo indicates Traditional Chinese. Han alone defaults to Simplified Chinese. Keep JSON keys, graph IDs and enum values unchanged.
- For an icon field, use an exact ID from `node scripts/svgdiagram.mjs icons <word>` (one word, such as `database`). Never invent an icon ID. Use a brand logo only for that brand.

## 4. Render

```bash
node scripts/svgdiagram.mjs render <id> --parameters content.json --out docs/architecture.svg
```

Save the SVG where the user asked, otherwise beside the document that will use it, under a descriptive kebab-case name that says what it shows (for example `auth-request-flow.svg`, never generic names like `diagram_001.svg`). Keep the content JSON in a temporary file, or pipe it with `--parameters -`.

| Flag | Effect |
| --- | --- |
| `--title "<text>"` | Sets the title, overriding a `title` in the content |
| `--style <name>` | `clean` (default) is compact and outlined, `mono` is neutral for documentation, `color` gives each item a pastel color for presentations |
| `--appearance <mode>` | `light` (default) or `dark` for dark-mode documentation, READMEs, and slides |
| `--background <value>` | `transparent` or a `#RRGGBB` hex color; omit for the appearance's default canvas |
| `--font <name>` | `inter` (default), `source-sans-3`, `archivo` or `barlow-condensed` |
| `--palette "#6366f1,#10b981"` | One to eight hex colors, always quoted. The first is the main color; the rest color items in order |
| `--options '{"cardShape":"square"}'` | Choices from `design.options`, by name |
| `--language <tag>` | Use the same language tag as in `search` and `design` for the credit, glyphs and any edit link the server returns. Supplied text stays in its original language. |
| `--caption "<text>"`, `--no-caption` | Replaces or removes the small credit under the diagram |

Set colors only with `--palette`; `--options` rejects colors. Pass styling flags only when the user asked for a look or the defaults clearly do not suit.

To change a diagram, edit the content or flags and render again to the same file. Do not edit the SVG by hand.

## 5. Tell the user

`render` prints the saved path and size. Give the user the path. If it also prints an edit link, share the URL exactly as returned. Anyone with the link can adjust labels and styling on svgdiagram.ai for 30 days. If the server cannot save an editable copy, the SVG is still usable. Do not invent a URL or retry just to get a link.

## When a command fails

A failed command exits non-zero and prints the server's message, which names what to fix. Fix exactly that and run the command again with the same design; switch designs only when the content cannot fit. The server reports one problem at a time, so the next run may name another. When the same problem survives two fixes, stop and tell the user what went wrong.

Messages use the server's tool names: `list_diagram_designs` is `search`, `get_diagram_design` is `design`, `find_diagram_icons` is `icons`, and `render_diagram` is `render`. "Too many requests" means the per-minute limit was reached: wait a minute, then continue.
