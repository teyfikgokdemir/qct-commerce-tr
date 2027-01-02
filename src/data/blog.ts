import type { SeoPage } from '../i18n/seo';

export interface BlogSection { heading: string; paragraphs: string[]; items?: string[]; }
export interface BlogArticle {
  slug: string; seoKey: SeoPage; title: string; excerpt: string; published: string; modified: string;
  intro: string; summary: string[]; sections: BlogSection[]; sources?: { label:string; href:string }[]; relatedService: { label: string; href: string };
}

export const articles: BlogArticle[] = [
  {
    "slug": "kvkk-e-ticaret-form-cerez-yapay-zeka-2027",
    "seoKey": "blog-kvkk-web-ai-2027",
    "title": "2027 KVKK Rehberi: E-Ticaret, Formlar, Çerezler ve Yapay Zekâ",
    "excerpt": "Web sitesi ve e-ticaret için KVKK kontrolü: aydınlatma, açık rıza, çerezler, VERBİS, AI otomasyonu ve yurt dışı veri aktarımı.",
    "intro": "Bir e-ticaret mağazası veya kurumsal web sitesi sadece ürün ve hizmet sunmaz; iletişim, ödeme, destek ve ölçüm akışlarında kişisel veri de işleyebilir. 2027’ye girerken işletmeler için asıl soru, her araçta hangi verinin hangi amaçla işlendiği ve bu işlemin gerçekten nasıl kontrol edildiğidir.",
    "summary": [
      "Aydınlatmayı açık rızadan ayırın; her işlem için doğru hukuki sebebi belirleyin.",
      "İhtiyaç dışı veri toplamayı azaltın, isteğe bağlı çerezleri uygun izin öncesinde çalıştırmayın.",
      "VERBİS yükümlülüğünü firma bazında değerlendirin.",
      "AI destek sistemlerini ve yurt dışı aktarımını devreye almadan inceleyin."
    ],
    "sections": [
      {
        "heading": "1. Aydınlatma ile açık rıza aynı şey değildir",
        "paragraphs": [
          "6698 sayılı Kanun kapsamında veri sorumlusu, kişisel veri toplanırken kimliğini, işleme amaçlarını, kimlere hangi amaçla aktarabileceğini, toplama yöntemini ve hukuki sebebini, ayrıca ilgili kişinin haklarını anlaşılır biçimde açıklamalıdır. Genel bir gizlilik politikası, her işlem için gerekli aydınlatmayı otomatik olarak karşılamaz.",
          "Kurulun 18 Şubat 2026 tarihli 2026/347 ilke kararı uyarınca aydınlatma ile açık rıza birbirinden ayrı hazırlanmalıdır. Ancak açık rıza her işlemde zorunlu değildir. Sözleşmenin kurulması veya ifası için gerçekten gerekli olan veri işleme gibi başka bir hukuki sebep varsa, bu sebep değerlendirilir; müşteri zorunlu bir pazarlama onayına yönlendirilmez."
        ]
      },
      {
        "heading": "2. İletişim, teklif ve sipariş formlarını sadeleştirin",
        "paragraphs": [
          "Teklif isteyen bir kişiden yalnızca yanıt için gereken bilgileri isteyin. Sipariş ve teslimat için gerekli alanlarla, reklam veya kampanya aboneliği gibi ayrı amaçlara ilişkin alanları birbirinden ayırın. Aydınlatma metni veri toplanmadan veya toplanırken kolayca ulaşılabilir olsun; okundu bilgisini açık rıza gibi sunmayın.",
          "Açık rıza gerekiyorsa ayrı, belirli amaca yönelik, bilgilendirilmiş ve özgürce verilebilen bir tercih sağlayın. Önceden işaretlenmiş kutulardan, farklı amaçları tek onayda birleştirmekten veya hizmeti gereksiz izin şartına bağlamaktan kaçının. Saklama sürelerini amaç ve yasal yükümlülüklerle birlikte belirleyin."
        ]
      },
      {
        "heading": "3. Çerez banner’ını değil gerçek veri akışını test edin",
        "paragraphs": [
          "Sepet, oturum güvenliği veya açıkça talep edilen bir hizmeti sunmak için gerçekten gerekli çerezler farklı değerlendirilir. Reklam, performans veya analitik gibi isteğe bağlı çerezlerde başka geçerli işleme şartı yoksa açık rızaya dayalı opt-in uygulayın; ziyaretçi tercihini vermeden ilgili teknolojiler çalışmasın.",
          "Kabul etme, reddetme ve tercih değiştirme yollarını kolay bulunur ve benzer görünürlükte tasarlayın. Temiz tarayıcı profilinde izin öncesi, ret, kabul ve izni geri çekme senaryolarını çerez, depolama ve ağ istekleri üzerinden kontrol edin. Çerez kullanılmaması tek başına kişisel veri işlenmediği anlamına gelmez."
        ]
      },
      {
        "heading": "4. VERBİS yükümlülüğü şirkete göre değişir",
        "paragraphs": [
          "Kurulun 2025/1572 kararı ve uygulama duyurusundaki genel istisna, ana faaliyeti özel nitelikli kişisel veri işleme olmayan, yıllık çalışan sayısı 50’den az ve mali bilanço toplamı 100 milyon TL’den az veri sorumluları için geçerlidir. Ana faaliyeti özel nitelikli kişisel veri işleme olanlar için farklı eşikler ve ayrıca başka istisnalar vardır.",
          "İşletmenin defter tutma yöntemini, tamamlanmış mali yılını, faaliyetini ve istisna şartlarını mali müşavir ve hukuk danışmanıyla doğrulayın. Sicil kaydı gerekmese bile kişisel verilerin korunması yükümlülükleri ortadan kalkmaz."
        ]
      },
      {
        "heading": "5. Yapay zekâ ve yurt dışı aktarımını birlikte değerlendirin",
        "paragraphs": [
          "Canlı destek botları, CRM, analitik ve yabancı AI API’leri kullanıldığında iletişim bilgileri, konuşma içerikleri veya teknik tanımlayıcılar hizmet sağlayıcılarına ulaşabilir. Araçların gerçekten gönderdiği veri, işleme ve erişim ülkeleri, alt işleyenler, saklama, silme ve model geliştirme koşulları belgelenmelidir. Gerçek müşteri verisi yerine sentetik test verileri kullanın; gereksiz tanımlayıcıları göndermeyin.",
          "Kişisel veriler yurt dışına aktarılıyorsa Kanun’un 9. maddesindeki güncel aktarım mekanizmaları ayrı değerlendirilir. Yeterlilik kararı, uygulanabilir uygun güvenceler veya sınırlı arızi istisnalar birbirinden farklıdır. KVKK standart sözleşmesi seçilmişse imza sonrası beş iş günü içinde Kuruma bildirim yükümlülüğü vardır. AB standart sözleşmesi veya çerez onayı tek başına Türkiye için yeterli güvence sayılmaz."
        ]
      },
      {
        "heading": "6. Yayına geçmeden önce teknik kontrol listesi",
        "paragraphs": [
          "Form alanlarını ve her veri akışını envantere alın; amaç, hukuki sebep, alıcı, saklama ve silme planını yazın. İzin gerektiren çerez ve SDK’ları varsayılan olarak kapalı tutun. Erişim yetkilerini daraltın, güvenli bağlantıyı ve hata durumlarında kişisel veri sızıntısı olmamasını test edin. İzin değişikliklerini ve silme işlemlerini kanıtlanabilir biçimde kaydedin.",
          "Bir ihlalin cezası türüne ve somut koşullara göre değişir; sosyal medyada paylaşılan üst sınırlar tüm işletmelere otomatik uygulanmaz. Bu yazı teknik planlama için genel bilgilendirmedir, hukuki uygunluk garantisi veya hukuk danışmanlığı değildir. İşletmeye özgü hukuki metinler, aktarım kararları ve kayıt yükümlülüğü uzmanla değerlendirilmelidir."
        ]
      }
    ],
    "sources": [
      {
        "label": "KVKK — 18 Şubat 2026 tarihli 2026/347 ilke kararı",
        "href": "https://www.kvkk.gov.tr/Icerik/8710/veri-sorumlulari-tarafindan-acik-riza-ve-aydinlatma-metinlerinin-ayri-ayri-duzenlenmesi-gerektigi-hakkinda-kisisel-verileri-koruma-kurulunun-18-02-2026-tarihli-ve-2026-347-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — Aydınlatma yükümlülüğü tebliği",
        "href": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig"
      },
      {
        "label": "KVKK — Çerezler hakkında 2022/1358 karar özeti",
        "href": "https://www.kvkk.gov.tr/Icerik/7595/2022-1358"
      },
      {
        "label": "KVKK — VERBİS istisnası uygulama esasları",
        "href": "https://www.kvkk.gov.tr/Icerik/8577/kisisel-verileri-koruma-kurulunun-04-09-2025-tarihli-ve-2025-1572-sayili-kararinin-uygulama-esaslarina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — Yurt dışına kişisel veri aktarımı",
        "href": "https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim"
      },
      {
        "label": "KVKK — Üretken yapay zekâ ve kişisel verilerin korunması rehberi",
        "href": "https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda"
      },
      {
        "label": "KVKK — Standart sözleşme bildirimine ilişkin duyuru",
        "href": "https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu"
      }
    ],
    "relatedService": {
      "label": "Yapay zekâ otomasyonları ve kontrollü dijital iş akışlarını inceleyin",
      "href": "/yapay-zeka-otomasyonlari/"
    },
    "published": "2027-01-02",
    "modified": "2027-01-02"
  },
  {
    "slug": "search-console-ai-gorunurluk-olcumu-2027",
    "title": "Search Console’da AI Görünürlüğü: 2027 Rehberi",
    "intro": "Yapay zekâ destekli arama, SEO raporlarının kapsamını değiştiriyor. Google, 1 Aralık 2026 duyurusunda Search Console’un üretken AI raporlarını yeni ölçümlerle genişletti. İşletmeler için önemli olan yalnızca görünmek değil, doğru müşteriye ulaşmak ve ziyaretleri satışa dönüştürmektir.",
    "summary": [
      "AI arama görünürlüğünü yeni raporlar üzerinden ölçün.",
      "28 günlük dönemleri geçmiş dönemle karşılaştırın.",
      "Sayfa türü, sorgu grubu ve gösterim payını birlikte değerlendirin.",
      "Tıklama, ziyaret ve satış verilerini ayrı ayrı takip edin."
    ],
    "sections": [
      {
        "heading": "Yeni veriler ne söylüyor?",
        "paragraphs": [
          "Google daha önce gösterim odaklı olarak sunduğu AI raporlarına tıklama ve ortalama tıklama oranını ekledi. AI sorgu grupları ve gösterim payı ise kademeli biçimde sunulan diğer yeniliklerdir. Bu gruplar benzer niyetleri toplu gösterir; tek tek özel sorguları göstermez.",
          "Gösterim payı, ilgili sorgu grubundaki AI yanıtlarından sitenize bağlantı içerenlerin payını ifade eder. Bu metrik erişiminiz varsa konu bazlı karşılaştırma için değerlidir; genel pazar payı veya web sitesinin kesin arama sırası değildir."
        ]
      },
      {
        "heading": "28 günlük bir başlangıç ölçümü oluşturun",
        "paragraphs": [
          "Son 28 günün gösterim, tıklama ve tıklama oranı verilerini kaydedin. Önceki eşit uzunluktaki dönemle karşılaştırın; kampanya, mevsimsellik ve site değişikliklerini not edin. Yeni AI alanları hesabınızda görünmüyorsa mevcut raporları kullanmaya devam edin.",
          "Markalı ve markasız ürün sorgularını ayrı izleyin. Ölçüm kapsamları farklı raporlardaki sayıları doğrudan birbirinden çıkarmayın. Doğrulanmış sosyal ya da video mülkleri için sunulan yeni raporları da erişiminiz varsa ayrı değerlendirin."
        ]
      },
      {
        "heading": "Ürün ve kategori sayfalarını ayırın",
        "paragraphs": [
          "Ürün sayfası satın alma niyetine, kategori ve rehberler ise araştırma ve karşılaştırma niyetine hizmet eder. Verileri sayfa türüne ayırmanız, hangi aşamada görünürlük kazandığınızı anlamaya yardım eder.",
          "Stok, fiyat, ürün özellikleri ve teslimat bilgilerini güncel tutun. Yalnızca arama motoru için metin değil, müşterinin gerçek sorularına cevap veren anlaşılır içerik hazırlayın."
        ]
      },
      {
        "heading": "Tıklama ile satış birbirinden farklıdır",
        "paragraphs": [
          "Yükselen gösterim sayısı otomatik olarak daha fazla ziyaret ve sipariş anlamına gelmez. Tıklamalar, oturumlar, sepete eklemeler ve satın alma oranını birlikte okuyun.",
          "Analytics ve Search Console farklı veri kapsamlarına sahip olabilir. Sonuçları kanal, cihaz ve sayfa bazında değerlendirin. AI etkisini kesin olarak ilişkilendiremiyorsanız bunu raporunuzda açıkça belirtin."
        ]
      },
      {
        "heading": "Uygulanabilir iyileştirme döngüsü",
        "paragraphs": [
          "Sitenin taranabilirliğini, mobil hızını, özgün ürün bilgisini ve açıklamaların kalitesini kontrol edin. Önce görünürlük kazanmış ancak tıklaması düşük sayfalara odaklanın.",
          "Değişiklikleri not alın ve bir sonraki 28 günlük dönemde yeniden değerlendirin. Görünürlük ya da satış artışı garantisi yoktur; düzenli ölçüm yatırım önceliğini daha isabetli belirlemeye yardımcı olur."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Search Central — 1 Aralık 2026 Search Console yenilikleri",
        "href": "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
      },
      {
        "label": "Google Search Central — AI optimizasyon kılavuzu",
        "href": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "seoKey": "blog-search-console-ai-2027",
    "excerpt": "AI Overviews ve AI Mode görünürlüğünü Search Console verileriyle ölçün; gösterim, tıklama, sorgu grupları ve dönüşüm odaklı analiz planı oluşturun.",
    "relatedService": {
      "label": "SEO, GEO, AEO ve AIO görünürlük hizmetlerini inceleyin",
      "href": "/seo-geo/"
    },
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "ai-alisveris-ajanlarina-hazir-magaza-2027",
    "title": "2027’de AI Alışveriş Ajanlarına Hazır Mağaza",
    "intro": "Yapay zekâ ile ürün araştırması, klasik arama ve kategori gezintisine yeni bir alternatif sunuyor. Shopify’ın 2026 sonbahar duyuruları, ürün keşfinden doğrudan alışveriş deneyimine doğru gelişimi gösteriyor. Başlangıç noktası, müşteriler ve platformlar için güvenilir ürün bilgisi oluşturmaktır.",
    "summary": [
      "Ürün keşfi ile ödeme işlemini birbirinden ayırın.",
      "Ürün kataloğunu standartlaştırın ve tutarlı tutun.",
      "Her ülke ve kanalın uygunluğunu doğrulayın.",
      "Stok, sipariş ve iadeleri düzenli ölçün."
    ],
    "sections": [
      {
        "heading": "Ürün keşfi ve ödeme aynı şey değildir",
        "paragraphs": [
          "Bir yapay zekâ aracı ürün önerebilir, müşteriyi mağazanıza yönlendirebilir veya desteklenen kanallarda alışverişi tamamlamasına yardım edebilir. Her platform aynı işlevleri sunmaz.",
          "Bir katalogda yer almak, her AI yanıtında görüneceğiniz anlamına gelmez. Önce ürünlerin hangi pazarlarda keşfedilebilir ve satın alınabilir olduğunu belirleyin."
        ]
      },
      {
        "heading": "Katalog alışverişin temelidir",
        "paragraphs": [
          "Açık ürün adları, doğru kategori, varyant özellikleri, kaliteli görseller, fiyat, stok ve teslimat bilgilerini güncelleyin. Farklı renk ve bedenleri doğru tanımlayın.",
          "Marka, SKU ve varsa gerçek GTIN gibi tanımlayıcıları tutarlı kullanın. Ürün açıklamalarında gerçek özellikleri ve kullanım koşullarını belirtin; doğrulanmamış vaatleri kaldırın."
        ]
      },
      {
        "heading": "Kanal uygunluğunu kontrol edin",
        "paragraphs": [
          "Shopify Agentic Storefronts kanallarının koşulları farklıdır. 27 Aralık 2026 itibarıyla Google AI Mode ve Gemini’de Shopify destekli ödeme, ABD, Kanada veya Avustralya’ya satış yapan uygun mağazalar için kademeli açılıyor. Şirketinizin başka bir ülkede bulunması tek başına engel değil; hedef pazar ve diğer koşullar önemlidir.",
          "Merchant Center bağlantısını ve ürün uygunluğunu kontrol edin. Türkiye veya Azerbaycan’daki müşteriler için aynı ödeme deneyimini varsaymayın. Yalnızca B2B veya abonelikle satılan ürünler gibi bazı ürün türleri desteklenmeyebilir."
        ]
      },
      {
        "heading": "Teslimat ve satış sonrası süreçler",
        "paragraphs": [
          "Güncel kargo, iade ve iletişim politikaları müşterinin karar vermesini kolaylaştırır. Her hedef pazarın para birimi ve teslimat koşulu net olsun.",
          "Toptan fiyatları gizli B2B mağazalarda katalog yayımlama ayarlarını dikkatle kontrol edin. Perakende ve ticari müşteri fiyatları ile erişim kurallarının yanlışlıkla karışmasını önleyin."
        ]
      },
      {
        "heading": "Küçük bir katalogla başlayın ve ölçün",
        "paragraphs": [
          "İlk olarak stok durumu güvenilir, özellikleri belirgin bir ürün grubu seçin. Ürün sayfası, katalog ve satış kanalında fiyatın ve bulunabilirliğin aynı olduğunu doğrulayın.",
          "Görünürlük, ziyaret, sipariş ve iade verilerini düzenli inceleyin. Kanalın ölçüm sınırlarına dikkat edin. AI satış kanalına katılım, satış veya öneri garantisi değildir."
        ]
      }
    ],
    "sources": [
      {
        "label": "Shopify — Fall ’26 Editions",
        "href": "https://www.shopify.com/editions/fall2026"
      },
      {
        "label": "Shopify — Agentic Storefronts",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts"
      },
      {
        "label": "Shopify — Google AI Mode ve Gemini satış koşulları",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google"
      }
    ],
    "seoKey": "blog-ai-shopping-agents-2027",
    "excerpt": "Ürün verisi, katalog, stok, teslimat, iade ve kanal uygunluğu kontrolleriyle e-ticaret mağazanızı yapay zekâ destekli alışverişe hazırlayın.",
    "relatedService": {
      "label": "Shopify mağaza kurulumu ve e-ticaret entegrasyonlarını inceleyin",
      "href": "/shopify-magaza-kurulumu/"
    },
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "merchant-center-fiyat-stok-uyumsuzlugu-2027",
    "title": "Google Merchant Center Fiyat ve Stok Rehberi 2027",
    "intro": "E-ticaret sitenizde ürün satışa hazır görünürken Google ürününüzü reddedebilir. 2027’ye girerken ürün verisinin güvenilirliği, yalnızca reklamlar değil organik ürün keşfi ve yeni alışveriş deneyimleri için de temel bir avantajdır. Sorunu doğru kaynağında çözmek, tekrar eden manuel düzeltmelerden daha sürdürülebilirdir.",
    "summary": [
      "Mağaza, ürün veri kaynağı ve yapılandırılmış veri aynı fiyatı ve stok durumunu göstermeli.",
      "Beden, renk ve kapasite seçeneklerini ayrı ürün kimlikleriyle doğru eşleştirin.",
      "Kampanya ve para birimi güncellemelerini eşzamanlı planlayın.",
      "Onaylı ürün oranı, uyumsuzluk sayısı ve düzeltme süresi düzenli ölçülmeli."
    ],
    "sections": [
      {
        "heading": "Fiyat uyuşmazlığı neden oluşur?",
        "paragraphs": [
          "Google Merchant Center ürün verisindeki fiyatı açılış sayfasındaki fiyatla karşılaştırır. Ürün sayfasının ilk açılışında görülen değer, yapılandırılmış veri ve gönderdiğiniz fiyat farklıysa ürün reddedilebilir. İndirim tarihinin yanlış olması veya para biriminin sayfa ve veride farklı kalması da sık karşılaşılan nedenlerdir.",
          "Sorunlu bir ürünün kimliğini, Merchant Center bildirim zamanını ve görüntülenen varyantı not edin. Aynı ürünü gizli pencerede açıp fiyatı, para birimini, indirim koşulunu ve gönderilen veriyi tek satırda karşılaştırın. Önce sorun kaynağını belirleyin."
        ]
      },
      {
        "heading": "Stok ve varyant verisini tek kaynaktan yönetin",
        "paragraphs": [
          "Ürünün stokta olup olmadığı hem satın alınabilen seçenekle hem gönderilen availability değerleriyle uyumlu olmalıdır. Bir beden tükenip başka bedeni mevcut olan ürünü tek bir genel stok değeriyle temsil etmek hatalı sonuçlar doğurabilir.",
          "Her varyant için kararlı SKU, doğru ürün bağlantısı, geçerli fiyat ve stok kaydı oluşturun. Ürün ailesini ProductGroup yapısıyla ilişkilendirmek arama sistemlerinin seçenekleri anlamasına yardımcı olur. Gerçek GTIN mevcutsa kullanın, yoksa üretmeyin."
        ]
      },
      {
        "heading": "Kampanya ve çoklu para birimi kontrolü",
        "paragraphs": [
          "Kampanya fiyatının başlayacağı ve biteceği tarihi, saat dilimini ve para birimini mağaza ile veri gönderiminde eşzamanlı planlayın. Ürün sayfası EUR gösterirken JSON-LD TRY bırakılması gibi tutarsızlıkları özellikle çok ülkeli mağazalarda kontrol edin.",
          "Kargo ve iade bilgisini de hedef ülkeye göre açık sunun. Müşteri sayfayı açtığında reklamda gördüğü teklifin aynı koşullarla geçerli olup olmadığını anlayabilmeli. Fiyat değişimlerinin birden fazla dosya veya uygulamada bağımsız yönetilmesini engelleyin."
        ]
      },
      {
        "heading": "Düzenli ürün verisi güncellemeleri",
        "paragraphs": [
          "Ürün fiyatı ve stok değişimlerini kullandığınız entegrasyon, dosya yükleme zamanlaması veya uygun olduğunda Merchant API ile düzenli iletin. Otomatik ürün güncellemeleri geçici farkları azaltmaya yardımcı olabilir; ancak asıl veri kaynağındaki sorunu gizlemek için kullanılmamalıdır.",
          "Önce beş sorunlu SKU seçin, mağaza ve Merchant Center kayıtlarını düzeltin, ardından aynı ürünlerin yeniden taranmasını ve güncel ürün durumunu kontrol edin. Sorun çözülünce gerekirse inceleme isteyin; onayın anında geleceğini varsaymayın."
        ]
      },
      {
        "heading": "2027 için haftalık izleme planı",
        "paragraphs": [
          "Haftalık tabloda toplam ürün, onaylı ürün oranı, fiyat-stok uyuşmazlığı sayısı ve ortalama düzeltme süresini tutun. Reddedilen ürünleri stok ya da kampanya hatası gibi kök nedenine göre sınıflandırın.",
          "QCT Commerce yaklaşımında bu kontrol, ürün sayfası tasarımıyla satış operasyonunu aynı sistemde ele alır. Temiz veri görünürlük için temel oluşturur; ürünün reklam, organik arama veya yapay zekâ sonuçlarında mutlaka gösterileceği anlamına gelmez."
        ]
      }
    ],
    "sources": [
      {
        "label": "Google Merchant Center — Fiyat uyuşmazlığını düzeltme",
        "href": "https://support.google.com/merchants/answer/12159029?hl=en"
      },
      {
        "label": "Google Merchant Center — Stok uyuşmazlığını düzeltme",
        "href": "https://support.google.com/merchants/answer/12470049"
      },
      {
        "label": "Google Search Central — Ürün varyantlarının yapılandırılmış verisi",
        "href": "https://developers.google.com/search/docs/appearance/structured-data/product-variants"
      }
    ],
    "seoKey": "blog-merchant-center-data-2027",
    "excerpt": "Ürün sayfası, Merchant Center ve yapılandırılmış veri arasındaki fiyat, stok ve varyant uyumsuzluklarını tespit edip düzeltmek için pratik rehber.",
    "relatedService": {
      "label": "E-ticaret altyapısı ve ürün veri entegrasyonlarını inceleyin",
      "href": "/e-ticaret/"
    },
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "turkiye-e-ticaret-2027-pazar-ve-kanal-stratejisi",
    "title": "Türkiye E-Ticaret 2027: Verilerle Satış Stratejisi",
    "intro": "2027 e-ticaret planı bir büyüme sloganından çok ölçülebilir bir bütçe ve operasyon kararı olmalı. Ticaret Bakanlığı’nın 12 Mayıs 2026’da yayımladığı 2025 raporu, Türkiye’deki dijital satış pazarının büyüklüğünü ve kanal davranışlarını anlamak için güçlü bir başlangıç noktasıdır. Bu veriler 2026 yılı gerçekleşmesi veya 2027 tahmini değildir.",
    "summary": [
      "2025 e-ticaret hacmi 4,57 trilyon TL’yi aştı, perakende hacim 2,46 trilyon TL’ye ulaştı.",
      "Genel ticaret içindeki pay %19,3; e-ticaret yapan işletme sayısı 634.611 oldu.",
      "Nominal pazar artışı tek başına işletmeniz için gerçek kâr artışı anlamına gelmez.",
      "2027 bütçesini kanal katkı marjı, dönüşüm, iade ve tekrar satış göstergeleriyle kurun."
    ],
    "sections": [
      {
        "heading": "Pazar verileri bize ne söylüyor?",
        "paragraphs": [
          "Bakanlığın 2025 sonuçlarına göre toplam e-ticaret hacmi TL bazında yıllık %52,2, dolar bazında %28,9 artarak 115,43 milyar dolara ulaştı. Perakende satış toplamı 2,46 trilyon TL; e-ticaretin genel ticaretteki payı ise %19,3 olarak açıklandı.",
          "Bu göstergelerin nominal tutarlar ve toplam pazar verileri olduğunu unutmayın. Kendi şirketiniz için büyümeyi adet, birim katkı payı, tekrar alışveriş ve müşteri edinme maliyeti ile ayrı ayrı değerlendirin. Pazarın büyümesi her ürün kategorisindeki talebin aynı hızda arttığını göstermez."
        ]
      },
      {
        "heading": "Pazaryeri ve kendi mağazanız için ayrı bütçe",
        "paragraphs": [
          "Pazaryerinde müşteriye erişim ve operasyon kolaylığı sağlanabilir; buna karşılık komisyon, kampanya katılımı, lojistik ve iade maliyetlerini ayrı hesaplamalısınız. Kendi mağazanızda fiyatlandırmayı ve müşteri deneyimini daha doğrudan kontrol edebilirsiniz, ancak trafik ve altyapı maliyetleri de vardır.",
          "Her ürün için satış fiyatından ürün maliyeti, komisyon, ödeme, kargo, iade ve reklam payını çıkarıp kanal katkı marjını karşılaştırın. En yüksek cirolu kanalı değil, sürdürülmesi en ekonomik ve verimli kanalı büyütmek daha doğru bir başlangıç olabilir."
        ]
      },
      {
        "heading": "Mobil alışveriş ve ödeme ölçümü",
        "paragraphs": [
          "2025 raporunda kartlı ödemelerin payı %62,5 olarak açıklandı. Bu durum, mobil ürün sayfası, sepet ve ödeme sürecini test etmenin önemini destekler; belirli bir işletmenin sonuçlarını tek başına öngörmez.",
          "Sepete ekleme, ödemeye geçiş, başarılı sipariş ve iade oranını ayrı izleyin. Hata mesajları, kargo belirsizliği, gereksiz form alanları ve yavaş sayfaların sorunu nerede yarattığını gerçek kullanıcı akışıyla belirleyin."
        ]
      },
      {
        "heading": "Kampanya planını stok ve kârla birlikte kurun",
        "paragraphs": [
          "Bakanlığın verilerine göre Kasım 2025 işlem hacmi yıllık %41,5 artarken satılan ürün ve hizmet adedi %11,6 büyüdü. Bu fark, yalnızca hacim artışına bakarak kampanyanın başarısını ölçmenin yetersiz olabileceğini gösterir.",
          "Kampanya öncesi minimum katkı marjı, mevcut stok, iade kapasitesi ve teslimat takvimini belirleyin. Hedefi gün bazlı gelir yerine sipariş başına kalan tutar, yeni müşteri kazanımı ve sonraki satışların kârlılığıyla takip edin."
        ]
      },
      {
        "heading": "2027 için ilk 90 gün",
        "paragraphs": [
          "İlk ay mevcut kanalların maliyet ve dönüşüm tablosunu çıkarın. İkinci ay ürün verisi, mobil ödeme ve SEO görünürlüğündeki en büyük üç engeli giderin. Üçüncü ay iyi çalışan ürün ve kategorilere kontrollü bütçe aktarın.",
          "QCT Commerce, e-ticaret altyapısı, ölçüm ve görünürlük çalışmalarını bu öncelik sırasına göre planlar. Hedef pazar, ürün ve mevcut veri durumuna göre kapsam değişir. 2027 için satış garantisi veya pazar büyümesi tahmini değil, ölçülebilir bir çalışma planı oluşturulmalıdır."
        ]
      }
    ],
    "sources": [
      {
        "label": "T.C. Ticaret Bakanlığı — Türkiye’de E-Ticaretin Görünümü 2025, 12 Mayıs 2026",
        "href": "https://ticaret.gov.tr/duyurular/turkiyede-e-ticaretin-gorunumu-raporu-yayinlandi-12-05-2026"
      }
    ],
    "seoKey": "blog-turkiye-ecommerce-outlook-2027",
    "excerpt": "Ticaret Bakanlığı’nın 2025 resmi e-ticaret verilerinden hareketle 2027 için satış kanalı, bütçe, kârlılık, mobil ödeme ve kampanya planınızı oluşturun.",
    "relatedService": {
      "label": "E-ticaret ve kanal stratejinizi planlayın",
      "href": "/e-ticaret/"
    },
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },

  {
    slug: 'shopify-turkiye-sanal-pos-komisyonlari-2026', seoKey: 'blog-shopify-pos-tr-2026',
    title: 'Shopify Türkiye Sanal POS ve Komisyonlar 2026: iyzico, PayTR, Stripe Karşılaştırması',
    excerpt: 'Türkiye’de Shopify mağazası açarken sanal POS seçimi, üçüncü taraf işlem ücretleri, taksit entegrasyonu ve döviz tahsilatı için net maliyet tablosu.',
    published: '2026-11-15', modified: '2026-11-15',
    intro: 'Türkiye’de Shopify kurmak isteyen markaların en sık takıldığı nokta aylık paket ücreti değil, sanal POS ve üçüncü taraf ödeme komisyonlarının toplam birim kâra etkisidir. Çünkü Shopify Payments henüz Türkiye’de yerel olarak aktif olmadığı için hem ödeme sağlayıcı komisyonu hem de Shopify’ın harici geçit (third-party transaction fee) kesintisi birlikte hesaplanmalıdır.',
    summary: [
      'Shopify Payments Türkiye’de yerel olarak desteklenmediğinden üçüncü taraf ödeme geçidi (iyzico, PayTR, GarantiPay vb.) kullanılır.',
      'Plana göre değişen %0,6 ile %2 arası Shopify harici işlem komisyonu, sanal POS oranının üzerine eklenir.',
      'Yurt içi TL satışlarda vade ve taksit seçenekleri iyzico veya PayTR ile çözülebilir; yurt dışı şirket üzerinden Stripe açıldığında çoklu para birimi akışı sadeleşir.',
      'Ortalama sepet tutarı ve aylık ciro yükseldikçe Basic yerine Grow/Advanced planına geçmek toplam komisyon maliyetini düşürebilir.',
    ],
    sections: [
      {
        heading: 'Shopify Türkiye ödeme mimarisi nasıl çalışır?',
        paragraphs: [
          'Türkiye vergi levhasıyla açılan bir Shopify mağazasında kart tahsilatı için BDDK lisanslı bir ödeme kuruluşu (iyzico veya PayTR) entegre edilir. Müşteri ödeme adımında harici güvenli ödeme ekranına veya desteklenen gömülü akışa yönlendirilir.',
          'Toplam kesinti iki kalemden oluşur: ödeme kuruluşunun tek çekim/taksit komisyonu ve Shopify’ın seçilen abonelik paketine göre uyguladığı harici geçit işlem ücreti.',
        ],
      },
      {
        heading: 'iyzico, PayTR ve Stripe ne zaman tercih edilmeli?',
        paragraphs: ['Hedef pazar ve şirket yapısına göre doğru kombinasyon değişir:'],
        items: [
          'iyzico: Hızlı kurulum, geniş taksit ve alternatif ödeme ağı, güçlü Shopify Türkiye uyumluluğu.',
          'PayTR: Yüksek hacimli TL satışlarda rekabetçi komisyon oranları ve ertesi gün/haftalık valör seçenekleri.',
          'Stripe (yurt dışı şirket ile): ABD veya İngiltere/AB şirketi üzerinden Shopify Payments veya Stripe kullanıldığında harici işlem ücreti baskısı azalır, Apple Pay ve yerel Avrupa yöntemleri açılır.',
        ],
      },
      {
        heading: 'Ciroya göre paket seçimi: Basic mi Grow mu?',
        paragraphs: [
          'Aylık ciro belirli bir eşiği geçtiğinde bir üst Shopify paketine geçmek, yalnızca harici işlem komisyonundaki %1’lik düşüş sayesinde paket farkını kendi kendine amorti edebilir. Kurulum öncesinde ortalama sepet tutarı, taksit oranı ve iade yüzdesi birlikte modellenmelidir.',
        ],
      },
    ],
    relatedService: { label: 'Shopify mağaza kurulumu ve ödeme mimarisini inceleyin', href: '/shopify-magaza-kurulumu/' },
  },
  {
    slug: 'mikro-ihracat-etgb-e-ihracat-rehberi-2026', seoKey: 'blog-micro-export-etgb-2026',
    title: 'Mikro İhracat (ETGB) E-İhracat Rehberi 2026: KDV İadesi, Kargo ve Tahsilat',
    excerpt: 'Türkiye’den yurt dışına ETGB kapsamında e-ihracat yaparken gümrük sınırları, KDV’siz fatura, entegre kargo ve çok dilli mağaza kurulum adımları.',
    published: '2026-11-15', modified: '2026-11-15',
    intro: 'Üretici ve marka sahipleri için yurt dışına dövizle satış yapmanın en hızlı yolu Elektronik Ticaret Gümrük Beyannamesi (ETGB) yani mikro ihracattır. Gümrük müşaviri masrafı olmadan, yetkili hızlı kargo operatörleri üzerinden çıkış yapılarak KDV iadesi ve kurumlar vergisi istisnasından yararlanılabilir.',
    summary: [
      'ETGB ile 300 kg ağırlık ve 15.000 Euro fatura tutarı sınırına kadar olan gönderiler hızlı kargo operatörü beyanıyla ihraç edilebilir.',
      'E-ihracat faturası KDV’siz (%0) kesilir; ürünün üretim/alışında ödenen KDV için iade süreci işletilebilir.',
      'Çok dilli ürün sayfaları, yerel para birimi gösterimi ve gümrük vergisi (DDP/DAP) şeffaflığı sepette terk oranını ciddi biçimde düşürür.',
      'Mikro ihracatta kargo ve iade lojistiği baştan fiyatlanmadığında döviz geliri brüt görünse de net kâr eriyebilir.',
    ],
    sections: [
      {
        heading: 'ETGB mikro ihracat sınırları ve fatura süreci',
        paragraphs: [
          'Mikro ihracat kapsamında gönderilen ürünlerin 300 kg ve 15.000 Euro üst sınırlarını aşmaması, ayrıca kat’i satış niteliğinde olması gerekir. E-fatura mükellefleri mikro ihracat çıkışlarında e-arşiv/ihracat faturası düzenleyerek DHL, FedEx, UPS veya PTS gibi yetkili operatörlere iletir.',
        ],
      },
      {
        heading: 'E-ihracat sitesinde dönüşümü belirleyen 4 teknik detay',
        paragraphs: ['Sadece siteyi İngilizceye çevirmek yurt dışı satışı getirmez; alıcı güveni şu detaylarda kurulur:'],
        items: [
          'Hedef ülke para birimi ve yerel kargo teslim süresi bilgisi (ör. Almanya 3-5 iş günü).',
          'Gümrük vergisinin (Duty/Tax) kapıda sürpriz çıkmaması için DDP veya net bilgilendirme.',
          'Uluslararası kart, Apple Pay, PayPal/alternatif yöntemlere uyumlu ödeme altyapısı.',
          'Hedef dilde doğru hreflang, yerel anahtar kelime ve yapılandırılmış ürün verisi (Schema).',
        ],
      },
      {
        heading: 'Pazaryeri mi kendi e-ihracat mağazanız mı?',
        paragraphs: [
          'Amazon veya Etsy üzerinden başlangıç talebi doğrulansa bile uzun vadede müşteri verisine sahip olmak, tekrar satış yapmak ve komisyon bağımlılığını azaltmak için kendi çok dilli e-ticaret altyapınızı paralel kurmanız gerekir.',
        ],
      },
    ],
    relatedService: { label: 'İhracatçılar için çok dilli e-ticaret çözümlerini inceleyin', href: '/ihracatcilar/' },
  },
  {
    slug: 'b2b-toptan-satis-e-ticaret-sitesi-nasil-kurulur', seoKey: 'blog-b2b-wholesale-portal-2026',
    title: 'B2B Bayilik ve Toptan Satış E-Ticaret Sitesi Nasıl Kurulur? (2026 Rehberi)',
    excerpt: 'WhatsApp ve Excel üzerinden toptan sipariş alan üretici ve distribütörler için bayi özel fiyat listesi, MOQ, cari hesap ve ERP entegrasyon mimarisi.',
    published: '2026-11-15', modified: '2026-11-15',
    intro: 'Birçok üretici ve toptancı hâlâ siparişleri WhatsApp mesajları, PDF kataloglar ve Excel tabloları üzerinden topluyor. Bu model ölçek büyüdükçe fiyat hatasına, stok uyumsuzluğuna ve satış ekibinin tekrarlayan operasyonlara gömülmesine yol açar. Doğru kurgulanmış bir B2B bayi portalı satış ekibini sipariş memuru olmaktan çıkarır.',
    summary: [
      'B2B e-ticaret sitesi herkese açık fiyat göstermek zorunda değildir; onaylı bayi girişi ile özel fiyat listeleri tanımlanabilir.',
      'Minimum sipariş adedi (MOQ), koli içi adet ve kademeli iskonto kuralları sistem tarafından otomatik uygulanmalıdır.',
      'Cari hesap limiti, açık hesap/vadeli ödeme ve teklif (RFQ) akışı perakende e-ticaretten farklıdır.',
      'ERP/muhasebe stok ve fiyat senkronizasyonu sağlıklı kurulmadığında bayiler portala güvenmez ve tekrar telefona döner.',
    ],
    sections: [
      {
        heading: 'Perakende (B2C) ile Toptan (B2B) altyapı farkları',
        paragraphs: [
          'B2C mağazada amaç tekil kullanıcıya hızlı sepet tamamlattırmaktır. B2B tarafta ise aynı alıcı her hafta 20–50 kalem ürünü SKU koduyla veya hızlı sipariş tablosuyla sepete ekler; bu yüzden arama, toplu adet girişi ve geçmiş siparişi tek tıkla tekrarlama özellikleri kritik önem taşır.',
        ],
      },
      {
        heading: 'Kurumsal B2B bayi portalında bulunması gereken temel modüller',
        paragraphs: ['Sahada gerçekten kullanılan bir B2B portalı şu 5 katmanı içermelidir:'],
        items: [
          'Bayi başvurusu ve yönetici onayı sonrası aktifleşen kapalı fiyat görünürlüğü.',
          'Müşteri grubuna özel iskonto matrisi ve koli/palet bazlı minimum sipariş (MOQ) kuralları.',
          'Hızlı sipariş formu (SKU + adet tablosu) ve geçmiş siparişten tek tıkla yeniden sipariş.',
          'Kredi kartı, havale/EFT bildirimi, cari limit ve proforma/teklif isteme (RFQ) seçeneği.',
          'Logo, Mikro, Netsis veya mevcut ERP ile stok ve cari mutabakat entegrasyonu.',
        ],
      },
      {
        heading: 'Hem Google’dan yeni bayi bulma hem mevcut bayilere hizmet verme',
        paragraphs: [
          'Fiyatlar giriş arkasına gizlense bile kategori, teknik şartname, ürün spesifikasyonları ve bayilik şartları sayfaları Google’da indekslenebilir olmalıdır. Böylece portal yalnızca mevcut bayilerin sipariş ekranı değil, aynı zamanda yeni distribütör ve toptan alıcı kazandıran bir B2B kanalı olur.',
        ],
      },
    ],
    relatedService: { label: 'Distribütör ve B2B web çözümlerimizi inceleyin', href: '/distributor-b2b/' },
  },

  {
    slug: 'dinamik-seo-2026-seo-geo-aeo-aio', seoKey: 'blog-dynamic-seo-2026',
    title: 'Dinamik SEO 2026: SEO, GEO, AEO ve AIO neden artık birlikte çalışmalı?',
    excerpt: 'Tek seferlik SEO yerine Search Console sorguları, teknik sağlık, içerik boşlukları ve AI görünürlüğüyle her ay gelişen dinamik SEO modelini inceleyin.',
    published: '2026-09-28', modified: '2026-09-28',
    intro: 'Arama görünürlüğü artık yalnızca birkaç anahtar kelimeyi optimize etmekten ibaret değil. Teknik SEO, gerçek kullanıcı sorguları, içerik mimarisi, yapılandırılmış veri, GEO, AEO ve AIO birlikte yönetildiğinde site değişen arama davranışına daha hızlı uyum sağlar.',
    summary: ['Dinamik SEO tek seferlik kurulum değil, aylık iyileştirme döngüsüdür.','SEO teknik erişilebilirliği ve arama niyetini; GEO üretken aramayı; AEO doğrudan cevapları; AIO ise marka ve içerik bağlamını güçlendirir.','Search Console verisi hangi sayfanın ve sorgunun geliştirilmesi gerektiğini belirlemede temel kaynaktır.','Aylık içerik üretimi tek başına yeterli değildir; mevcut sayfalar da sürekli geliştirilmelidir.'],
    sections: [
      { heading: 'Dinamik SEO nedir?', paragraphs: ['Dinamik SEO; teknik sağlık, indeksleme, sorgu verisi, içerik boşlukları, iç bağlantılar, schema ve dönüşüm verisinin düzenli olarak kontrol edilip siteye yeni iyileştirmeler uygulanmasıdır. Amaç bir defa “SEO yapmak” değil, değişen talebe göre siteyi sürekli geliştirmektir.'] },
      { heading: 'SEO, GEO, AEO ve AIO nasıl birlikte çalışır?', paragraphs: ['SEO sayfaların taranmasını ve ilgili aramalarda değerlendirilmesini destekler. GEO içeriğin üretken arama sistemleri tarafından anlaşılmasını, AEO önemli sorulara açık cevaplar verilmesini, AIO ise işletme, hizmet, uzmanlık ve içerik ilişkilerinin yapay zekâ sistemleri tarafından tutarlı biçimde yorumlanmasını hedefler.'] },
      { heading: 'Aylık çalışma döngüsü nasıl olmalı?', paragraphs: ['Sağlıklı bir aylık döngü teknik kontrol, Search Console sorgu analizi, öncelikli sayfa optimizasyonu, yeni içerik, iç link geliştirmesi ve dönüşüm ölçümünü birlikte ele alır. Sadece yeni blog eklemek, zayıf hizmet ve kategori sayfalarını kendi kendine güçlendirmez.'] },
      { heading: 'QCT Commerce dinamik SEO modeli', paragraphs: ['SEO Care teknik görünürlük bakımına, Dinamik SEO teknik + içerik büyümesine, SEO Growth ise daha yoğun içerik ve landing page geliştirmesine odaklanır. Her üç modelde de Google ve AI görünürlüğü aynı sistem içinde değerlendirilir.'] },
    ],
    relatedService: { label: 'Dinamik SEO, GEO, AEO ve AIO hizmetini inceleyin', href: '/seo-geo/' },
  },
  {
    slug: 'chatgpt-ads-2026-reklam-verme', seoKey: 'blog-chatgpt-ads-2026',
    title: 'ChatGPT Ads 2026: reklam verme, CPC, Ads Manager ve Sponsored Agents',
    excerpt: 'ChatGPT Ads’in klasik arama reklamlarından farkını, conversational intent yaklaşımını, CPC teklif modelini, Sponsored Agents yapısını ve landing page gereksinimlerini inceleyin.',
    published: '2026-09-28', modified: '2026-09-28',
    intro: 'ChatGPT Ads, kullanıcının yalnızca tek bir anahtar kelime yazdığı klasik arama reklamcılığından farklı bir bağlam sunuyor. Kullanıcı çoğu zaman bir ürünü karşılaştırırken, bir hizmet ararken veya karar verirken reklamla karşılaşıyor. Bu nedenle reklam metni, teklif ve landing page yapısı konuşma niyetine uyumlu olmalı.',
    summary: ['ChatGPT Ads 2026’da self-servis Ads Manager ile CPM, CPC ve uygun hesaplarda oCPC hedeflerini destekliyor.','Sponsored Agents, seçili reklamverenlerle sınırlı alpha aşamasında; reklama tıklayan kullanıcının işletme sponsorlu bir ajanla konuşmaya devam etmesini sağlayan yeni bir format.','Başarılı kreatifler slogan yerine kime, ne fayda sağladığını ve hangi durumda ilgili olduğunu açık anlatmalı.','Landing page, reklamın başladığı konuşmayı kanıt, kapsam, fiyat veya net sonraki adımla devam ettirmeli.'],
    sections: [
      { heading: 'ChatGPT Ads nasıl çalışıyor?', paragraphs: ['ChatGPT reklamları konuşma bağlamındaki niyet ve uygunluk sinyallerine göre gösterilebiliyor. Bu nedenle yalnız keyword listesi hazırlamak yerine teklif, kullanıcı problemi, ürün/hizmet faydası ve karar anı birlikte düşünülmeli.'] },
      { heading: 'Ads Manager ve CPC modeli ne değiştiriyor?', paragraphs: ['Self-servis Ads Manager; CPM, CPC ve uygun hesaplarda oCPC hedefleriyle kampanya yönetimini daha esnek hale getiriyor. Reklamveren açısından temel konu yalnız tıklama almak değil, hangi konuşma niyetinin nitelikli talebe dönüştüğünü anlamaktır.'] },
      { heading: 'Sponsored Agents neden önemli?', paragraphs: ['Sponsored Agents şu anda seçili reklamverenlerle sınırlı alpha testinde; erişim olduğunda reklam sonrası etkileşimi işletme sponsorlu konuşma deneyimine taşıyabilir. Bu yapı özellikle ürün danışmanlığı, yazılım, finansal olmayan profesyonel hizmetler ve karmaşık karşılaştırma gerektiren satın alma süreçlerinde yeni bir reklam katmanı oluşturabilir.'] },
      { heading: 'ChatGPT Ads için landing page nasıl hazırlanmalı?', paragraphs: ['Sayfa reklam metnini tekrar etmek yerine konuşmayı ilerletmeli: teklifin kime uygun olduğu, kapsam, kanıt, sık sorular, fiyat veya teklif mantığı, mobil hız ve net CTA aynı akışta görünmeli. SEO, GEO, AEO ve AIO yapısı burada paid kampanyayı da destekler; çünkü aynı açıklık hem organik hem ücretli keşfi güçlendirir.'] },
      { heading: 'Kaynak ve erişilebilirlik notu', paragraphs: ['ChatGPT Ads erişimi ve formatları ülkeye göre değişebilir. Kampanya planlamadan önce OpenAI Ads Manager üzerindeki güncel reklamveren erişimini ve politika koşullarını doğrulamak gerekir.'] },
    ],
    relatedService: { label: 'AI-native reklam ve landing page çalışmalarımızı konuşun', href: '/meta-reklamlari/' },
  },
  {
    slug: 'oai-searchbot-chatgpt-search-gorunurlugu-2026', seoKey: 'blog-chatgpt-searchbot-2026',
    title: 'OAI-SearchBot ve ChatGPT Search görünürlüğü 2026: teknik kontrol listesi',
    excerpt: 'robots.txt, OAI-SearchBot, canonical, CDN/firewall, indekslenebilirlik ve AI arama görünürlüğü için teknik kontrolleri öğrenin.',
    published: '2026-09-28', modified: '2026-09-28',
    intro: 'Bir sayfanın ChatGPT Search veya başka bir AI destekli arama deneyiminde kaynak olabilmesi için önce teknik olarak erişilebilir olması gerekir. robots.txt, CDN ve firewall kuralları, canonical yapısı ve gerçek sayfa erişimi bu nedenle temel kontroldür.',
    summary: ['Arama crawler erişimi ile model eğitimi tercihleri aynı şey değildir.','robots.txt, CDN/firewall ve durum kodları önemli sayfaların erişimini engellememeli.','Teknik erişim yalnızca uygunluk sağlar; görünürlük garantisi değildir.','Çok dilli sitelerde crawler erişimi, hreflang ve canonical yapısı birbiriyle tutarlı olmalı.'],
    sections: [
      { heading: 'İlk kontrol: crawler sayfaya ulaşabiliyor mu?', paragraphs: ['Önemli URL’lerin 200 durum koduyla açılması, robots.txt tarafından engellenmemesi, CDN veya güvenlik katmanının bot erişimini yanlışlıkla kesmemesi ve canonical URL’nin doğru sayfayı göstermesi gerekir.'] },
      { heading: 'Search erişimi ve eğitim tercihlerini ayırın', paragraphs: ['AI şirketleri arama erişimi ile model eğitimi izinlerini farklı mekanizmalarla yönetebilir. Bu nedenle tüm AI botlarını tek kural altında değerlendirmek yerine hangi botun hangi amaçla kullanıldığını kontrol etmek daha doğrudur.'] },
      { heading: 'Teknik erişim neden tek başına yeterli değil?', paragraphs: ['Arama sistemi sayfaya ulaşabilse bile içerik genel, kanıtsız veya bağlamsızsa kaynak olma ihtimali düşer. Açık hizmet tanımları, özgün içerik, entity tutarlılığı, sık sorular, iç linkler ve doğrulanabilir bilgiler birlikte çalışmalıdır.'] },
      { heading: 'Çok dilli sitelerde dikkat edilmesi gerekenler', paragraphs: ['Dil klasörleri, hreflang, canonical, sitemap ve yerel içerik aynı hedefi göstermelidir. Bir dil sayfası başka dil canonical’ına gidiyor veya içerik eşdeğerliği zayıfsa AI ve klasik arama sistemleri çelişkili sinyaller alabilir.'] },
    ],
    relatedService: { label: 'AI arama görünürlüğü teknik denetimini inceleyin', href: '/seo-geo/' },
  },
  {
    slug: 'multimodal-arama-seo-2026-gorsel-ai', seoKey: 'blog-multimodal-search-2026',
    title: 'Multimodal arama SEO 2026: görseller, ürün verisi ve AI arama',
    excerpt: 'Görsel ve multimodal aramada ürün fotoğrafları, alt metin, çevreleyen içerik, schema ve ürün verisinin nasıl birlikte çalıştığını öğrenin.',
    published: '2026-09-28', modified: '2026-09-28',
    intro: 'Arama giderek daha görsel hale geliyor. Kullanıcı bir ürün adını yazmak yerine fotoğraf, ekran görüntüsü veya sahne üzerinden aramaya başlayabiliyor. Bu değişim görsel optimizasyonunu yalnız alt metin yazma işi olmaktan çıkarıyor.',
    summary: ['Görsel arama için yalnız alt metin yeterli değildir.','Görselin bulunduğu sayfadaki ürün/hizmet bağlamı da açık olmalıdır.','E-ticarette özgün ürün görselleri ve doğru ürün attribute’ları daha önemli hale gelir.','SEO, GEO, AEO ve AIO görsel kanıt ve makine okunabilir veriyi aynı entity hikâyesinde birleştirmelidir.'],
    sections: [
      { heading: 'Multimodal arama neyi değiştiriyor?', paragraphs: ['Kullanıcılar artık metin, görsel ve bağlamı aynı arama akışında kullanabiliyor. Bu nedenle arama sistemlerinin hem görsel asset’i hem sayfadaki metinsel ve yapısal bağlamı birlikte anlaması gerekir.'] },
      { heading: 'E-ticaret siteleri ne yapmalı?', paragraphs: ['Özgün ürün fotoğrafları, tutarlı varyant görselleri, doğru ürün özellikleri, açıklayıcı kategori sayfaları, Product schema ve güçlü iç bağlantılar birlikte yönetilmeli. Görseller yalnız estetik öğe değil, ürün keşfinin bir parçası olarak düşünülmeli.'] },
      { heading: 'Hizmet şirketleri için görsel arama', paragraphs: ['Proje fotoğrafları, gerçek uygulama görüntüleri, lokasyon bağlamı ve vaka çalışmaları hizmet şirketleri için güçlü kanıt üretir. Stok görseller yerine gerçek iş çıktıları, işletmenin ne yaptığını arama sistemlerine ve kullanıcılara daha açık anlatır.'] },
      { heading: 'SEO + GEO + AEO + AIO bağlantısı', paragraphs: ['Teknik erişilebilirlik, schema, açık cevaplar ve güçlü görsel kanıt aynı marka ve hizmet bağlamını destekler. Bu nedenle multimodal görünürlük ayrı bir taktik değil, dinamik SEO sisteminin yeni bir bileşenidir.'] },
    ],
    relatedService: { label: 'Dinamik SEO ve AI görünürlük hizmetini inceleyin', href: '/seo-geo/' },
  },

  {
    slug: 'pazaryeri-komisyon-oranlari-2026', seoKey: 'blog-marketplace-commission-2026',
    title: 'Pazaryeri komisyon oranları 2026: Trendyol, Hepsiburada, Amazon, n11 ve Pazarama’da kâr marjı nasıl korunur?',
    excerpt: 'Trendyol, Hepsiburada, Amazon Türkiye, n11, Pazarama ve ÇiçekSepeti’nde satış yaparken komisyon, hizmet bedeli, reklam, kargo ve iade maliyetlerinin gerçek kâr marjına etkisini hesaplayın.',
    published: '2026-09-22', modified: '2026-09-22',
    intro: '“Pazaryerinde çok satıyorum ama para kalmıyor” şikâyeti çoğu zaman yalnız komisyon oranından kaynaklanmaz. Komisyon, ek hizmet bedelleri, kampanya indirimi, reklam harcaması, kargo veya fulfillment, iade payı ve ürün maliyeti aynı sipariş üzerinde birleştiğinde ciro büyürken sipariş başına kalan katkı hızla daralabilir. Bu rehber; Trendyol, Hepsiburada, Amazon Türkiye, n11, Pazarama ve ÇiçekSepeti gibi popüler kanalları değerlendirirken hangi rakamlara bakılması gerektiğini açıklar.',
    summary: [
      'Pazaryeri komisyonunu tek başına değil, tüm sipariş maliyetleriyle birlikte hesaplayın.',
      'Trendyol, Hepsiburada, Pazarama ve diğer platformlarda güncel oranı kategori ve satıcı koşullarına göre panelden doğrulayın.',
      'Amazon Türkiye’de resmi satış komisyonları kategoriye göre genel olarak %6 ile %20 arasında değişiyor.',
      'n11’de komisyona ek pazarlama ve pazaryeri hizmet bedelleri bulunabildiği için toplam kesinti komisyon oranından daha yüksek olabilir.',
      'Pazaryerlerini kapatmak yerine kendi e-ticaret sitenizi ikinci bir satış kanalı olarak kurmak, müşteri ilişkisi ve marj kontrolünü güçlendirebilir.'
    ],
    sections: [
      { heading: '2026’da pazaryeri komisyonları neden daha kritik?', paragraphs: ['Türkiye Cumhuriyeti Ticaret Bakanlığı’nın 2025 e-ticaret görünümü verilerine göre Türkiye’nin e-ticaret hacmi 4,57 trilyon TL’yi aştı ve e-ticaret faaliyeti yürüten işletme sayısı 634 bini geçti. Büyüyen pazar daha fazla satış fırsatı yaratırken fiyat rekabetini, reklam maliyetini ve kampanya baskısını da artırıyor. Bu nedenle satıcı için asıl soru “hangi pazaryeri daha çok satış getiriyor?” kadar “hangi kanalda sipariş başına ne kadar para kalıyor?” olmalıdır.'] },
      { heading: 'Trendyol komisyon oranı 2026 kaç?', paragraphs: ['Trendyol’da komisyon oranı kategori, alt kategori, dönemsel kampanya ve satıcı koşullarına göre değişebilir. Bu nedenle internette tek bir “Trendyol komisyon oranı” rakamına güvenmek yerine Satıcı Paneli’ndeki güncel oranı esas alın. Kârlılık hesabında yalnız komisyonu değil kampanya katılımı, reklam bütçesi, kargo, iade ve varsa diğer hizmet bedellerini de aynı sipariş üzerinde değerlendirin.'], items: ['Giyim ve moda gibi yoğun rekabetli kategorilerde kampanya ve reklam baskısını ayrıca hesaplayın.','Ürün fiyatını kampanyaya göre düşürdüğünüzde komisyon tutarı düşse bile ürün maliyeti ve birçok operasyon maliyeti aynı kalabilir.','“Ciro arttı” ile “katkı marjı arttı” aynı şey değildir.'] },
      { heading: 'Hepsiburada komisyon oranları nasıl değerlendirilir?', paragraphs: ['Hepsiburada’da da satıcı maliyeti ürün kategorisi, sözleşme koşulları, kampanya, lojistik ve ek hizmetlere göre değişebilir. Güncel oran için satıcı paneli ve platformun resmi ticari koşulları kaynak kabul edilmelidir. Hepsiburada, Trendyol veya başka bir pazaryerini karşılaştırırken aynı ürün için yalnız komisyon yüzdesini değil, sipariş başına toplam kesintiyi ve ödeme vadesini birlikte karşılaştırın.'] },
      { heading: 'Amazon Türkiye komisyon oranları 2026', paragraphs: ['Amazon Türkiye’nin resmi ücretlendirme sayfasında satış komisyonlarının kategoriye göre genel olarak %6 ile %20 arasında değiştiği belirtiliyor. Örneğin giyim kategorisi %15,5; bilgisayar %7; elektronik %9,5; ayakkabı, çanta ve ilgili aksesuarlar %17 seviyesinde listeleniyor. Bazı kategorilerde ürün fiyatına göre kademeli oran uygulanabiliyor. Amazon ayrıca lojistik modeli ve bazı programlara bağlı ek maliyetlerin oluşabileceğini açıkça belirtiyor.'], items: ['Amazon Türkiye resmi kaynak: satis.amazon.com.tr/ucretlendirme','Komisyon toplam satış fiyatı üzerinden hesaplanabilir; ürün kategorisini doğru eşleştirmek önemlidir.','FBA veya başka lojistik modellerinde komisyon dışında fulfillment ve depolama maliyetlerini ayrıca hesaplayın.'] },
      { heading: 'n11 komisyon ve hizmet bedelleri nasıl çalışıyor?', paragraphs: ['n11’in resmi Mağaza Destek Merkezi güncel komisyon oranlarını kategori bazında yayınlıyor. Bazı alt kategorilerde %18 gibi komisyon oranları görülürken, komisyon dışında pazarlama hizmet bedeli ve pazaryeri hizmet bedeli de uygulanabiliyor. n11’in resmi açıklamasına göre çoğu kategoride pazarlama hizmet bedeli ürün bedelinin %1’i + KDV, pazaryeri hizmet bedeli ise sipariş başına %0,67 + KDV olarak tahsil edilebiliyor. Bu nedenle “komisyon %18” demek, toplam kesintinin yalnızca %18 olduğu anlamına gelmeyebilir.'], items: ['n11 resmi kaynak: magazadestek.n11.com/s/komisyon-oranlari','Ek hizmet bedelleri ve KDV etkisini sipariş bazında ayrı satırlarla takip edin.','Yeni satıcı kampanyaları veya dönemsel indirimler kalıcı oran gibi kabul edilmemelidir.'] },
      { heading: 'Pazarama ve ÇiçekSepeti komisyonları için neye bakılmalı?', paragraphs: ['Pazarama ve ÇiçekSepeti gibi kanallarda da oranlar kategori ve ticari koşula göre değişebildiği için sabit bir internet listesini karar kaynağı yapmak doğru değildir. Satıcı panelindeki güncel komisyon, ödeme vadesi, kargo modeli, kampanya şartları ve ek hizmet bedellerini tek tabloda toplayın. Özellikle düşük fiyatlı ürünlerde sabit operasyon maliyetlerinin sipariş marjına etkisi yüzdesel olarak daha yüksek olabilir.'] },
      { heading: 'Pazaryerinde gerçek kâr marjı nasıl hesaplanır?', paragraphs: ['Muhasebe anlamındaki net kâr ile sipariş bazlı katkı marjını birbirinden ayırın. Operasyonel karar için basit başlangıç formülü şu olabilir: sipariş tahsilatı eksi ürün maliyeti, pazaryeri komisyon ve hizmet bedelleri, kargo/fulfillment, reklama düşen sipariş payı, beklenen iade/iptal payı ve siparişe bağlı diğer maliyetler. Geriye kalan tutar sabit giderler ve vergiler öncesi sipariş katkısını gösterir.'], items: ['Sipariş katkısı = satış geliri − ürün maliyeti − pazaryeri kesintileri − lojistik − reklam payı − iade/iptal payı − siparişe bağlı diğer giderler','Katkı marjı (%) = sipariş katkısı / satış geliri × 100','Her SKU için ayrı hesap yapmak, mağaza ortalamasından daha doğru karar verir.'] },
      { heading: '1.000 TL’lik siparişte komisyon neden tek başına yeterli değildir?', paragraphs: ['Tamamen örnek bir senaryoda 1.000 TL satış yapan bir üründe ürün maliyeti 520 TL, toplam pazaryeri ve hizmet kesintileri 180 TL, kargo/fulfillment 70 TL, reklama düşen pay 50 TL ve iade riskine ayrılan karşılık 30 TL ise sabit gider ve vergiler öncesi sipariş katkısı 150 TL kalır. Aynı üründe kampanya nedeniyle satış fiyatı 900 TL’ye düştüğünde birçok maliyet aynı kaldığı için katkı çok daha hızlı eriyebilir. Bu örnek herhangi bir platformun resmi oranını temsil etmez; amaç neden yalnız komisyon yüzdesine bakılmaması gerektiğini göstermektir.'] },
      { heading: 'En düşük komisyonlu pazaryeri hangisi?', paragraphs: ['Tek bir cevap yoktur. En düşük görünen komisyon, kargo, reklam, hizmet bedeli, ödeme vadesi veya yüksek iade oranı nedeniyle toplamda daha pahalı bir kanal olabilir. Aynı SKU için Trendyol, Hepsiburada, Amazon Türkiye, n11, Pazarama ve varsa diğer kanallarda “sipariş başına net katkı” karşılaştırması yapın. Kararı platform adı değil, ürün bazlı ekonomi vermelidir.'] },
      { heading: 'Pazaryerinden çıkmak mı, kendi e-ticaret sitesini kurmak mı?', paragraphs: ['Çoğu işletme için doğru karar pazaryerini tamamen bırakmak değildir. Pazaryerleri hazır trafik ve hızlı ürün keşfi sağlar; kendi e-ticaret sitesi ise marka deneyimi, müşteri ilişkisi, ürün sunumu, tekrar satış, SEO, Google ve yapay zekâ aramalarında görünürlük gibi alanlarda daha fazla kontrol sağlar. Sağlıklı model, pazaryerini müşteri edinme kanalı; kendi sitenizi ise uzun vadeli marka ve doğrudan satış kanalı olarak birlikte yönetmektir.'] },
      { heading: 'Kendi siteniz pazaryerinden daha kârlı olur mu?', paragraphs: ['Olabilir, fakat otomatik olarak değil. Kendi sitenizde pazaryeri komisyonu azalabilir veya ortadan kalkabilir; buna karşılık ödeme kuruluşu komisyonu, altyapı/lisans, reklam, kargo, yazılım, içerik ve operasyon maliyetleri vardır. Avantaj, bu maliyetleri ve müşteri deneyimini daha doğrudan yönetebilmenizdir. Bu yüzden “komisyonsuz satış” yerine “toplam edinme ve sipariş maliyeti daha kontrollü satış” hedeflenmelidir.'] },
      { heading: 'Pazaryeri kârlılığı için 2026 kontrol listesi', paragraphs: ['Her ay mağaza cirosundan önce SKU bazlı katkı tablosunu kontrol edin. Özellikle kampanya dönemlerinde fiyat indirimi, reklam ve kargo teşvikleri aynı anda değişebildiği için geçen ayın marjıyla karar vermeyin.'], items: ['Her ürün için güncel komisyon oranı','Pazarlama/pazaryeri hizmet bedelleri','Kargo veya fulfillment maliyeti','Reklam harcamasının sipariş başına payı','İade ve iptal oranı','Kampanya indirim maliyeti','Ürün ve paketleme maliyeti','Ödeme vadesi ve nakit akışı','Kendi sitenizdeki aynı ürünün toplam edinme maliyeti'] },
      { heading: 'Güncel oranları nereden doğrulamalısınız?', paragraphs: ['Komisyonlar ve kampanya koşulları değişebildiği için güncel oranı her zaman ilgili platformun resmi satıcı panelinden veya resmi yardım/ücretlendirme sayfasından doğrulayın. Bu rehber 22 Eylül 2026 tarihinde resmi Amazon Türkiye, n11 ve T.C. Ticaret Bakanlığı kaynakları kontrol edilerek hazırlanmıştır.'], items: ['T.C. Ticaret Bakanlığı — Türkiye’de E-Ticaretin Görünümü Raporu 2025','Amazon Türkiye — satis.amazon.com.tr/ucretlendirme','n11 Mağaza Destek Merkezi — magazadestek.n11.com/s/komisyon-oranlari','n11 Komisyon Faturası Detayı — pazarlama ve pazaryeri hizmet bedelleri'] },
    ],
    relatedService: { label: 'Kendi e-ticaret kanalınızı ve pazaryeri geçiş planınızı inceleyin', href: '/e-ticaret/' },
  },
  {
    slug: 'ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri', seoKey: 'blog-ikas-cost-2026',
    title: 'ikas ne kadar? 2026 paket, kurulum ve ek maliyetler',
    excerpt: 'ikas mağazası kurarken platform paketi, profesyonel kurulum, tema düzenleme, ürün girişi, SEO ve entegrasyon maliyetlerini ayrı ayrı planlayın.',
    published: '2026-09-21', modified: '2026-11-14',
    intro: 'ikas ne kadar? Toplam maliyet tek bir rakam değildir: ikas’ın güncel platform paketi ile mağaza kurulumu, tema uyarlaması, veri taşıma, ürün girişi, SEO, entegrasyon, ödeme ve operasyon giderleri ayrı kalemlerdir. Sağlıklı bütçe, platform ücretini proje kapsamından ayırarak hesaplanır.',
    summary: ['ikas platform ücretini kurulum hizmetinden ayrı değerlendirin.','Tema, ürün girişi, veri taşıma ve özel entegrasyonların kapsamını baştan netleştirin.','Panelde SEO alanlarının bulunması profesyonel SEO çalışmasının otomatik yapıldığı anlamına gelmez.','12 aylık toplam maliyeti lisans, hizmet, uygulama, ödeme ve operasyon kalemleriyle birlikte hesaplayın.'],
    sections: [
      { heading: 'ikas fiyatı neden tek bir rakam değildir?', paragraphs: ['Bir ikas projesinde en az iki ayrı bütçe vardır: platformun kendi paket/lisans maliyeti ve mağazayı satışa hazırlayan uygulama hizmeti. Bunlara ihtiyaç halinde tema, ürün girişi, veri taşıma, entegrasyon, içerik, SEO ve ölçüm çalışmaları eklenir. Bu nedenle yalnız “kurulum fiyatı” üzerinden karar vermek toplam maliyeti eksik gösterir.'] },
      { heading: '1. ikas paket veya lisans bedeli', paragraphs: ['Platform paketleri ve paketlere dahil özellikler zaman içinde değişebilir. Güncel paket kapsamını satın alma tarihinde ikas’ın resmi kanallarından doğrulamak gerekir. QCT Commerce’te yayınlanan ikas kurulum fiyatı platform aboneliğinin kendisi değil, mağazanın kurulması ve uygulanması için verilen hizmet bedelidir.'] },
      { heading: '2. Profesyonel ikas mağaza kurulumu', paragraphs: ['Standart QCT Commerce ikas mağaza kurulumu 24.900 TL başlangıç fiyatıyla sunulur. Standart kapsam; temel mağaza yapılandırması, mobil düzen, yayına hazırlık ve temel teknik SEO kontrollerini içerir. Ürün sayısı, özel tasarım, veri taşıma ve entegrasyon ihtiyacı arttıkça kapsam ayrıca fiyatlandırılır.'] },
      { heading: '3. Tema ve tasarım maliyeti', paragraphs: ['Hazır temanın marka kimliğine uyarlanması ile özel bileşen veya özel tema geliştirilmesi aynı iş değildir. Ana sayfa blokları, mega menü, ürün kartı, kategori filtreleri, kampanya alanları veya özel mobil davranışlar talep edildiğinde tasarım ve geliştirme süresi ayrıca planlanır. Ücretli tema veya üçüncü taraf tema lisansı gerekiyorsa bu bedel hizmet fiyatından ayrıdır.'] },
      { heading: '4. Ürün girişi ve veri taşıma', paragraphs: ['Ürün adı, fiyat, stok, SKU, kategori, görsel ve varyantların sisteme aktarılması proje maliyetinde ayrı bir operasyon kalemidir. Eski platformdan geçişte CSV temizliği, kategori eşleştirme, görsel URL düzeltme ve eski URL’lerin 301 yönlendirmeleri de gerekebilir. Ürün sayısı büyüdükçe otomasyon kadar kalite kontrol de önem kazanır.'] },
      { heading: '5. ikas SEO maliyeti nasıl düşünülmeli?', paragraphs: ['ikas panelinde başlık, açıklama ve benzeri SEO alanlarının bulunması önemli bir altyapı avantajıdır; fakat profesyonel SEO yalnız bu alanları doldurmak değildir. Teknik indeksleme, kategori mimarisi, arama niyeti, ürün/kategori içerikleri, canonical, schema, iç bağlantılar, Search Console ve AI görünürlüğü ayrı bir çalışma gerektirir. QCT Commerce’te SEO, GEO, AEO ve AIO çalışmaları ihtiyaca göre ayrıca kapsamlanır.'] },
      { heading: '6. Entegrasyon ve üçüncü taraf maliyetleri', paragraphs: ['Ödeme kuruluşu komisyonları, ücretli uygulamalar, bazı pazaryeri veya ERP bağlantıları, alan adı, harici servisler, SMS/e-posta kontörleri veya reklam bütçesi gibi kalemler kullanılan sağlayıcının kendi ücretlendirmesine tabidir. Teklifte hangi ücretin QCT hizmeti, hangisinin üçüncü taraf maliyeti olduğu ayrı yazılmalıdır.'] },
      { heading: '7. ikas toplam maliyet hesabı', paragraphs: ['Karar verirken yalnız ilk kurulum ücretini değil en az 12 aylık toplam sahip olma maliyetini çıkarın. Böylece platform paketi ile profesyonel uygulama, operasyon ve büyüme maliyetlerini aynı tabloda görebilirsiniz.'], items: ['Platform paketi / abonelik','Kurulum ve tasarım hizmeti','Ürün girişi veya veri taşıma','Ücretli tema ve uygulamalar','Ödeme ve entegrasyon maliyetleri','SEO, içerik ve görünürlük çalışmaları','Bakım, destek ve yeni geliştirmeler'] },
      { heading: 'QCT Commerce ikas fiyatı neyi kapsıyor?', paragraphs: ['Sitedeki 24.900 TL başlangıç fiyatı QCT Commerce’in standart ikas kurulum hizmet bedelidir. ikas aboneliği/lisansı, ücretli tema veya uygulama, ödeme sağlayıcı komisyonu, reklam bütçesi ve diğer üçüncü taraf maliyetleri bu rakama dahil değildir; proje kapsamına göre ayrı gösterilir.'] },
    ], relatedService: { label: 'ikas mağaza kurulumu hizmetini inceleyin', href: '/ikas-magaza-kurulumu/' },
  },
  {
    slug: 'web-sitem-google-da-neden-cikmiyor', seoKey: 'blog-google-not-visible',
    title: 'Web sitem Google’da neden çıkmıyor? 2026 kontrol rehberi',
    excerpt: 'İndeksleme, Search Console, robots, canonical, içerik ve yerel görünürlük tarafında Google’da görünmeme sorununu sistemli biçimde teşhis edin.',
    published: '2026-09-21', modified: '2026-09-21',
    intro: 'Bir web sitesinin Google’da görünmemesi tek bir SEO ayarına bağlı değildir. Site hiç indekslenmemiş olabilir, yanlış canonical veya noindex kullanıyor olabilir, önemli sayfalar yeterince güçlü içerik taşımıyor olabilir ya da Google işletmeyi hangi konu ve lokasyonla ilişkilendireceğini net anlayamıyor olabilir. En doğru yaklaşım, teknik erişilebilirlikten başlayıp içerik ve marka sinyallerine doğru ilerlemektir.',
    summary: ['Önce sayfanın gerçekten indekslenip indekslenmediğini kontrol edin.','robots.txt, noindex, canonical ve sitemap hatalarını dışlayın.','Search Console verisini sayfa bazında inceleyin.','İçeriğin gerçek arama niyetini ve işletmenin uzmanlık alanını açıkça yanıtladığından emin olun.'],
    sections: [
      { heading: '1. Google sayfayı görüyor mu?', paragraphs: ['İlk kontrol URL Inspection ve site: alanadı sorgusudur. Sayfa keşfedilmemişse sitemap, iç bağlantı ve taranabilirlik; keşfedilmiş fakat indekslenmemişse içerik kalitesi, tekrar eden sayfalar veya teknik sinyaller incelenmelidir. Ana sayfanın görünmesi tüm hizmet veya kategori sayfalarının indekslendiği anlamına gelmez.'], items: ['Search Console URL Inspection','XML sitemap durumu','Robots.txt engelleri','Meta robots noindex etiketi','HTTP durum kodu ve yönlendirme zinciri'] },
      { heading: '2. Canonical ve URL yapısı doğru mu?', paragraphs: ['Aynı içeriğin farklı URL’lerde açılması, parametreli sayfalar veya yanlış canonical etiketi Google’ın hangi sayfayı esas alacağını karıştırabilir. Özellikle e-ticaret platformlarında filtre, koleksiyon ve varyant URL’leri kontrol edilmelidir. Canonical etiketi, kullanıcının gördüğü ve indekslenmesini istediğiniz URL ile tutarlı olmalıdır.'] },
      { heading: '3. Sayfa gerçekten aranan soruyu cevaplıyor mu?', paragraphs: ['Başlıkta anahtar kelime geçirmek tek başına yeterli değildir. Kullanıcı “web sitesi yaptırma fiyatları”, “ikas kurulum”, “SEO hizmeti” veya “web sitem Google’da çıkmıyor” diye aradığında sayfa bu ihtiyacı doğrudan, açık kapsam ve somut cevaplarla karşılamalıdır. Genel ajans metinleri yerine karar vermeye yardımcı olan içerik daha güçlüdür.'] },
      { heading: '4. Yerel ve marka sinyalleri tutarlı mı?', paragraphs: ['İşletme adı, hizmet tanımları, iletişim bilgileri, adres veya hizmet bölgesi, kurucu ve sosyal/işletme profilleri farklı yerlerde çelişiyorsa arama motorlarının varlık eşleştirmesi zorlaşır. Organization, LocalBusiness veya Service schema yalnız görünür içerikle uyumlu olduğunda fayda sağlar.'] },
      { heading: '5. Sonuç ne kadar sürede değişir?', paragraphs: ['Teknik bir noindex hatası kaldırıldığında yeniden tarama hızlı olabilir; fakat yeni bir hizmet sayfasının rekabetçi sorgularda görünürlük kazanması içerik, otorite ve bağlantı sinyallerine bağlı olarak daha uzun sürebilir. Bu nedenle başarıyı yalnız sıralama ile değil gösterim, tıklama, markalı arama ve nitelikli talep ile birlikte izleyin.'] },
    ], relatedService: { label: 'SEO, GEO, AEO ve AIO analizini inceleyin', href: '/seo-geo/' },
  },
  {
    slug: 'chatgpt-de-firmam-nasil-gorunur', seoKey: 'blog-chatgpt-visibility',
    title: 'ChatGPT’de firmam nasıl görünür? AI görünürlük rehberi',
    excerpt: 'Firmanızın ChatGPT, Gemini ve üretken arama sistemlerinde doğru anlaşılması için marka varlığı, içerik, schema ve kaynak sinyallerini düzenleyin.',
    published: '2026-09-21', modified: '2026-09-21',
    intro: '“ChatGPT’de firmam nasıl görünür?” sorusunun tek bir kayıt formu veya meta etiketi yoktur. Yapay zekâ sistemlerinin bir işletmeyi doğru bağlamda tanıması; açık web üzerindeki tutarlı marka bilgileri, güçlü hizmet sayfaları, kaynak niteliğindeki içerikler, yapılandırılmış veri ve güvenilir üçüncü taraf sinyallerinin birlikte çalışmasına bağlıdır.',
    summary: ['Marka ve hizmet tanımlarınızı tüm kanallarda tutarlı hale getirin.','İnsanların sorduğu gerçek sorulara doğrudan cevap veren içerikler üretin.','Schema verisini görünür içerikle birebir eşleştirin.','AI görünürlüğünü marka adı, hizmet sorguları ve kaynak gösterimi açısından düzenli izleyin.'],
    sections: [
      { heading: 'ChatGPT bir firmayı nasıl anlayabilir?', paragraphs: ['Üretken yapay zekâ sistemleri herkese açık web içeriği, arama sonuçları ve erişebildikleri diğer kaynaklardan işletme hakkında bağlam oluşturabilir. Bu nedenle ana sayfada yalnız slogan değil; şirket adı, ne yaptığı, kimlere hizmet verdiği, hangi pazarda çalıştığı ve nasıl iletişim kurulacağı açık biçimde bulunmalıdır.'] },
      { heading: 'GEO, AEO ve AIO ne işe yarar?', paragraphs: ['GEO üretken motorların içeriği anlamasını ve kaynak olarak değerlendirmesini destekleyen yapı; AEO kullanıcı sorularına açık cevaplar üretme disiplini; AIO ise klasik arama ile AI keşif ortamlarını birlikte ele alan daha geniş görünürlük yaklaşımıdır. Bunların temeli yine teknik SEO ve güvenilir içeriktir.'] },
      { heading: 'Hangi sayfalar AI görünürlüğünü güçlendirir?', paragraphs: ['Hizmet sayfaları, fiyat veya kapsam sayfaları, karşılaştırmalar, sık sorulan sorular, vaka çalışmaları ve güncel rehberler markanın ne yaptığına ilişkin daha fazla doğrulanabilir bağlam sağlar. “Biz en iyiyiz” türü iddialar yerine süreç, kapsam, fiyat başlangıçları, platform deneyimi ve gerçek çalışma örnekleri daha değerlidir.'], items: ['Hakkımızda ve kurucu bilgisi','Hizmet kapsamı sayfaları','Fiyat/kapsam sayfaları','SSS ve kısa cevap içerikleri','Vaka çalışmaları ve güncel bloglar'] },
      { heading: 'Schema yeterli mi?', paragraphs: ['Hayır. Organization, Service, FAQPage veya Article schema işaretlemesi görünür sayfa içeriğinin yerine geçmez. Yapılandırılmış veri, var olan bilgiyi makineye daha açık biçimde tarif eder. Sayfada olmayan bir hizmeti schema içine eklemek güvenilirlik yaratmaz.'] },
      { heading: 'AI görünürlüğü nasıl ölçülür?', paragraphs: ['Marka adınız, hizmet kategorileriniz ve satın alma niyetli sorular için farklı yapay zekâ sistemlerinde düzenli kontroller yapın. Yanıtın doğru marka tanımı verip vermediğini, kaynak gösterip göstermediğini ve sitenize yönlendiren sorguları Search Console ile birlikte değerlendirin.'] },
    ], relatedService: { label: 'AI görünürlük ve GEO çalışmasını inceleyin', href: '/seo-geo/' },
  },
  {
    slug: 'web-sitesi-yaptirma-fiyatlari-2026', seoKey: 'blog-web-pricing-2026',
    title: 'Web sitesi yaptırma fiyatları 2026: fiyat neye göre değişir?',
    excerpt: 'Kurumsal web, e-ticaret ve site yenileme projelerinde fiyatı belirleyen sayfa, ürün, entegrasyon, içerik ve bakım kalemlerini şeffaf biçimde değerlendirin.',
    published: '2026-09-21', modified: '2026-09-21',
    intro: 'Web sitesi fiyatları aynı görünen iki proje arasında bile ciddi biçimde değişebilir. Çünkü asıl maliyet yalnız tasarım ekranı değil; içerik yapısı, mobil deneyim, ürün sayısı, entegrasyon, ödeme, SEO geçişi, veri taşıma ve yayın sonrası test kapsamıdır. Sağlıklı teklif, hangi işin dahil olduğunu açıkça göstermelidir.',
    summary: ['Fiyatı sayfa sayısı kadar işlev ve içerik kapsamı belirler.','E-ticarette ürün, varyant, ödeme ve entegrasyonlar maliyeti etkiler.','Mevcut site yenilemede SEO ve URL geçişi ayrı planlanmalıdır.','Teklifte teslim, bakım, lisans ve üçüncü taraf maliyetlerini ayrı görün.'],
    sections: [
      { heading: 'Kurumsal web sitesi fiyatını ne belirler?', paragraphs: ['Kurumsal sitelerde ana maliyet kalemleri bilgi mimarisi, sayfa şablonları, mobil arayüz, içerik düzenleme, form ve ölçüm kurulumu, teknik SEO ve yayın testidir. Beş sayfalık özel tasarım bir site ile hazır temaya içerik girilen proje aynı kapsam değildir.'] },
      { heading: 'E-ticaret projesinde hangi ek kalemler oluşur?', paragraphs: ['Shopify, ikas, WooCommerce, Ticimax veya IdeaSoft seçimi; ürün ve varyant sayısı, ürün girişi, ödeme-kargo entegrasyonları, kategori yapısı, filtreler ve veri taşıma e-ticaret fiyatını doğrudan etkiler. Ürün sayısı büyüdükçe CSV temizliği ve görsel eşleştirme de ayrı iş kalemine dönüşebilir.'], items: ['Platform kurulumu','Tema ve mobil UX','Ürün/kategori yapısı','Ödeme ve kargo','Ürün girişi veya taşıma','Analytics ve Merchant Center','SEO yönlendirmeleri'] },
      { heading: 'Site yenileme neden bazen yeni siteden zor olabilir?', paragraphs: ['Mevcut sitenin URL’leri, indekslenmiş sayfaları, analitik verisi ve çalışan entegrasyonları korunmalıdır. Görsel yenileme sırasında URL’leri kontrolsüz değiştirmek veya canonical yapılarını bozmak organik görünürlük kaybına yol açabilir. Bu nedenle yenileme fiyatı yalnız “tasarım değişikliği” olarak düşünülmemelidir.'] },
      { heading: 'Şeffaf fiyat teklifi nasıl olmalı?', paragraphs: ['Teklif; temel paket, başlangıç fiyatı, ek sayfa veya ürün bedeli, lisanslar, üçüncü taraf servisleri ve kapsam dışı işleri ayrı göstermelidir. “Her şey dahil” ifadesi yerine neyin teslim edileceğini madde madde görmek daha güvenlidir.'] },
      { heading: 'Düşük fiyat mı, doğru toplam maliyet mi?', paragraphs: ['Ucuz başlangıç fiyatı; sonradan ürün girişi, tema, entegrasyon, hız, SEO veya destek için tekrar ödeme gerektiriyorsa toplam maliyet beklenenden yüksek olabilir. Karar verirken ilk fatura yerine 12 aylık toplam sahip olma maliyetini değerlendirin.'] },
    ], relatedService: { label: 'Şeffaf başlangıç fiyatlarını inceleyin', href: '/fiyatlar/' },
  },
  {
    slug: 'ikas-mi-shopify-mi-2026', seoKey: 'blog-ikas-shopify-2026',
    title: 'ikas mı Shopify mı? Türkiye için 2026 karşılaştırması',
    excerpt: 'ikas ve Shopify’ı Türkiye’de ödeme, entegrasyon, operasyon, uluslararası satış, SEO ve toplam maliyet açısından hangi senaryoda daha uygun olduklarıyla karşılaştırın.',
    published: '2026-09-21', modified: '2026-10-24',
    intro: 'ikas mı Shopify mı sorusunun tek doğru cevabı yoktur. Türkiye merkezli hızlı operasyon, yerel destek ve hazır entegrasyon önceliği olan bir işletmenin ihtiyacı ile uluslararası pazara açılmak, geniş uygulama ekosistemi kullanmak ve çok ülkeliliği büyütmek isteyen markanın ihtiyacı farklıdır.',
    summary: ['Önce satış ülkesi, ödeme ve operasyon gereksinimlerini belirleyin.','Yerel entegrasyon kolaylığı ile global uygulama ekosistemini ayrı değerlendirin.','SEO açısından iki platformda da içerik ve teknik uygulama kalitesi belirleyicidir.','Lisans ücretinden önce toplam sahip olma maliyetini hesaplayın.'],
    sections: [
      { heading: 'Türkiye odaklı işletme için hangi sorular önemli?', paragraphs: ['Ödeme kuruluşları, kargo, e-fatura, pazaryeri, destek dili, ürün yönetimi ve ekibin teknik kapasitesi ilk değerlendirme başlıklarıdır. ikas Türkiye pazarına yönelik yerel süreçleri güçlü biçimde hedeflerken Shopify küresel ekosistem ve uluslararası genişleme tarafında daha geniş seçenek sunar.'] },
      { heading: 'Shopify ne zaman daha anlamlı olabilir?', paragraphs: ['Birden fazla ülkeye satış, çok geniş uygulama ekosistemi, farklı ödeme ve pazarlama araçları, uluslararası tema ve geliştirici ağı önemliyse Shopify avantajlı olabilir. Ancak kullanılacak her uygulamanın maliyet ve performans etkisi ayrıca hesaplanmalıdır.'] },
      { heading: 'ikas ne zaman daha anlamlı olabilir?', paragraphs: ['Türkiye’de hızlı kurulum, yerel destek, hazır pazaryeri ve operasyon bağlantıları, daha az teknik yönetim yükü öncelikliyse ikas güçlü bir seçenek olabilir. Yine de ihtiyaç duyulan spesifik entegrasyonların satın almadan önce doğrulanması gerekir.'] },
      { heading: 'SEO açısından hangisi daha iyi?', paragraphs: ['Platform tek başına SEO sonucu üretmez. URL yapısı, canonical, sitemap, schema, içerik, kategori mimarisi, Core Web Vitals ve ürün verisi uygulamasının kalitesi belirleyicidir. Shopify ve ikas için “otomatik SEO” beklentisi yerine gerçek sayfa yapısını değerlendirmek gerekir.'] },
      { heading: 'Karar matrisi', paragraphs: ['Kararı özellik listesine değil iş modeline bağlayın. Türkiye ağırlıklı satış ve yerel operasyon kolaylığı bir tarafa; global genişleme, uygulama ekosistemi ve özelleştirme ihtiyacı diğer tarafa yazılmalıdır. Her iki platform için 12 aylık lisans, eklenti, ödeme, tema, bakım ve operasyon maliyetini birlikte hesaplayın.'] },
    ], relatedService: { label: 'Shopify ve ikas kurulum hizmetlerini inceleyin', href: '/e-ticaret/' },
  },
  {
    slug: 'mobil-e-ticaret-sitesi-neden-satis-yapmiyor', seoKey: 'blog-mobile-ecommerce-conversion',
    title: 'Mobil e-ticaret sitesi neden satış yapmıyor? 2026 dönüşüm rehberi',
    excerpt: 'Mobilde hız, menü, filtre, varyant, sepet ve ödeme adımlarındaki sürtünmeleri tespit ederek e-ticaret dönüşümünü sistemli biçimde iyileştirin.',
    published: '2026-09-21', modified: '2026-09-21',
    intro: 'Bir e-ticaret sitesi masaüstünde güzel görünüp mobilde satış kaybedebilir. Sorun çoğu zaman tek bir hız skoru değildir; menünün kullanılamaması, filtrelerin zor açılması, varyant seçimlerinin belirsizliği, CTA’nın aşağıda kalması, teslimat bilgisinin geç görünmesi veya ödeme adımlarının gereksiz uzaması birlikte dönüşümü düşürür.',
    summary: ['Mobil menü, arama ve filtreyi gerçek cihazda test edin.','Ürün sayfasında fiyat, varyant, teslimat ve CTA’yı ilk karar alanına yakın tutun.','Sepet ve ödeme adımlarını minimum sürtünmeyle tasarlayın.','Mobil performansı gerçek kullanıcı ve dönüşüm verisiyle birlikte değerlendirin.'],
    sections: [
      { heading: 'İlk 10 saniyede kullanıcı ne görüyor?', paragraphs: ['Mobil kullanıcı sayfaya geldiğinde ne satıldığını, fiyatı veya ana faydayı ve sonraki adımı anlamalıdır. Büyük hero görselleri, uzun sloganlar veya ekranı kaplayan pop-up’lar ürün keşfini geciktirir. Özellikle reklam trafiğinde ilk ekran ile reklam vaadi aynı olmalıdır.'] },
      { heading: 'Menü, arama ve filtre gerçekten çalışıyor mu?', paragraphs: ['Mobil navigasyon yalnız görsel olarak açılmamalı; dokunma alanları yeterli olmalı, kapanabilmeli, arka planda sayfa kaymamalı ve kategoriye ulaşmak için gereksiz adım yaratmamalıdır. Filtre ve sıralama ürün sayısını azaltmaya gerçekten yardımcı olmalıdır.'] },
      { heading: 'Ürün sayfasında en kritik sürtünmeler', paragraphs: ['Varyant, beden, stok, teslimat, iade ve ödeme seçenekleri kullanıcı sepete eklemeden önce anlaşılabilir olmalıdır. Sabit CTA bazı mağazalarda faydalı olabilir; ancak içerik ve çerez/WhatsApp bileşenleriyle çakışmamalıdır.'], items: ['Okunabilir ürün başlığı ve fiyat','Net varyant/beden seçimi','Stok ve teslimat bilgisi','Kolay erişilen sepete ekle','Güven ve iade bilgisi','Performanslı ürün görselleri'] },
      { heading: 'Sepet ve ödeme neden terk edilir?', paragraphs: ['Beklenmeyen kargo bedeli, zorunlu üyelik, uzun form, hata mesajlarının belirsizliği ve yavaş ödeme yönlendirmeleri terk oranını artırabilir. Misafir ödeme, otomatik doldurma ve açık toplam maliyet mobilde özellikle önemlidir.'] },
      { heading: 'Hız tek başına yeterli mi?', paragraphs: ['Core Web Vitals ve açılış hızı önemlidir; ancak hızlı fakat anlaşılmaz bir sayfa da satış yapmaz. LCP, INP ve CLS verilerini ürün görüntüleme, sepete ekleme, checkout başlangıcı ve satın alma oranlarıyla birlikte okuyun.'] },
      { heading: 'Mobil QA kontrolü nasıl yapılır?', paragraphs: ['En az iOS ve Android gerçek cihazlarda ana sayfa, kategori, arama, ürün, sepet, ödeme, menü, WhatsApp, çerez ve form senaryolarını baştan sona test edin. Her sürümden sonra yalnız ekran görüntüsüne değil görev tamamlama akışına bakın.'] },
    ], relatedService: { label: 'E-ticaret ve mobil site iyileştirmesini inceleyin', href: '/e-ticaret/' },
  },

  {
    slug: 'shopify-magaza-kurma-rehberi', seoKey: 'blog-shopify',
    title: 'Türkiye’de Shopify mağazası kurmadan önce planlanması gerekenler',
    excerpt: 'Platform kararından ödeme ve kargoya, ürün mimarisinden ölçüme kadar satışa hazır bir mağaza için temel hazırlık adımları.',
    published: '2026-05-05', modified: '2026-07-19',
    intro: 'Shopify mağazası kurmak tema seçip ürün yüklemekten ibaret değildir. Türkiye’de satış yapacak bir işletmenin platform uygunluğunu, ödeme ve kargo koşullarını, ürün yapısını, yasal metinlerini, mobil deneyimini ve operasyon kapasitesini birlikte planlaması gerekir.',
    summary: ['Shopify’ın iş modelinize uygunluğunu değerlendirin.','Ürün, kategori, ödeme ve teslimat akışlarını tasarımdan önce netleştirin.','Mobil alışverişi gerçek sipariş senaryolarıyla test edin.','Analytics ve reklam ölçümünü izinli ve doğru olay planıyla kurun.'],
    sections: [
      { heading: 'Shopify kimler için uygundur?', paragraphs: ['Shopify; teknik bakım yükünü azaltmak, ürün ve sipariş yönetimini tek panelde toplamak isteyen işletmeler için güçlü bir seçenek olabilir. Platform kararı ürün sayısı, varyant yapısı, entegrasyonlar, hedef ülkeler ve toplam işletme maliyetiyle birlikte verilmelidir.'] },
      { heading: 'Ürün ve kategori yapısı nasıl hazırlanır?', paragraphs: ['Kategori, filtre ve koleksiyon yapısı işletmenin iç stok mantığına değil müşterinin arama biçimine göre kurulmalıdır. Ürün sayfası ölçü, malzeme, kullanım, teslimat ve iade gibi karar bilgilerini açıkça sunmalıdır.'] },
      { heading: 'Ödeme, kargo ve yayın testleri', paragraphs: ['Ödeme kuruluşu uyumluluğu ve kargo koşulları doğrudan sağlayıcılardan doğrulanmalıdır. Yayından önce mobil ve masaüstü satın alma, başarısız ödeme, sipariş bildirimi, yönlendirme, canonical ve indeksleme senaryoları test edilmelidir.'] },
    ], relatedService: { label: 'Shopify mağaza kurulumu için fiyat ve hizmet kapsamını inceleyin', href: '/shopify-magaza-kurulumu/' },
  },
  {
    slug: 'e-ticarette-yapilan-hatalar', seoKey: 'blog-mistakes',
    title: 'E-ticaret sitesinde satış sürecini zorlaştıran temel hatalar',
    excerpt: 'Hedef kitle, ürün bilgisi, mobil deneyim, ödeme ve ölçüm tarafında sık görülen sorunları sistemli biçimde değerlendirin.',
    published: '2026-05-22', modified: '2026-07-11',
    intro: 'E-ticaret sitesindeki sorunlar çoğu zaman tek bir kötü butondan kaynaklanmaz. Belirsiz teklif, eksik ürün bilgisi, zor mobil kullanım, güven vermeyen ödeme akışı ve ölçüm eksikliği birlikte satış sürecini zayıflatır.',
    summary: ['Teklif belirli bir müşteri ihtiyacına açıkça hitap etmelidir.','Ürün sayfası karar sorularını yanıtlamalıdır.','Mobil akış gerçek cihazlarda test edilmelidir.','Dönüşüm adımları doğru ölçülmelidir.'],
    sections: [
      { heading: 'Belirsiz hedef kitle ve zayıf ürün anlatımı', paragraphs: ['Ana sayfa, kategori ve reklam mesajları aynı müşteri problemi etrafında tutarlı değilse ilgi dağılır. Sadece ürün adı, fiyat ve birkaç görsel de çoğu kategoride karar vermek için yeterli değildir.'] },
      { heading: 'Mobil ve ödeme sürtünmesi', paragraphs: ['Responsive görünmek, mobilde kolay kullanılmakla aynı şey değildir. Filtre, varyant, sepet ve ödeme görevleri gerçek cihazlarda denenmeli; teslimat ve toplam maliyet bilgisi son adıma saklanmamalıdır.'] },
      { heading: 'Ölçüm olmadan değişiklik yapmak', paragraphs: ['Satış düşüklüğünün kaynağı trafik, ürün bilgisi, stok, teknik hata veya ödeme sürtünmesi olabilir. Ürün görüntüleme, sepete ekleme, ödeme başlangıcı ve satın alma ölçülmeden yapılan değişiklikler yeni belirsizlik üretir.'] },
    ], relatedService: { label: 'E-ticaret yaklaşımımızı inceleyin', href: '/e-ticaret/' },
  },
  {
    slug: 'pazaryerinden-kendi-sitene-gecis', seoKey: 'blog-marketplace',
    title: 'Pazaryeri satışından kendi e-ticaret kanalına kontrollü geçiş',
    excerpt: 'Pazaryerini aniden bırakmadan, kendi mağazanızı ikinci ve yönetilebilir bir satış kanalı olarak nasıl planlayabileceğinizi öğrenin.',
    published: '2026-06-12', modified: '2026-07-03',
    intro: 'Kendi e-ticaret sitesini kurmak pazaryerini hemen kapatmak anlamına gelmez. Sağlıklı yaklaşım, pazaryerini müşteri edinme kanalı olarak korurken doğrudan satış kanalını aşamalı kurmaktır.',
    summary: ['Kanallara farklı görevler verin.','Maliyetleri bütün olarak karşılaştırın.','Müşteri verisini izinli yönetin.','Ürün, stok ve sipariş akışını önceden planlayın.'],
    sections: [
      { heading: 'Kendi mağazası ne zaman anlamlıdır?', paragraphs: ['Marka ürünleri daha ayrıntılı anlatmak, deneyimi kontrol etmek, trafik kaynaklarını ölçmek veya tekrar satın almayı yönetmek istediğinde kendi mağazası anlamlı hale gelir.'] },
      { heading: 'Maliyet ve operasyon karşılaştırması', paragraphs: ['Komisyon tek başına karşılaştırma ölçütü değildir. Platform, ödeme, reklam, içerik, destek, iade ve ekip iş yükü sipariş başına katkıyla birlikte değerlendirilmelidir.'] },
      { heading: 'Düşük riskli geçiş planı', paragraphs: ['Sınırlı ürün grubu ve açık başarı ölçütleriyle başlayın. Ödeme, kargo, stok ve sipariş bildirimleri gerçek işlemlerle doğrulandıktan sonra ürün kapsamını ve trafik yatırımını artırın.'] },
    ], relatedService: { label: 'E-ticaret altyapısı seçeneklerini inceleyin', href: '/e-ticaret/' },
  },
  {
    slug: 'ai-overviews-geo-aio-seo-rehberi', seoKey: 'blog-ai-search',
    title: 'Google AI Overviews, GEO ve AIO: 2026 arama görünürlüğü rehberi',
    excerpt: 'Yapay zekâ destekli aramada markanızın anlaşılması, kaynak gösterilmesi ve klasik SEO görünürlüğünün korunması için uygulanabilir yol haritası.',
    published: '2026-07-08', modified: '2026-07-16',
    intro: 'Google’ın yapay zekâ destekli arama deneyimleri Türkiye’de yaygınlaşırken görünürlük artık yalnızca belirli bir anahtar kelimede sıralama almaktan ibaret değil. Sayfanın açık bir soruyu yanıtlaması, doğrulanabilir varlık bilgileri sunması ve hem kullanıcı hem makine için anlaşılır bir yapı kurması gerekiyor.',
    summary: ['Teknik SEO temelini GEO ve AIO çalışmasının önünde tutun.','Her sayfada tek bir arama niyetini açık ve kanıtlanabilir biçimde yanıtlayın.','Organization, Service, Product, FAQ ve Article verilerini görünür içerikle uyumlu kullanın.','Marka, uzmanlık ve kaynak sinyallerini site genelinde tutarlı hale getirin.'],
    sections: [
      { heading: 'SEO, GEO, AEO ve AIO arasındaki fark nedir?', paragraphs: ['SEO taranabilirlik, indekslenebilirlik ve organik sıralama temelidir. AEO doğrudan cevap üretmeye, GEO üretken arama sistemlerinin içeriği bağlamlandırmasına, AIO ise yapay zekâ destekli keşif ortamlarında markanın bütünsel görünürlüğüne odaklanır. Bunlar birbirinin alternatifi değil aynı bilgi mimarisinin katmanlarıdır.'] },
      { heading: 'AI Overviews için içerik nasıl hazırlanır?', paragraphs: ['Başlığı gerçek kullanıcı sorusuna yaklaştırın; ilk bölümde kısa ve net cevap verin; ardından koşulları, istisnaları ve uygulama adımlarını açıklayın. Belirsiz pazarlama cümleleri yerine ölçülebilir özellikler, süreçler ve doğrulanabilir örnekler kullanın.'], items: ['Açık soru-cevap başlıkları','Kısa cevap ve ayrıntılı açıklama dengesi','Uzman veya kurum kimliği','Güncel yayın ve değişiklik tarihi','İlgili hizmet ve içeriklere bağlamsal iç bağlantılar'] },
      { heading: 'Yapılandırılmış veri tek başına yeterli mi?', paragraphs: ['Hayır. Schema işaretlemesi görünür içerikte bulunmayan iddiaları telafi etmez. Yapılandırılmış veri, kullanıcıya gösterilen başlık, açıklama, yazar, tarih, hizmet ve SSS içeriğiyle birebir uyumlu olmalıdır.'] },
      { heading: 'Başarı nasıl ölçülür?', paragraphs: ['Klasik tıklama ve sıralama verilerine ek olarak markalı aramalar, uzun kuyruklu sorgular, Search Console görünürlük değişimleri, nitelikli form veya WhatsApp talepleri ve içeriklerin satış sürecinde kullanımını birlikte değerlendirin.'] },
    ], relatedService: { label: 'SEO, GEO, AEO ve AIO hizmetini inceleyin', href: '/seo-geo/' },
  },
  {
    slug: 'yapay-zeka-ile-urun-aciklamasi-hazirlama', seoKey: 'blog-ai-product-content',
    title: 'Yapay zekâ ile ürün açıklaması hazırlama: SEO ve satış için doğru yöntem',
    excerpt: 'AI ile hızlı ürün içeriği üretirken benzer metin, yanlış bilgi ve zayıf dönüşüm risklerini azaltan ürün veri ve editör kontrol sistemi.',
    published: '2026-07-13', modified: '2026-07-18',
    intro: 'Yapay zekâ ürün açıklamalarını hızlandırabilir; fakat ham çıktıyı yüzlerce ürüne kopyalamak yanlış özellik, birbirine benzeyen sayfalar ve güven kaybı yaratabilir. Sağlıklı yöntem, önce ürün verisini yapılandırmak ve yapay zekâyı kontrollü bir içerik üretim katmanı olarak kullanmaktır.',
    summary: ['Önce ürün verisinin doğruluk kaynağını belirleyin.','Her kategori için ayrı içerik şablonu oluşturun.','AI çıktısını insan editör ve ürün sorumlusu kontrolünden geçirin.','Açıklamayı arama niyeti, karar bilgisi ve marka diliyle birlikte optimize edin.'],
    sections: [
      { heading: 'Yapay zekâya hangi ürün verileri verilmeli?', paragraphs: ['Ürün adı, model, malzeme, ölçü, uyumluluk, kullanım alanı, bakım, teslimat ve garanti gibi alanlar yapılandırılmış olmalıdır. Eksik veri varsa modelden tahmin etmesi değil eksik alanı işaretlemesi istenmelidir.'] },
      { heading: 'İyi ürün açıklaması hangi bölümlerden oluşur?', paragraphs: ['Kısa değer önerisi, temel özellikler, kullanım senaryosu, teknik detaylar, teslimat veya iade koşulları ve sık sorular karar sırasına göre sunulmalıdır. Metin yalnızca anahtar kelime tekrarı için uzatılmamalıdır.'], items: ['Ürünün ne olduğu ve kime uygun olduğu','Ayırt edici ve doğrulanabilir özellikler','Ölçü, malzeme ve uyumluluk bilgileri','Kullanım, bakım ve güvenlik notları','Teslimat, iade ve destek bağlantıları'] },
      { heading: 'Benzer içerik riski nasıl azaltılır?', paragraphs: ['Aynı şablonun kelimelerini değiştirerek çoğaltmak yerine varyantlar arasındaki gerçek farkları veri alanlarından üretin. Kategori sayfası genel ihtiyacı, ürün sayfası ise spesifik seçimi yanıtlamalıdır.'] },
      { heading: 'Yayın öncesi kontrol listesi', paragraphs: ['Ürün sorumlusu teknik doğruluğu, editör okunabilirliği, SEO sorumlusu başlık ve iç bağlantıları, e-ticaret ekibi ise mobil görünüm ve dönüşüm öğelerini kontrol etmelidir.'] },
    ], relatedService: { label: 'E-ticaret içerik ve ürün mimarisini inceleyin', href: '/e-ticaret/' },
  },
  {
    slug: 'whatsapp-satis-otomasyonu-rehberi', seoKey: 'blog-whatsapp-automation',
    title: 'WhatsApp satış otomasyonu nasıl kurulur? B2B işletmeler için rehber',
    excerpt: 'Reklam ve web taleplerini kaybetmeden karşılamak, doğru ekibe yönlendirmek ve insan kontrollü takip kurmak için WhatsApp satış sistemi.',
    published: '2026-07-18', modified: '2026-07-20',
    intro: 'WhatsApp satış otomasyonu müşteriye durmadan bot mesajı göndermek değildir. Doğru sistem, ilk talebi bağlamıyla toplar, temel soruları yanıtlar, nitelikli fırsatı doğru kişiye aktarır ve satış ekibinin takibini görünür hale getirir.',
    summary: ['Otomasyondan önce talep türlerini ve ekip sorumluluklarını tanımlayın.','Web ve reklam kaynak bilgisini WhatsApp konuşmasına taşıyın.','Botun sınırlarını ve insana devir kurallarını açıkça belirleyin.','İzin, veri minimizasyonu ve performans ölçümünü baştan planlayın.'],
    sections: [
      { heading: 'WhatsApp satış otomasyonu hangi problemi çözer?', paragraphs: ['Yoğun talep dönemlerinde geç cevap, eksik bilgi, yanlış kişiye yönlendirme ve takip unutulması satış kaybına dönüşür. Otomasyon bu tekrar eden ilk adımları standartlaştırır; fiyat, teklif ve istisna kararlarını ise insanda bırakır.'] },
      { heading: 'Temel akış nasıl tasarlanır?', paragraphs: ['Kaynak, ürün veya hizmet ilgisi, şirket bilgisi, şehir, miktar ve zamanlama gibi gerçekten gerekli alanlar kısa adımlarla toplanmalıdır. Kullanıcı her aşamada temsilciye geçebilmelidir.'], items: ['Karşılama ve açık amaç bildirimi','Talep kategorisi seçimi','Gerekli minimum bilgilerin toplanması','Öncelik ve ekip yönlendirmesi','İnsan devri ve takip kaydı'] },
      { heading: 'Web sitesi ve reklamlarla nasıl bağlanır?', paragraphs: ['Her kampanya ve hizmet sayfası farklı başlangıç mesajı veya kaynak etiketi taşıyabilir. Böylece ekip müşterinin hangi tekliften geldiğini konuşma başlamadan görür ve aynı soruları tekrar sormaz.'] },
      { heading: 'Hangi metrikler izlenmeli?', paragraphs: ['İlk yanıt süresi, insan devrine kadar geçen süre, nitelikli talep oranı, teklif oluşturma, satışa dönüşüm ve yanıtsız kalan konuşmalar düzenli izlenmelidir. Mesaj sayısı tek başına başarı ölçütü değildir.'] },
    ], relatedService: { label: 'WhatsApp satış sistemleri hizmetini inceleyin', href: '/whatsapp-satis/' },
  },
];

export function getArticle(slug: string): BlogArticle {
  const article = articles.find((item) => item.slug === slug);
  if (!article) throw new Error(`Blog article not found: ${slug}`);
  return article;
}
