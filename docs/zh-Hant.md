# SVG Diagram 代理程式技能

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · **繁體中文** · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

請代理程式幫你畫圖。它會從 [1,073 個範本](https://svgdiagram.ai/zh-hant/templates)中挑選合適的版面，填入你的內容，再儲存成 SVG 檔案。若服務儲存了可編輯的副本，任何取得連結的人都能在 30 天內透過瀏覽器編輯圖表。這項技能可免費使用，也適用於商業用途，無須帳號或 API 金鑰。

<a href="https://svgdiagram.ai/zh-hant/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/zh-Hant/swot-quadrant-letter-badges-bullets.webp" width="460" alt="食材包新創公司 Brightside 的 SWOT 分析" /></a>

## 安裝

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[skills CLI](https://skills.sh) 支援 Claude Code、Cursor、Codex、Windsurf、Antigravity 等代理程式。使用這項技能需要 Node.js 18.3 以上版本及網路連線。

## 向代理程式提出繪圖需求

- 請畫出線上訂購流程，包含付款失敗或商品缺貨時的處理方式。
- 請畫出這個程式碼儲存庫的架構圖，將圖檔放在 README 所在的資料夾。
- 請將這些版本說明整理成時間軸。
- 請依據 `team.md` 製作組織圖。
- 請用表格比較我們的三種收費方案。

代理程式可以搜尋流程圖、路線圖、統計圖、漏斗圖、循環圖或心智圖，查看範本欄位，並選擇顏色、字型和其他選項。每個範本對文字長度及項目數量都有各自的限制。

## 試用完整範例

將這個儲存庫複製到本機，在新複製的目錄中執行下列指令，建立 `design.json`、`content.json` 和 `swot.svg`。修改 `content.json` 中的文字，再執行一次最後一個指令，即可繪製自己的分析圖表。

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language zh-Hant
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language zh-Hant > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language zh-Hant --parameters content.json --out swot.svg
```

搜尋範本、查詢範本詳細資料及算繪圖表時，請使用相同的 `--language` 值。可用的語言標籤有 `en`、`zh-Hans`、`de`、`es`、`fr`、`pt-BR`、`ja`、`id`、`zh-Hant`、`vi`、`ko`、`it`、`nl`、`tr`、`pl`。這項設定會決定範例、內建標籤和文字排版。你輸入的文字會保留原文。若文字含有多種語言共用的漢字，簡體中文請選 `zh-Hans`，繁體中文請選 `zh-Hant`，日文請選 `ja`，韓文請選 `ko`。未指定語言標籤時，繪圖引擎會依假名辨識日文、依韓文字母辨識韓文、依注音符號辨識繁體中文。若只有漢字，預設使用簡體中文字形。

在 `design.json` 中，`example` 包含可編輯的範例資料，語言依你的設定而定。`guidance` 欄位提供代理程式撰寫內容時所需的英文指引。編輯複製到 `content.json` 的值時，請保留欄位名稱，並遵守 `parameterSchema` 對欄位值的限制。

## 資料會傳送到哪裡？

代理程式會先準備資料，再由[隨附的 Node.js 指令碼](../skills/svgdiagram)透過 HTTPS 將圖表內容傳送到 `api.svgdiagram.ai` 的代管 MCP 伺服器。指令碼無須安裝第三方相依套件。即使伺服器未傳回選用的編輯連結（`editUrl`），指令碼仍會將收到的 SVG 儲存到本機。設定 `SVGDIAGRAM_MCP_URL` 即可指定其他端點。若要在本機算繪，避免將資料傳送到 svgdiagram.ai，請使用另行提供的[本機 CLI、代理程式技能或透過 stdio 通訊的 MCP 伺服器](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/zh-Hant.md)。

## 代管 MCP 伺服器

無須帳號即可讓代理程式直接連線到同一套範本庫。

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

這項技能的程式碼採用 [MIT 授權條款](../LICENSE)。
