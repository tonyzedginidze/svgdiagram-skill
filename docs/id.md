# Skill SVG Diagram

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · **Bahasa Indonesia** · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · [Türkçe](./tr.md) · [Polski](./pl.md)

Minta agen Anda membuat diagram. Agen akan memilih salah satu dari [1.073 templat](https://svgdiagram.ai/id/templates), mengisinya dengan konten Anda, lalu menyimpan berkas SVG. Jika layanan menyimpan salinan yang dapat diedit, siapa pun yang memiliki tautannya bisa mengedit diagram di peramban selama 30 hari. Skill ini gratis, termasuk untuk penggunaan komersial. Anda tidak memerlukan akun atau kunci API.

<a href="https://svgdiagram.ai/id/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/id/swot-quadrant-letter-badges-bullets.webp" width="460" alt="Analisis SWOT Brightside, perusahaan rintisan penyedia paket bahan masakan" /></a>

## Instalasi

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[CLI skills](https://skills.sh) mendukung Claude Code, Cursor, Codex, Windsurf, Antigravity, dan agen lainnya. Skill ini memerlukan Node.js 18.3 atau lebih baru dan akses jaringan.

## Contoh permintaan diagram

- Gambarkan alur pemesanan daring, termasuk apa yang terjadi jika pembayaran gagal atau stok barang habis.
- Gambarkan arsitektur repositori ini dan simpan diagramnya di folder yang sama dengan README.
- Ubah catatan rilis ini menjadi linimasa.
- Buat bagan organisasi dari `team.md`.
- Bandingkan ketiga paket harga kami dalam satu tabel.

Agen Anda dapat mencari diagram alir, peta jalan, grafik, diagram corong, diagram siklus, atau peta pikiran. Agen juga dapat memeriksa kolom pada templat serta memilih warna, fon, dan opsi lain. Setiap templat memiliki batas panjang teks dan jumlah elemen tersendiri.

## Coba contoh lengkap

Dari salinan repositori yang baru diklon, jalankan perintah berikut untuk membuat `design.json`, `content.json`, dan `swot.svg`. Ubah teks di `content.json` dan jalankan lagi perintah terakhir untuk menggambar hasil analisis Anda sendiri.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language id
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language id > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language id --parameters content.json --out swot.svg
```

Gunakan nilai `--language` yang sama untuk pencarian, detail templat, dan proses render. Pilih `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` atau `pl`. Pilihan ini menentukan contoh, label bawaan, dan tipografi. Teks Anda tetap seperti yang Anda tulis. Untuk karakter Han yang digunakan dalam beberapa bahasa, pilih `zh-Hans` untuk bahasa Mandarin sederhana, `zh-Hant` untuk bahasa Mandarin tradisional, `ja` untuk bahasa Jepang, atau `ko` untuk bahasa Korea. Jika bahasa tidak ditentukan, mesin mengenali bahasa Jepang dari kana, bahasa Korea dari Hangul, dan bahasa Mandarin dengan aksara tradisional dari Bopomofo. Jika teks hanya berisi karakter Han, mesin menggunakan bentuk aksara Mandarin sederhana.

Di `design.json`, `example` berisi data contoh yang dapat diedit dalam bahasa pilihan Anda. Kolom `guidance` berisi petunjuk penulisan dalam bahasa Inggris untuk agen. Edit nilai yang disalin ke `content.json`. Pertahankan nama kolom dan gunakan hanya nilai yang diizinkan oleh `parameterSchema`.

## Ke mana data Anda dikirim?

Agen Anda menyiapkan data. [Skrip Node.js yang disertakan](../skills/svgdiagram) mengirim konten diagram melalui HTTPS ke server MCP di `api.svgdiagram.ai`. Skrip ini tidak memerlukan dependensi pihak ketiga dan menyimpan SVG yang diterima di komputer Anda, meskipun server tidak menyertakan tautan edit opsional (`editUrl`). Atur `SVGDIAGRAM_MCP_URL` untuk memilih endpoint lain. Untuk merender tanpa mengirim data ke svgdiagram.ai, gunakan [CLI lokal, skill agen lokal, atau server MCP melalui stdio](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/id.md) yang tersedia secara terpisah.

## Server MCP yang dihosting

Hubungkan agen Anda langsung ke pustaka yang sama tanpa akun.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Kode skill ini tersedia dengan [Lisensi MIT](../LICENSE).
