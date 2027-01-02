export type SeoPage =
  | 'home' | 'about' | 'services' | 'website-design' | 'e-commerce' | 'ai-automation'
  | 'seo-performance' | 'whatsapp-commerce' | 'meta-ads' | 'careers' | 'contact' | 'blog'
  | 'blog-shopify' | 'blog-mistakes' | 'blog-marketplace' | 'blog-ai-search'
  | 'blog-ai-product-content' | 'blog-whatsapp-automation'
  | 'blog-google-not-visible' | 'blog-chatgpt-visibility' | 'blog-dynamic-seo-2026' | 'blog-chatgpt-ads-2026' | 'blog-chatgpt-searchbot-2026' | 'blog-multimodal-search-2026' | 'blog-web-pricing-2026'
  | 'blog-ikas-shopify-2026' | 'blog-mobile-ecommerce-conversion' | 'blog-ikas-cost-2026' | 'blog-marketplace-commission-2026'
  | 'blog-shopify-pos-tr-2026' | 'blog-micro-export-etgb-2026' | 'blog-b2b-wholesale-portal-2026'
  | 'blog-kvkk-web-ai-2027' | 'blog-search-console-ai-2027' | 'blog-ai-shopping-agents-2027' | 'blog-merchant-center-data-2027' | 'blog-turkiye-ecommerce-outlook-2027'
  | 'work' | 'work-headwear' | 'work-misima' | 'work-artman' | 'work-adakci';

interface SeoEntry { title: string; description: string; }

const seo: Record<SeoPage, SeoEntry> = {
  'blog-kvkk-web-ai-2027': { title: '2027 KVKK Rehberi: E-Ticaret, Formlar, Çerezler ve Yapay Zekâ', description: 'Web sitesi ve e-ticaret için KVKK kontrolü: aydınlatma, açık rıza, çerezler, VERBİS, AI otomasyonu ve yurt dışı veri aktarımı.' },
  'blog-search-console-ai-2027': { title: 'Search Console’da AI Görünürlüğü: 2027 Rehberi', description: 'AI Overviews ve AI Mode görünürlüğünü Search Console verileriyle ölçün; gösterim, tıklama, sorgu grupları ve dönüşüm odaklı analiz planı oluşturun.' },
  'blog-ai-shopping-agents-2027': { title: '2027’de AI Alışveriş Ajanlarına Hazır Mağaza', description: 'Ürün verisi, katalog, stok, teslimat, iade ve kanal uygunluğu kontrolleriyle e-ticaret mağazanızı yapay zekâ destekli alışverişe hazırlayın.' },
  'blog-merchant-center-data-2027': { title: 'Google Merchant Center Fiyat ve Stok Rehberi 2027', description: 'Ürün sayfası, Merchant Center ve yapılandırılmış veri arasındaki fiyat, stok ve varyant uyumsuzluklarını tespit edip düzeltmek için pratik rehber.' },
  'blog-turkiye-ecommerce-outlook-2027': { title: 'Türkiye E-Ticaret 2027: Verilerle Satış Stratejisi', description: 'Ticaret Bakanlığı’nın 2025 resmi e-ticaret verilerinden hareketle 2027 için satış kanalı, bütçe, kârlılık, mobil ödeme ve kampanya planınızı oluşturun.' },
  home: { title: 'QCT Commerce — Türkiye için Dijital Ticaret Sistemleri', description: 'E-ticaret, web, görünürlük ve yapay zekâ destekli büyüme altyapılarını satış odaklı tek sistemde kuruyoruz.' },
  about: { title: 'Hakkımızda — QCT Commerce Türkiye', description: 'QCT Commerce’ın Türkiye’deki KOBİ, üretici, perakendeci ve e-ticaret markaları için dijital büyümeye nasıl yaklaştığını keşfedin.' },
  services: { title: 'E-ticaret ve Dijital Büyüme Hizmetleri', description: 'E-ticaret altyapısı, web tasarım, WhatsApp satış, SEO, GEO, AEO, AIO, Meta reklamları ve yapay zekâ otomasyonu hizmetlerini inceleyin.' },
  'website-design': { title: 'Web Sitesi Yaptırma & Web Tasarım Fiyatları | QCT Commerce', description: 'Kurumsal ve kişisel web sitesi yaptırmak isteyenler için mobil uyumlu tasarım, site yenileme ve şeffaf fiyatlar. Başlangıç 9.900 TL.' },
  'e-commerce': { title: 'E-Ticaret Sitesi Kurma ve Fiyatları | QCT Commerce', description: 'WooCommerce, Shopify ve ikas ile e-ticaret sitesi kurulumu. Toptan ve perakende satış, bayi ihtiyaçları, ürün girişi ve fiyat kapsamı. 24.900 TL’den.' },
  'ai-automation': { title: 'B2B Yapay Zekâ Otomasyonları — QCT Commerce', description: 'Talep yönlendirme, veri işleme, özetleme ve ekip devri gibi tekrarlayan işleri azaltan insan kontrollü yapay zekâ otomasyonları kuruyoruz.' },
  'seo-performance': { title: 'SEO Hizmeti, GEO & AI Görünürlük | QCT Commerce', description: 'Sitenizin tarama, indeksleme ve teklif akışını inceleyin. Teknik SEO, GEO, AEO ve yapay zekâ görünürlüğü için denetim ve aylık çalışma seçenekleri.' },
  'whatsapp-commerce': { title: 'B2B WhatsApp Satış Sistemleri — QCT Commerce', description: 'Web, ürün sayfası ve reklamlardan gelen talepleri bağlamlı, ölçülebilir ve ekip kontrolündeki WhatsApp satış akışlarına dönüştürüyoruz.' },
  'meta-ads': { title: 'Meta Reklamları ve Landing Page — QCT Commerce', description: 'Meta reklamlarını teklif ile eşleşen mobil landing page, net CTA, WhatsApp veya form akışı ve doğru dönüşüm ölçümüyle birlikte kuruyoruz.' },
  careers: { title: 'Kariyer ve İş Birliği — QCT Commerce', description: 'QCT Commerce kariyer duyurularını, çalışma ilkelerini ve genel iş birliği başvuruları için paylaşmanız gereken bilgileri inceleyin.' },
  contact: { title: 'İletişim — QCT Commerce Türkiye', description: 'E-ticaret veya dijital büyüme projenizi anlatmak için QCT Commerce’a e-posta veya WhatsApp üzerinden ulaşın.' },
  blog: { title: 'E-ticaret ve Dijital Büyüme Blogu', description: 'Türkiye’de e-ticaret altyapısı, Shopify, yapay zekâ araması, WhatsApp satış, dönüşüm ve dijital büyüme için uygulamaya dönük rehberler.' },
  'blog-shopify': { title: 'Shopify Mağaza Kurma Rehberi — Türkiye', description: 'Türkiye’de Shopify mağazası kurmadan önce ürün yapısı, ödeme, kargo, mobil deneyim, ölçüm ve operasyon için planlanması gereken adımlar.' },
  'blog-mistakes': { title: 'E-ticaret Sitesinde Sık Yapılan Hatalar', description: 'Ürün sayfası, mobil deneyim, ödeme akışı, ölçüm ve içerik yapısında e-ticaret satışını zorlaştıran temel hataları ve çözüm yollarını inceleyin.' },
  'blog-marketplace': { title: 'Pazaryerinden Kendi E-ticaret Sitenize Geçiş', description: 'Pazaryeri satışlarını kesmeden kendi e-ticaret kanalınızı kurmak için veri, operasyon, maliyet, marka deneyimi ve geçiş planını değerlendirin.' },
  'blog-ai-search': { title: 'Google AI Overviews, GEO ve AIO Rehberi 2026', description: 'Google AI Overviews, GEO, AEO ve AIO için içerik yapısı, schema, marka sinyalleri ve ölçüm adımlarını içeren güncel arama görünürlüğü rehberi.' },
  'blog-ai-product-content': { title: 'Yapay Zekâ ile Ürün Açıklaması Hazırlama', description: 'AI ile SEO ve satış odaklı ürün açıklaması üretirken veri doğruluğu, içerik şablonu, editör kontrolü ve benzer içerik riskini yönetin.' },
  'blog-whatsapp-automation': { title: 'WhatsApp Satış Otomasyonu Nasıl Kurulur?', description: 'B2B işletmeler için web ve reklam taleplerini toplayan, doğru ekibe yönlendiren ve insan kontrollü takip sağlayan WhatsApp satış otomasyonu rehberi.' },
  'blog-google-not-visible': { title: 'Web Sitem Google’da Neden Çıkmıyor? 2026 Kontrol Rehberi', description: 'Web siteniz Google’da görünmüyorsa indeksleme, Search Console, robots, canonical, içerik, yerel SEO ve teknik sorunları adım adım kontrol edin.' },
  'blog-chatgpt-visibility': { title: 'ChatGPT’de Firmam Nasıl Görünür? AI Görünürlük Rehberi', description: 'Firmanızın ChatGPT, Gemini ve diğer yapay zekâ sistemlerinde doğru anlaşılması için marka varlığı, içerik, schema, kaynak ve GEO/AEO adımlarını inceleyin.' },
  'blog-dynamic-seo-2026': { title: 'Dinamik SEO Nedir? SEO, GEO, AEO ve AIO 2026 Rehberi', description: 'Tek seferlik SEO yerine Search Console verisi, teknik takip, içerik ve GEO/AEO/AIO optimizasyonuyla çalışan dinamik SEO modelini inceleyin.' },
  'blog-chatgpt-ads-2026': { title: 'ChatGPT Ads 2026: Reklam Verme, CPC ve Sponsored Agents', description: 'ChatGPT Ads, Ads Manager, CPC teklif, conversational intent, Sponsored Agents ve AI-native reklam landing page stratejisini inceleyin.' },
  'blog-chatgpt-searchbot-2026': { title: 'OAI-SearchBot ve ChatGPT Search Görünürlüğü 2026', description: 'robots.txt, OAI-SearchBot, canonical, crawl erişimi, GEO/AEO/AIO ve ChatGPT Search görünürlüğü için teknik kontrol listesi.' },
  'blog-multimodal-search-2026': { title: 'Multimodal Arama SEO 2026: Görseller ve AI Arama', description: 'Görsel arama, multimodal keşif, ürün görselleri, alt metin, schema ve içerik bağlamını SEO/GEO/AIO yapısında nasıl planlayacağınızı öğrenin.' },
  'blog-web-pricing-2026': { title: 'Web Sitesi Yaptırma Fiyatları 2026: Neye Göre Değişir?', description: 'Kurumsal web, e-ticaret, site yenileme ve SEO projelerinde fiyatı belirleyen kapsam, sayfa, ürün, entegrasyon ve bakım kalemlerini şeffaf biçimde öğrenin.' },
  'blog-ikas-shopify-2026': { title: 'ikas mı Shopify mı? Türkiye için 2026 Karşılaştırması', description: 'ikas ve Shopify’ı Türkiye pazarı için ödeme, entegrasyon, yönetim, uluslararası satış, SEO ve toplam sahip olma maliyeti açısından karşılaştırın.' },
  'blog-mobile-ecommerce-conversion': { title: 'Mobil E-Ticaret Sitesi Neden Satış Yapmıyor? 2026 Rehberi', description: 'Mobil e-ticaret dönüşümünü düşüren hız, menü, filtre, ürün sayfası, sepet ve ödeme sorunlarını tespit etmek için uygulamalı kontrol listesi.' },
  'blog-ikas-cost-2026': { title: 'ikas Ne Kadar? 2026 Paket, Kurulum ve Ek Maliyetler', description: 'ikas ne kadar? Güncel platform paketini resmi kaynaktan doğrulayın; kurulum, tema, ürün, SEO, entegrasyon ve operasyon maliyetlerini ayrı planlayın.' },
  'blog-marketplace-commission-2026': { title: 'Pazaryeri Komisyon Oranları 2026: Trendyol, Hepsiburada, n11', description: 'Trendyol, Hepsiburada, Amazon Türkiye, n11, Pazarama ve ÇiçekSepeti komisyon ve ek maliyetlerini karşılaştırın; gerçek kâr marjınızı hesaplayın.' },
  'blog-shopify-pos-tr-2026': { title: 'Shopify Türkiye Sanal POS & Komisyonlar 2026: iyzico, PayTR', description: 'Türkiye’de Shopify mağazası için iyzico, PayTR, Stripe ve Shopify işlem komisyonlarını, taksit kurulumunu ve döviz tahsilat farklarını karşılaştırın.' },
  'blog-micro-export-etgb-2026': { title: 'Mikro İhracat (ETGB) E-İhracat Rehberi 2026: KDV İadesi', description: 'Türkiye’den yurt dışına ETGB mikro ihracat ile satış yaparken fatura, kargo, gümrük sınırı, KDV iadesi ve çok dilli e-ticaret kurulum adımlarını öğrenin.' },
  'blog-b2b-wholesale-portal-2026': { title: 'B2B Bayilik ve Toptan Satış E-Ticaret Sitesi Kurulumu 2026', description: 'Üretici ve distribütörler için bayi özel fiyatlandırma, minimum sipariş adedi (MOQ), cari hesap takibi ve teklif akışıyla B2B e-ticaret mimarisi.' },
  work: { title: 'Seçili Web ve E-ticaret Çalışmaları — QCT Commerce', description: 'QCT Commerce’in kurumsal web, e-ticaret ve dijital platform projelerini gerçek site ön izlemeleri ve vaka çalışmalarıyla inceleyin.' },
  'work-headwear': { title: 'HEADWEAR E-ticaret Vaka Çalışması — QCT Commerce', description: 'HEADWEAR için ürün keşfi, çok dilli mağaza yapısı, mobil alışveriş ve teknik arama temellerini birleştiren e-ticaret çalışmasını inceleyin.' },
  'work-misima': { title: 'Misima Group Web Vaka Çalışması — QCT Commerce', description: 'Misima Group için web stratejisi, bilgi mimarisi, arayüz tasarımı ve geliştirmeyi birleştiren kurumsal dijital deneyimi inceleyin.' },
  'work-artman': { title: 'Artman Group Web Vaka Çalışması — QCT Commerce', description: 'Artman Group’un geniş kurumsal hizmet portföyünü açık kategoriler, güven içeriği ve iletişim yollarıyla düzenleyen web çalışmasını inceleyin.' },
  'work-adakci': { title: 'Adakçı / Öz-Ha Bağış Sitesi — QCT Commerce', description: "Adakçı / Öz-Ha için kampanyaları, mobil bağış sepetini ve medya galerisini bir araya getiren çok dilli bağış platformu." },
};

export function getPageSeo(page: SeoPage): SeoEntry { return seo[page]; }
