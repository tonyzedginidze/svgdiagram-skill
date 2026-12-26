# SVG Diagram 에이전트 스킬

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · **한국어** · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

에이전트에게 다이어그램을 요청하세요. 에이전트가 [템플릿 1,073개](https://svgdiagram.ai/ko/templates) 중 하나를 골라 사용자가 제공한 내용을 채우고 SVG로 저장합니다. 서비스에서 편집 가능한 사본을 저장하면 링크를 가진 누구나 30일 동안 브라우저에서 편집할 수 있습니다. 계정이나 API 키 없이 상업적 용도로도 무료로 사용할 수 있습니다.

<a href="https://svgdiagram.ai/ko/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/ko/swot-quadrant-letter-badges-bullets.webp" width="460" alt="밀키트 스타트업 Brightside의 SWOT 분석" /></a>

## 설치

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[skills CLI](https://skills.sh)는 Claude Code, Cursor, Codex, Windsurf, Antigravity 등 여러 에이전트를 지원합니다. 이 스킬을 사용하려면 Node.js 18.3 이상과 네트워크 연결이 필요합니다.

## 다이어그램 요청 예시

- 결제가 실패하거나 상품이 품절된 경우도 포함해서 온라인 주문 절차를 그려 줘.
- 이 저장소의 아키텍처를 그려서 README와 같은 폴더에 저장해 줘.
- 이 릴리스 노트를 타임라인으로 정리해 줘.
- `team.md`를 바탕으로 조직도를 만들어 줘.
- 우리 서비스의 세 가지 요금제를 표로 비교해 줘.

에이전트는 순서도, 로드맵, 차트, 퍼널, 순환도, 마인드맵 등을 검색하고 템플릿의 필드를 확인한 뒤 색상, 글꼴과 기타 옵션을 선택할 수 있습니다. 템플릿에 따라 글자 수와 항목 수 제한이 다릅니다.

## 전체 예제 실행

이 저장소를 새로 복제한 폴더에서 다음 명령을 실행하면 `design.json`, `content.json`, `swot.svg` 파일이 생성됩니다. `content.json`의 문구를 바꾸고 마지막 명령을 다시 실행하면 직접 작성한 분석 내용을 도표로 만들 수 있습니다.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language ko
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language ko > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language ko --parameters content.json --out swot.svg
```

검색, 템플릿 세부 정보 조회, 렌더링에 같은 `--language` 값을 사용하세요. `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` 또는 `pl` 중 하나를 선택할 수 있습니다. 선택한 언어에 따라 예제, 기본 레이블, 글꼴과 글자 모양이 달라집니다. 직접 입력한 문구는 그대로 유지됩니다. 여러 언어에서 공통으로 사용하는 한자는 중국어 간체의 경우 `zh-Hans`, 중국어 번체는 `zh-Hant`, 일본어는 `ja`, 한국어는 `ko`를 지정하세요. 언어 태그가 없으면 가나가 있을 때는 일본어, 한글이 있을 때는 한국어, 주음부호가 있을 때는 중국어 번체로 판단합니다. 한자만 있으면 중국어 간체를 기본으로 사용합니다.

`design.json`의 `example`에는 요청한 언어로 작성된 편집 가능한 예제 데이터가 들어 있습니다. `guidance` 필드에는 에이전트가 참고할 영어 작성 지침이 들어 있습니다. `content.json`에 복사한 값을 수정할 때는 필드 이름을 유지하고 `parameterSchema`에서 허용된 값만 사용하세요.

## 데이터는 어디로 전송되나요?

에이전트가 데이터를 준비하면 [기본 제공 Node.js 스크립트](../skills/svgdiagram)가 다이어그램 내용을 HTTPS로 `api.svgdiagram.ai`의 호스팅 MCP 서버에 전송합니다. 스크립트는 외부 패키지에 의존하지 않으며 서버가 선택 사항인 편집 링크(`editUrl`)를 보내지 않아도 반환된 SVG를 로컬에 저장합니다. 다른 엔드포인트를 사용하려면 `SVGDIAGRAM_MCP_URL`을 설정하세요. svgdiagram.ai에 데이터를 전송하지 않고 렌더링하려면 별도로 제공되는 [로컬 CLI, 에이전트 스킬 또는 stdio 방식의 MCP 서버](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/ko.md)를 사용하세요.

## 호스팅 MCP 서버

계정 없이 동일한 템플릿 라이브러리에 에이전트를 직접 연결할 수 있습니다.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

이 스킬의 코드는 [MIT 라이선스](../LICENSE)로 제공됩니다.
