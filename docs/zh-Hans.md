# SVG Diagram 绘图技能

[English](../README.md) · **简体中文** · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

告诉 AI 助手你想画什么图。它会从 [1,073 个模板](https://svgdiagram.ai/zh-hans/templates)中挑选合适的版式，填入你的内容，保存为 SVG 文件。如果服务成功保存了可编辑副本，任何拥有链接的人都能在 30 天内通过浏览器编辑该副本。无需注册或提供 API 密钥，绘图和商用均免费。

[![食材包初创企业 Brightside 的 SWOT 分析](https://svgdiagram.ai/examples/zh-Hans/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/zh-hans/edit/swot-quadrant-letter-badges-bullets)

## 安装

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[skills 命令行工具](https://skills.sh)支持 Claude Code、Cursor、Codex、Windsurf、Antigravity 等 AI 助手。使用本技能需要 Node.js 18.3 或更高版本，并且需要联网。

## 试着这样提问

- 画一张网店订单流程图，标出缺货和付款失败时的处理步骤。
- 画出这个代码仓库的架构，把图和 README 放在同一目录下。
- 把这些版本说明整理成时间轴。
- 根据 `team.md` 画一张组织架构图。
- 用表格对比我们的三种收费方案。

助手可以搜索流程图、路线图、统计图、漏斗图、循环图和思维导图等模板，查看各个字段的要求，选择配色、字体和其他选项。每个模板对文字长度和条目数量的限制各不相同。

## 运行完整示例

在刚克隆的仓库根目录依次运行以下命令，生成 `design.json`、`content.json` 和 `swot.svg`。修改 `content.json` 中的文字，再运行最后一条命令，就能画出自己的分析图。

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language zh-Hans
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language zh-Hans > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language zh-Hans --parameters content.json --out swot.svg
```

搜索、查看模板和绘图时，请使用相同的 `--language` 参数。支持 `en`、`zh-Hans`、`de`、`es`、`fr`、`pt-BR`、`ja`、`id`、`zh-Hant`、`vi`、`ko`、`it`、`nl`、`tr`、`pl`。语言设置决定示例内容、图中固定标签和字形。你输入的文字会原样保留。遇到多种语言共用的汉字时，请用 `zh-Hans` 指定简体中文，`zh-Hant` 指定繁体中文，`ja` 指定日语，`ko` 指定韩语。省略语言时，引擎根据假名识别日语，根据谚文识别韩语，根据注音符号识别繁体中文。只有汉字时默认使用简体中文字形。

`design.json` 中的 `example` 是所选语言的可编辑示例，`guidance` 是写给助手的英文撰写说明。修改复制到 `content.json` 的内容时，请保留 `parameterSchema` 中定义的字段名，并使用允许的值。

## 数据如何处理

助手整理好数据后，[随技能提供的 Node.js 脚本](../skills/svgdiagram)会通过 HTTPS 将图表内容发送到 `api.svgdiagram.ai` 托管的 MCP 服务器。该脚本不依赖第三方软件包。即使服务器未返回可选的编辑链接（`editUrl`），它也会将返回的 SVG 保存到本地。通过 `SVGDIAGRAM_MCP_URL` 可指定其他服务地址。如果不想将图表数据发送到 svgdiagram.ai，请使用另一套[本地 CLI、助手技能或 stdio MCP 服务器](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/zh-Hans.md)。

## 云端 MCP 服务

也可以让助手直接连接同一套模板库，无需账号。

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

本技能的代码采用 [MIT 许可证](../LICENSE)。
