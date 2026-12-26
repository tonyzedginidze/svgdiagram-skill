# SVG Diagram スキル

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · **日本語** · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

作りたい図を AI エージェントに伝えると、[1,073 種類のテンプレート](https://svgdiagram.ai/ja/templates)から適切なものを選び、内容を入力して SVG ファイルに保存します。編集用のコピーを保存できた場合は、リンクを知っている人なら誰でもブラウザーで 30 日間編集できます。アカウントや API キーは不要で、商用でも無料で利用できます。

[![ミールキットの新興企業 Brightside の SWOT 分析](https://svgdiagram.ai/examples/ja/swot-quadrant-letter-badges-bullets.webp)](https://svgdiagram.ai/ja/edit/swot-quadrant-letter-badges-bullets)

## インストール

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[skills CLI](https://skills.sh) は Claude Code、Cursor、Codex、Windsurf、Antigravity などに対応しています。このスキルの実行には Node.js 18.3 以降とインターネット接続が必要です。

## 依頼の例

- 通販サイトの注文フローを図にして。在庫切れや決済失敗時の対応も入れて。
- このリポジトリの構成図を描いて、README と同じフォルダーに保存して。
- このリリースノートを年表にまとめて。
- `team.md` をもとに組織図を作って。
- 3 種類の料金プランを表で比較して。

エージェントはフローチャート、ロードマップ、グラフ、ファネル図、循環図、マインドマップなどを検索できます。テンプレートの入力項目を確認し、配色やフォントなどを選びます。文字数と項目数の上限はテンプレートごとに異なります。

## サンプルを実行する

クローンしたばかりのリポジトリのルートで、以下のコマンドを順に実行します。`design.json`、`content.json`、`swot.svg` が作成されます。`content.json` の文章を書き換え、最後のコマンドをもう一度実行すれば、自分の分析結果を図にできます。

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language ja
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language ja > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language ja --parameters content.json --out swot.svg
```

検索、テンプレートの詳細取得、描画では `--language` に同じ値を指定します。指定できるのは `en`、`zh-Hans`、`de`、`es`、`fr`、`pt-BR`、`ja`、`id`、`zh-Hant`、`vi`、`ko`、`it`、`nl`、`tr`、`pl` です。言語によってサンプルの内容、固定ラベル、文字の字体が変わります。入力した文章はそのまま使われます。複数の言語で使う漢字の字形は、簡体字中国語なら `zh-Hans`、繁体字中国語なら `zh-Hant`、日本語なら `ja`、韓国語なら `ko` を指定して選びます。言語を省略すると、かながあれば日本語、ハングルがあれば韓国語、注音符号があれば繁体字中国語、漢字のみなら簡体字中国語として描画します。

`design.json` の `example` には指定言語の編集可能なサンプルが、`guidance` にはエージェント向けの英語の執筆指針が入ります。`content.json` にコピーした内容を編集するときは、`parameterSchema` で定義された項目名と、指定できる値を確認してください。

## データの扱い

エージェントがデータを整理し、[同梱の Node.js スクリプト](../skills/svgdiagram)が図の内容を HTTPS で `api.svgdiagram.ai` の MCP サーバーに送信します。スクリプトは外部パッケージに依存しません。サーバーから編集用リンク（`editUrl`）が返されなくても、SVG は手元に保存されます。接続先を変更するには `SVGDIAGRAM_MCP_URL` を設定します。図のデータを svgdiagram.ai に送らずに描画したい場合は、別途提供している[ローカル CLI、エージェントスキル、stdio MCP サーバー](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/ja.md)をご利用ください。

## ホスト型 MCP サーバー

アカウントを作成せずに、エージェントから同じテンプレートライブラリへ直接接続することもできます。

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

スキルのコードには [MIT ライセンス](../LICENSE)が適用されます。
