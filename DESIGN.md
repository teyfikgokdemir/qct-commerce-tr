# QCT Commerce — DESIGN.md

> Durum: Tasarım rehberi taslağı, 31 Aralık 2026 (TSİ). Kaynak: `teyfikgokdemir/qct-commerce-tr` deposunun okunan `main` sürümü ve Teyfik Gökdemir'in onayladığı görsel tercihler. Bu belge değişiklik veya yayın onayı değildir.

## 1. Kimlik ve görsel amaç

QCT Commerce, Türkiye ve Azerbaycan odaklı kurumsal web, e-ticaret ve dijital görünürlük markasıdır. Sade, sıcak, çağdaş, premium fakat anlaşılır bir danışmanlık/üretim hissi vermeli. **Fildişi cam + bordo/kiraz + grafit**, canlı ürün/iş görselleri ve gerçekçi cam-metal 3D sahneler imzadır. QCT Studio'nun koyu nane yeşili mühendislik stilini kullanma. Marka logosu, sosyal medya ikonlarının özgün renkleri ve mevcut yerelleştirilmiş metinleri koru.

## 2. Renkler ve tipografi

Aşağıdaki tokenlar güncel `commerce-palette.css` içinden doğrulanmıştır; eski mercan ve mavi taban CSS'leri cascade içinde kalsa da yeni tasarımın kaynağı değildir. Görsel değişiklikte yeni renk icat etme.

| Rol | Mevcut değer |
|---|---|
| Ana fildişi zemin / `--home-cream` | `#f7f3ec` |
| Ana yazı / `--home-ink` | `#211f1c` |
| İkincil yazı / `--home-muted` | `#5d554b` |
| Ayırıcı / `--home-line` | `#d7cdbf` |
| Belirgin sınır / `--home-outline` | `#807467` |
| Birincil vurgu / `--home-cherry` | `#b4233c` |
| Hover / `--home-cherry-hover` | `#911a30` |
| Açık yüzey / `--home-tint` | `#eee7dc` |
| Koyu grafit / `--home-graphite` | `#101319` |
| Beyaz / `--home-white` | `#ffffff` |
| Koyu sahne bordo/pembe vurgusu | `#ffaab4` (`--qct-berry-highlight`), `#f8e9eb` (`--qct-berry-soft`) |

- Ana CTA kiraz/bordo zemin + beyaz yazı; hover koyu kiraz. İkincil CTA şeffaf/açık zemin ve belirgin çerçeve. Koyu yüzeylerde mevcut açık yazı ve sıcak bordo vurgular.
- Temel font zinciri: `system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif` (mevcut CSS). Yeni ücretli/tescilli font ekleme; kullanılan font varsa lisansını koru.
- H1/H2 ve alt açıklamalar geniş ekranda mümkünse tek satır, ortalı ve rahat okunur; taşma veya okunmaz küçülme pahasına tek satıra zorlama. Mevcut hero yerleşimi farklıysa mevcut kompozisyon öncelikli. Mobilde doğal kırılma `text-wrap: balance/pretty`, en uzun EN/AZ metinlerle doğrulama.
- Gösterişli tipografi yerine net başlık hiyerarşisi ve düzenli satır aralığı (örneğin ana CSS body 1.6). Numaralı 01/02 kart rozetleri yok; sayısal veri, fiyat ve süreç adımları gerekiyorsa gerçek anlamıyla kullan.

## 3. Layout ve ana sayfa

- `HomePage.astro` TR/EN için `QctCommerceV2.astro` / `QctCommerceV2En.astro` kullanır; AZ ayrı `AzerbaijaniHome.astro`. Üçü de aynı marka, aynı bileşen ilkeleri, yerel sayfa/para birimi bağlamı.
- **Fildişi cam hero**: güncel `.qct-motion-home > section.qct-hero > .qct-hero-grid::before`, `/images/qct-commerce-2026/qct-hero-ivory-glass.webp` tam geniş arka plan; mevcut hero geometrisini ve fiyat hesaplayıcısını bozma. Görsel metni örtmemeli; mobilde mevcut kırpma/gradient içeriğin okunur kalmasını sağlar.
- Hero ilk görünümde ana faydayı, ana CTA'yı ve ilgili aksiyonu gösterir; tek kaydırma hissi. Gereksiz rig/ikinci 3D blok veya hesaplayıcı üzerine dekor ekleme (kullanıcının daha önce kaldırdığı hesaplayıcı objesini geri getirme). Var olan metin ve fiyat işleyişi kalmalı.
- Gerçekçi, premium fotoğraf/3D cam-metal kompozitleri tercih et; vektör oyuncak estetiği, marka taklidi ve stok görseliyle sahte proje kanıtı yok.
- Sistem sahnesi `CommerceExperience` erişilebilir katman seçimleriyle gerçekçi WebP görselleri; `refined-hero.css` 16:10 sahne, 16px köşe (mobil 12px), alt açıklama şeritleri. Hover sadece hover destekli ve hareket azaltma tercihi olmayan cihazlarda hafif 3D; sayfa zıplamasın.
- Geniş ekran bölüm başlığı ortalı, kart başlık/ikon hizası ortak, içerik 3–4 sütunsa sütunlar eşit ve `minmax(0,1fr)` kullan. Mobil tek sütun veya mevcut dengeli adaptasyon. Örnek mevcut marketplace max 1540px dış alan / 1156px kart ızgarası, sadece ilgili bölümün mevcut ölçüsü; global olarak zorla uygulama.
- Genişliğe göre mevcut 760px/1000px eşikleri korunmalı. Mobilde kart açıklamalarını saklayarak yapay eşit yükseklik yaratma.

## 4. Onaylı liquid-glass navbar

- Mevcut `Header.astro`, `glass-navbar.css` ve `glass-navbar.js` birlikte otoritedir. Logo solda, asıl nav ortada, dil/CTA sağda; merkezleme boş alanların eşit olmaması nedeniyle kaymamalı.
- Dış sticky alan 72px masaüstü / 66px mobil sabit rezerv; iç kabuk normal 64px / mobil 58px, compact 55px / 52px. Kabuk üstte 7px, scroll halinde **6px**, mobil 6px. 21px yarıçap, fildişi cam `rgba(247,243,236,.87)`, blur 25px / saturation 130%, ince beyaz sınır ve ölçülü gölge. Tam sayfa reflow yok.
- Masaüstünde hareketli cam gösterge pointer ve klavye odak ile çalışır. Hover arka planını mavi/boyanmış ayrı kutulara döndürme. Servis flyout'unda ilgili gerçek görseller menü keşfedilince yüklenir, decode tamamlanınca çift katman crossfade; sabit boyutlar ve başlık eşleşmesi.
- Scroll yüksekliği 80px altında compact kapalı; yeterli yön değişiminde (~12px) kompakt mod. Açık flyout/mobil menüde kompakt değişmez.
- 999px ve altı mevcut fildişi mobil panel; hizmetler akordeon, alt CTA/dil menüsü, güvenli alan ve 100dvh max yükseklik; 360px üzerinde 2 sütun hizmet kısayolları. Dar 320px'te okunabilir tek sütun/uygun sarım. Touch'ta hover zorunlu değil; gerçek buton ve klavye erişimi.
- `prefers-reduced-motion` ve varsa `prefers-reduced-transparency` desteği; hareket ve cam ışığı kapatılsa da menü, CTA, aktif link okunur kalmalı.

## 5. Kartlar, formlar, CTA, ticari veriler

- Birincil aksiyon mevcut web sitesi teklif/iletişim rotasına veya mevcut onaylı WhatsApp akışına gider; sosyal DM'ye yönlendirme ekleme. Sayfaya uygun mevcut linki koru. Footer bağlantıları ve kaynak bilgileri, marka logosu, yasal sayfalar değişmez.
- WhatsApp **sol**, yukarı çık **sağ**; mevcut bileşen scroll >200px görünürlük eşiği, safe-area ve mobil düzeni korunur. Mobil scroll-up yaklaşık 72px + bottom safe-area; diğer floating öğelerle, çerez bildirimiyle veya gelecekteki chat ile örtüşmemeli. Sosyal logoları kendi orijinal renklerinde kullan.
- Form kontrolleri native input/select semantiği, label, klavye, doğrulama ve belirgin focus; `commerce-palette.css` teklif formunda fildişi, bordo dış çizgi ve native seçici. Yeni özel select ekleyip erişimi azaltma. Fiyat/teklif kartları semantik label, güncel kapsam, vergi ve pazara göre doğru birim (TR/EN Türkiye TL, AZ AZN) ve başlangıç fiyatı notu.
- Ticari değerler tasarım tokenı değildir. Fiyat, SKU sınırı, kampanya, kapsam, garanti, canlı stok/ödeme sözleri sadece doğrulanmış mevcut veri ve kullanıcı onayıyla değiştirilir. Gerçek proje ekranları / kanıtlı vaka görseli tercih et; kurgusal mockup'ı demo olarak işaretle.
- Chat, WhatsApp ve teklif bileşeni birbirine karıştırılmaz; henüz açılmayan API/staging sistemi kapalı kalır. Çerez tercihini göstermeden koşullu analitik yükleme veya yeni üçüncü taraf gönderim yok.

## 6. Hareket, erişilebilirlik ve kalite kapısı

- Motion animasyonları kontrollü transform/opacity, sabit geometri, progressive enhancement; tek sahnede kısa ve doğal. Yeni ağır 3D/webGL veya animasyon bağımlılığı ekleme; onaylı görseli geçici çizimle değiştirme.
- Hero ve CTA için erişilebilir isim, anlamlı görsel alt metin (dekoratif boş), mantıklı başlık sırası, klavyeyle tam gezinme; focus görünür, Escape ile kapatma, açık menüde focus yönetimi ve geri dönüş. Dokunma alanında yeni bileşen için hedef ≥44×44 CSS px; metin kontrastı normal metinde WCAG AA ≥4.5:1, büyükte ≥3:1 (test hedefi, otomatik uygunluk iddiası değil).
- Önizlemede 320/390/768/1024/1440px; TR/EN/AZ ana sayfa, servis, fiyat, work, iletişim; navbar açık/kapalı/scroll compact, uzun çeviri, tab/esc, reduced-motion, mobil çerez reddet/ayarlar, form hata/başarı ve CTA doğru marka. Yatay kaydırma ve layout shift yok.
- Web performansı korunur: mevcut responsive WebP ve boyutlar, lazy loading yalnız below-fold içerik, LCP öğesi temkinli önceliklendirme, gereksiz harici font/library yok. Gerçek test olmadan performans, SEO sıralaması, gelir artışı garanti edilmez.
- Önce yalnız offline/preview diff ile mevcut canlı tasarımla karşılaştır. Kullanıcının ayrıca açık yayın onayı olmadan deploy, merge, push, analitik/izin değişikliği yok.

## 7. Kaynak izleri (okunan main, blob SHA)

| Depo dosyası | Blob SHA |
|---|---|
| `src/layouts/BaseLayout.astro` | `32f469679fcf19e3643757744d1603fec6646bd0` |
| `public/styles/commerce-palette.css` | `fe77ca05dcd5bd2c9d1dc1d7527fe0a459bfe54c` |
| `public/styles/base.css` | `df4497bc8ee83c4815112f96f869b2e425fb7cfc` |
| `public/styles/glass-navbar.css` | `e2309b188eda4cac1bb7e8f77993f4571e66e63a` |
| `public/scripts/glass-navbar.js` | `ccfdf5bf779daae3e3d1ae6d3f297ea7f30b7725` |
| `public/styles/refined-hero.css` | `bb7a6468f99973f853e47757896ab21aaab6b8ed` |
| `src/styles/qct-commerce-motion.css` | `4cac10dbe41f1973fb3dd408e3664494b16ccc9e` |
| `src/components/Header.astro` | `4cb8b097e075311c5cbc11abd31f0c277181aecf` |
| `src/components/HomePage.astro` | `fc70cc3a37cc2d0c97c24fdd573ee3dbe6ec8c2e` |
| `src/components/QctCommerceV2.astro` | `9b09e1bc1afd8c33747654ad68d709d5df4b97a1` |
| `src/components/QctCommerceV2En.astro` | `ae6bdf429202a1401c2a0741a6006dc6f5a31ad3` |
| `src/components/AzerbaijaniHome.astro` | `a68640e40fe1cea17cab795d32690f513b282268` |
| `src/components/CommerceExperience.astro` | `0d01d58cc2a8d824807d14130fca48607143e006` |
| `src/components/PricingPage.astro` | `4bc0ded98f670bcf53ce7cb152937436fd424768` |
| `src/components/Footer.astro` | `b437c4f6f6780e694ab6f3329ed262eecbcfd214` |
| `src/components/WhatsAppButton.astro` | `e2f19d3fccc0c82cb81213e15bdade199691b664` |
| `src/components/CookieConsent.astro` | `adbf40487e866631e4b030f61673fda3376cd06b` |

Kaynak erişimi: [QCT Commerce GitHub](https://github.com/teyfikgokdemir/qct-commerce-tr). Bloblar okuma anına ait, yayın sürümü veya canlı kullanıcı testi doğrulaması değildir. Geliştirmeden önce güncel kaynak/cascade karşılaştırması zorunludur.
