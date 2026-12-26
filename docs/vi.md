# Kỹ năng SVG Diagram cho tác nhân AI

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · **Tiếng Việt** · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Hãy yêu cầu tác nhân AI vẽ sơ đồ. Tác nhân sẽ chọn một trong [1.073 mẫu](https://svgdiagram.ai/vi/templates), điền nội dung của bạn và lưu tệp SVG. Nếu dịch vụ lưu một bản sao có thể chỉnh sửa, bất kỳ ai có liên kết đều có thể chỉnh sửa bản sao đó trong trình duyệt trong vòng 30 ngày. Bạn có thể dùng kỹ năng này miễn phí, kể cả cho mục đích thương mại, mà không cần tài khoản hay khóa API.

<a href="https://svgdiagram.ai/vi/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/vi/swot-quadrant-letter-badges-bullets.webp" width="460" alt="Phân tích SWOT của Brightside, công ty khởi nghiệp cung cấp bộ nguyên liệu nấu ăn" /></a>

## Cài đặt

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[CLI skills](https://skills.sh) hỗ trợ Claude Code, Cursor, Codex, Windsurf, Antigravity và nhiều tác nhân khác. Kỹ năng này yêu cầu Node.js 18.3 trở lên và kết nối mạng.

## Ví dụ về yêu cầu vẽ sơ đồ

- Vẽ quy trình đặt hàng trực tuyến, bao gồm cả cách xử lý khi thanh toán thất bại hoặc sản phẩm hết hàng.
- Vẽ sơ đồ kiến trúc của kho mã này và lưu vào cùng thư mục với README.
- Chuyển các ghi chú phát hành này thành dòng thời gian.
- Dùng `team.md` để lập sơ đồ tổ chức.
- Lập bảng so sánh ba gói dịch vụ của chúng tôi theo mức giá.

Tác nhân có thể tìm lưu đồ, lộ trình, biểu đồ, sơ đồ phễu, sơ đồ chu trình hoặc sơ đồ tư duy. Tác nhân cũng có thể xem các trường của mẫu, chọn màu sắc, phông chữ và các tùy chọn khác. Mỗi mẫu có giới hạn riêng về độ dài văn bản và số lượng mục.

## Thử một ví dụ hoàn chỉnh

Trong thư mục kho mã vừa sao chép, hãy chạy các lệnh sau để tạo `design.json`, `content.json` và `swot.svg`. Sửa văn bản trong `content.json`, rồi chạy lại lệnh cuối cùng để vẽ sơ đồ phân tích của riêng bạn.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language vi
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language vi > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language vi --parameters content.json --out swot.svg
```

Dùng cùng một giá trị `--language` khi tìm kiếm, xem chi tiết mẫu và kết xuất. Bạn có thể chọn `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` hoặc `pl`. Lựa chọn này quyết định nội dung ví dụ, nhãn cố định và cách trình bày chữ. Văn bản bạn nhập được giữ nguyên. Với các chữ Hán dùng chung giữa nhiều ngôn ngữ, hãy chọn `zh-Hans` cho tiếng Trung giản thể, `zh-Hant` cho tiếng Trung phồn thể, `ja` cho tiếng Nhật hoặc `ko` cho tiếng Hàn. Khi không có thẻ ngôn ngữ, hệ thống nhận diện tiếng Nhật qua chữ kana, tiếng Hàn qua chữ Hangul và tiếng Trung phồn thể qua ký hiệu chú âm Bopomofo. Nếu chỉ có chữ Hán, hệ thống mặc định dùng dạng chữ giản thể.

Trong `design.json`, `example` chứa dữ liệu mẫu có thể chỉnh sửa bằng ngôn ngữ bạn yêu cầu. Trường `guidance` chứa hướng dẫn viết bằng tiếng Anh cho tác nhân. Khi sửa các giá trị đã sao chép sang `content.json`, hãy giữ nguyên tên trường và chỉ dùng những giá trị mà `parameterSchema` cho phép.

## Dữ liệu của bạn được gửi đi đâu?

Tác nhân chuẩn bị dữ liệu. [Tập lệnh Node.js đi kèm](../skills/svgdiagram) gửi nội dung sơ đồ qua HTTPS đến máy chủ MCP tại `api.svgdiagram.ai`. Tập lệnh không phụ thuộc vào gói của bên thứ ba và lưu tệp SVG trả về trên máy của bạn, kể cả khi máy chủ không gửi liên kết chỉnh sửa tùy chọn (`editUrl`). Đặt `SVGDIAGRAM_MCP_URL` để chọn điểm cuối khác. Để kết xuất mà không gửi dữ liệu đến svgdiagram.ai, hãy dùng [CLI, kỹ năng cho tác nhân hoặc máy chủ MCP qua stdio chạy trên máy của bạn](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/vi.md) trong bộ công cụ riêng.

## Máy chủ MCP được lưu trữ trên đám mây

Kết nối trực tiếp tác nhân với cùng thư viện mẫu mà không cần tài khoản.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Mã nguồn của kỹ năng này được cung cấp theo [Giấy phép MIT](../LICENSE).
