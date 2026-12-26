# SVG Diagram ajan becerisi

[English](../README.md) · [简体中文](./zh-Hans.md) · [Deutsch](./de.md) · [Español](./es.md) · [Français](./fr.md) · [Português (Brasil)](./pt-BR.md) · [日本語](./ja.md) · [Bahasa Indonesia](./id.md) · [繁體中文](./zh-Hant.md) · [Tiếng Việt](./vi.md) · [한국어](./ko.md) · [Italiano](./it.md) · [Nederlands](./nl.md) · **Türkçe** · [Polski](./pl.md)

Ajanınızdan bir diyagram çizmesini isteyin. Ajan, [1.073 şablondan](https://svgdiagram.ai/tr/templates) birini seçer, içeriğinizi şablona yerleştirir ve sonucu SVG olarak kaydeder. Hizmet düzenlenebilir bir kopya kaydederse bağlantıya sahip herkes bu kopyayı 30 gün boyunca tarayıcıda düzenleyebilir. Beceri ticari kullanım için de ücretsizdir. Hesap veya API anahtarı gerekmez.

<a href="https://svgdiagram.ai/tr/edit/swot-quadrant-letter-badges-bullets"><img src="https://svgdiagram.ai/examples/tr/swot-quadrant-letter-badges-bullets.webp" width="460" alt="Yemek yapmak için malzeme paketleri sunan Brightside girişiminin SWOT analizi" /></a>

## Kurulum

```bash
npx skills add tonyzedginidze/svgdiagram-skill
```

[skills CLI](https://skills.sh) aracı Claude Code, Cursor, Codex, Windsurf, Antigravity ve diğer ajanları destekler. Beceriyi kullanmak için Node.js 18.3 veya sonraki bir sürüm ve ağ bağlantısı gerekir.

## Diyagram isteme örnekleri

- Çevrim içi sipariş sürecini çiz. Ödeme başarısız olduğunda veya ürün stokta kalmadığında neler olduğunu da göster.
- Bu deponun mimarisini çiz ve diyagramı README dosyasıyla aynı klasöre kaydet.
- Bu sürüm notlarını bir zaman çizelgesine dönüştür.
- `team.md` dosyasından bir organizasyon şeması oluştur.
- Üç fiyatlandırma planımızı bir tabloda karşılaştır.

Ajanınız akış şeması, yol haritası, grafik, huni diyagramı, döngü veya zihin haritası arayabilir. Şablonun alanlarını inceleyebilir, renkleri, yazı tiplerini ve diğer seçenekleri belirleyebilir. Her şablonun metin uzunluğu ve öğe sayısı için ayrı sınırları vardır.

## Eksiksiz bir örneği deneyin

Bu depoyu klonladığınız klasörde aşağıdaki komutları çalıştırarak `design.json`, `content.json` ve `swot.svg` dosyalarını oluşturun. Kendi analizinizi çizmek için `content.json` içindeki metni değiştirip son komutu yeniden çalıştırın.

```bash
node skills/svgdiagram/scripts/svgdiagram.mjs search SWOT --language tr
node skills/svgdiagram/scripts/svgdiagram.mjs design swot-quadrant-letter-badges-bullets --language tr > design.json
node -e "require('node:fs').writeFileSync('content.json', JSON.stringify(require('./design.json').example, null, 2))"
node skills/svgdiagram/scripts/svgdiagram.mjs render swot-quadrant-letter-badges-bullets --language tr --parameters content.json --out swot.svg
```

Arama yaparken, şablon ayrıntılarını alırken ve diyagramı oluştururken `--language` için aynı değeri kullanın. `en`, `zh-Hans`, `de`, `es`, `fr`, `pt-BR`, `ja`, `id`, `zh-Hant`, `vi`, `ko`, `it`, `nl`, `tr` veya `pl` değerlerinden birini seçin. Bu seçim örnekleri, sabit etiketleri ve tipografiyi belirler. Kendi metniniz yazdığınız gibi kalır. Birden fazla dilde kullanılan Han karakterleri için basitleştirilmiş Çinceyi `zh-Hans`, geleneksel Çinceyi `zh-Hant`, Japoncayı `ja` veya Koreceyi `ko` ile belirtin. Dil etiketi belirtilmezse sistem Japoncayı kana, Koreceyi Hangıl, geleneksel Çinceyi ise Bopomofo karakterlerinden tanır. Yalnızca Han karakterleri varsa varsayılan olarak basitleştirilmiş Çince biçimlerini kullanır.

`design.json` içindeki `example` alanında, istediğiniz dilde düzenlenebilir örnek veriler bulunur. `guidance` alanı, ajana yönelik İngilizce yazım talimatlarını içerir. `content.json` dosyasına kopyalanan değerleri düzenlerken alan adlarını koruyun ve yalnızca `parameterSchema` tarafından izin verilen değerleri kullanın.

## Verileriniz nereye gönderilir?

Ajanınız verileri hazırlar. [Paketle gelen Node.js betiği](../skills/svgdiagram), diyagram içeriğini HTTPS üzerinden `api.svgdiagram.ai` adresinde barındırılan MCP sunucusuna gönderir. Betik üçüncü taraf paketlerine ihtiyaç duymaz. Sunucu isteğe bağlı düzenleme bağlantısını (`editUrl`) döndürmese bile alınan SVG dosyasını bilgisayarınıza kaydeder. Başka bir uç nokta seçmek için `SVGDIAGRAM_MCP_URL` değerini ayarlayın. Verileri svgdiagram.ai adresine göndermeden diyagram oluşturmak için ayrıca sunulan [yerel CLI aracını, ajan becerisini veya stdio üzerinden çalışan MCP sunucusunu](https://github.com/tonyzedginidze/svgdiagram/blob/main/docs/tr.md) kullanın.

## Barındırılan MCP sunucusu

Ajanınızı hesap açmadan doğrudan aynı kitaplığa bağlayın.

```text
https://api.svgdiagram.ai/rest/v1/mcp
```

Becerinin kaynak kodu [MIT Lisansı](../LICENSE) kapsamında sunulur.
