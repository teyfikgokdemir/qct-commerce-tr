export interface AzBlogSection { heading: string; paragraphs: string[]; items?: string[]; }
export interface AzBlogPost {
  slug: string; trSlug: string; title: string; description: string; intro: string;
  summary: string[]; sections: AzBlogSection[]; relatedLabel: string; relatedHref: string;
  published: string; modified: string; sources?: {label:string;href:string}[];
}
export const azBlogPosts: AzBlogPost[] = [
  {
    "slug": "turkiye-kvkk-e-ticaret-form-cerez-ai-2027",
    "trSlug": "kvkk-e-ticaret-form-cerez-yapay-zeka-2027",
    "title": "2027 KVKK bələdçisi: E-ticarət, formalar, çərəzlər və AI",
    "description": "Türkiyədə KVKK üzrə veb forma, məlumatlandırma, razılıq, çərəz, VERBİS, AI və fərdi məlumatların xaricə ötürülməsini yoxlayın.",
    "intro": "Elektron ticarət mağazası və ya korporativ veb-sayt yalnız məhsul və xidmət təqdim etmir. Əlaqə, ödəniş, müştəri dəstəyi və analitika proseslərində fərdi məlumatların işlənməsi mümkündür. 2027-ci ildə əsas məsələ hər vasitənin hansı məlumatı hansı məqsədlə işlədiyini və şirkətin bu prosesi necə nəzarətdə saxladığını müəyyənləşdirməkdir.",
    "summary": [
      "Məlumatlandırmanı açıq razılıqdan ayırın; hər prosesin hüquqi əsasını müəyyənləşdirin.",
      "Ehtiyac olmayan məlumatları toplamayın, razılıq tələb edən çərəzləri əvvəlcədən işə salmayın.",
      "VERBİS öhdəliyini hər şirkət üzrə ayrıca qiymətləndirin.",
      "AI dəstəyi və xaricə ötürülmə şərtlərini işə salmazdan əvvəl yoxlayın."
    ],
    "sections": [
      {
        "heading": "1. Məlumatlandırma və açıq razılıq eyni deyil",
        "paragraphs": [
          "Türkiyənin 6698 saylı Qanununa əsasən məlumat toplanarkən məlumat məsulu öz kimliyini, işləmə məqsədlərini, mümkün alıcıları və ötürülmə məqsədlərini, məlumatın toplanma üsulunu, hüquqi əsasını və şəxsin hüquqlarını aydın izah etməlidir. Ümumi məxfilik siyasəti hər fəaliyyətin məlumatlandırma öhdəliyini avtomatik yerinə yetirmir.",
          "18 fevral 2026 tarixli 2026/347 prinsip qərarı məlumatlandırmanın və açıq razılığın ayrı hazırlanmasını nəzərdə tutur. Hər fəaliyyət üçün açıq razılıq məcburi deyil. Müqavilənin bağlanması və ya icrası üçün həqiqətən zəruri işləmə kimi başqa hüquqi əsas mövcuddursa, bu əsas qiymətləndirilməli və müştəri könüllü marketinq razılığına məcbur edilməməlidir."
        ]
      },
      {
        "heading": "2. Əlaqə, təklif və sifariş formalarını sadələşdirin",
        "paragraphs": [
          "Təklif istəyən şəxsdən yalnız cavab üçün zəruri məlumatları soruşun. Sifariş və çatdırılma üçün lazım olan sahələri reklam və kampaniya abunəliyi kimi əlavə məqsədlərdən ayırın. Məlumatlandırma mətni məlumat toplanmazdan əvvəl və ya toplama zamanı asanlıqla əlçatan olsun; oxuma təsdiqini açıq razılıq kimi təqdim etməyin.",
          "Açıq razılıq tələb olunursa, ayrıca, konkret məqsədə yönəlmiş, məlumatlı və sərbəst seçim təqdim edin. Əvvəlcədən işarələnmiş xanalardan, fərqli məqsədlərin tək razılıqda birləşdirilməsindən və xidməti zərurətsiz icazəyə bağlamaqdan çəkinin. Saxlama müddətini məqsədə və hüquqi öhdəliklərə uyğun təyin edin."
        ]
      },
      {
        "heading": "3. Yalnız çərəz bannerini deyil, real məlumat axınını yoxlayın",
        "paragraphs": [
          "Səbət, sessiya təhlükəsizliyi və ya açıq şəkildə tələb edilən xidmət üçün həqiqətən zəruri çərəzlər ayrıca qiymətləndirilir. Reklam, performans və analitika kimi seçimli çərəzlər üçün başqa etibarlı işləmə şərti yoxdursa, açıq razılığa əsaslanan opt-in tətbiq edin və ziyarətçinin seçimindən əvvəl həmin texnologiyaları işə salmayın.",
          "Qəbul, imtina və seçimlərin dəyişdirilməsi üsullarının asan tapılan və bənzər görünürlükdə olmasını təmin edin. Təmiz brauzer profilində razılıqdan əvvəl, imtina, qəbul və razılığın geri götürülməsi hallarında çərəzləri, yaddaşı və şəbəkə sorğularını yoxlayın. Çərəzsiz xidmət avtomatik olaraq fərdi məlumat işlənmədiyi demək deyil."
        ]
      },
      {
        "heading": "4. VERBİS qeydiyyat öhdəliyi şirkətə görə dəyişir",
        "paragraphs": [
          "2025/1572 saylı qərar və tətbiq elanındakı ümumi istisna əsas fəaliyyəti xüsusi kateqoriyalı fərdi məlumatların işlənməsi olmayan, illik işçi sayı 50-dən az və illik maliyyə balansının cəmi 100 milyon Türkiyə lirəsindən az olan məlumat məsullarına şamil edilir. Əsas fəaliyyəti xüsusi kateqoriyalı məlumatların işlənməsi olanlar üçün fərqli hədlər və başqa istisnalar mövcud ola bilər.",
          "Müəssisənin mühasibat üsulunu, tamamlanmış maliyyə ilini, fəaliyyətini və istisna meyarlarını mühasib və hüquq məsləhətçisi ilə yoxlayın. Reyestr qeydiyyatından azad olmaq məlumatların qorunması üzrə digər öhdəlikləri ləğv etmir."
        ]
      },
      {
        "heading": "5. Süni intellekt və xaricə ötürülməni birlikdə qiymətləndirin",
        "paragraphs": [
          "Canlı dəstək botları, CRM, analitika və xarici AI API-ləri istifadə ediləndə əlaqə məlumatları, söhbət məzmunu və texniki identifikatorlar xidmət təminatçılarına ötürülə bilər. Həqiqətən göndərilən məlumatları, işləmə və giriş ölkələrini, alt-işləyənləri, saxlama, silinmə və model inkişafı şərtlərini sənədləşdirin. Testlərdə real müştəri məlumatı deyil, sintetik məlumatlardan istifadə edin və gərəksiz identifikatorları göndərməyin.",
          "Fərdi məlumat xaricə ötürülürsə, Qanunun 9-cu maddəsindəki cari mexanizmləri ayrıca qiymətləndirin. Adekvatlıq qərarı, tətbiq olunan müvafiq təminatlar və məhdud təsadüfi ötürülmə istisnaları fərqlidir. Türkiyə KVKK standart müqaviləsi seçilərsə, imzadan sonra beş iş günü ərzində Quruma bildiriş verilməlidir. AB standart müqaviləsi və ya çərəz razılığı təkbaşına Türkiyə üçün etibarlı təminat yaratmır."
        ]
      },
      {
        "heading": "6. Yayımdan əvvəl texniki yoxlama siyahısı",
        "paragraphs": [
          "Forma sahələri və məlumat axınlarını inventarlaşdırın; məqsəd, hüquqi əsas, alıcılar, saxlama və silinmə planını qeyd edin. Razılıq tələb edən çərəz və SDK-ları standart olaraq bağlı saxlayın. Giriş səlahiyyətlərini məhdudlaşdırın, təhlükəsiz əlaqəni və xəta zamanı fərdi məlumatların sızmamasını test edin. Seçim dəyişikliklərinin və silinmənin sübutunu saxlayın.",
          "Cərimələr konkret pozuntu növü və şərtlərindən asılıdır; sosial mediada göstərilən maksimum məbləğ hər şirkət üçün avtomatik cərimə deyil. Bu məqalə texniki planlama və ümumi məlumat üçündür, hüquqi məsləhət və ya uyğunluq zəmanəti deyil. Şirkətə məxsus hüquqi mətnləri, ötürülmə mexanizmini və qeydiyyat öhdəliyini mütəxəssislə qiymətləndirin."
        ]
      }
    ],
    "sources": [
      {
        "label": "KVKK — 18 fevral 2026 tarixli 2026/347 prinsip qərarı",
        "href": "https://www.kvkk.gov.tr/Icerik/8710/veri-sorumlulari-tarafindan-acik-riza-ve-aydinlatma-metinlerinin-ayri-ayri-duzenlenmesi-gerektigi-hakkinda-kisisel-verileri-koruma-kurulunun-18-02-2026-tarihli-ve-2026-347-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — Məlumatlandırma öhdəliyi haqqında təbliğ",
        "href": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig"
      },
      {
        "label": "KVKK — Çərəzlər haqqında 2022/1358 qərarının xülasəsi",
        "href": "https://www.kvkk.gov.tr/Icerik/7595/2022-1358"
      },
      {
        "label": "KVKK — VERBİS istisnalarının tətbiqi",
        "href": "https://www.kvkk.gov.tr/Icerik/8577/kisisel-verileri-koruma-kurulunun-04-09-2025-tarihli-ve-2025-1572-sayili-kararinin-uygulama-esaslarina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — Fərdi məlumatların xaricə ötürülməsi",
        "href": "https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim"
      },
      {
        "label": "KVKK — Generativ AI və fərdi məlumatların qorunması bələdçisi",
        "href": "https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda"
      },
      {
        "label": "KVKK — Standart müqavilənin bildirilməsi haqqında elan",
        "href": "https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu"
      }
    ],
    "relatedLabel": "AI avtomatlaşdırma və nəzarətli rəqəmsal iş proseslərini araşdırın",
    "relatedHref": "/az/ai-avtomatlasdirma/",
    "published": "2027-01-02",
    "modified": "2027-01-02"
  },
  {
    "slug": "search-console-ai-gorunurluk-olcme-2027",
    "title": "Search Console-da AI görünürlüyü: 2027 bələdçisi",
    "description": "Google Search Console ilə AI Overviews və AI Mode görünürlüyünü ölçün, dövrləri müqayisə edin və satış nəticələrini izləyin.",
    "intro": "Süni intellektlə dəstəklənən axtarış SEO hesabatlarının əhatə dairəsini dəyişir. Google 1 dekabr 2026-cı ildə Search Console-da generativ AI hesabatlarına yeni ölçmələr əlavə etdi. Elektron ticarətdə önəmli olan yalnız görünmək deyil, doğru müştəriyə çatmaq və ziyarətləri sifarişə çevirməkdir.",
    "summary": [
      "AI axtarış görünürlüyünü ayrıca hesabatlarda ölçün.",
      "28 günlük eyni müddətli dövrləri müqayisə edin.",
      "Səhifə, sorğu qrupu və göstərilmə payını birlikdə qiymətləndirin.",
      "Klik, ziyarət və satış göstəricilərini ayrıca izləyin."
    ],
    "sections": [
      {
        "heading": "Yeni məlumatlar nə göstərir?",
        "paragraphs": [
          "Google əvvəl göstərilmə göstəricisinə əsaslanan AI hesabatlarına klik və orta klikləmə faizini əlavə edib. AI sorğu qrupları və göstərilmə payı isə mərhələli təqdim olunur. Qruplar bənzər axtarış niyyətlərini birləşdirir, fərdi şəxsi sorğuları göstərmir.",
          "Göstərilmə payı, müvafiq sorğu qrupundakı generativ cavabların sizin saytınıza keçid daxil edilən hissəsini göstərir. Bu imkan varsa mövzu müqayisəsində faydalıdır, lakin ümumi bazar payı və ya axtarış mövqeyi deyil."
        ]
      },
      {
        "heading": "28 günlük ilkin ölçmə aparın",
        "paragraphs": [
          "Son 28 günün göstərilmə, klik və CTR göstəricilərini qeyd edin. Əvvəlki eyni uzunluqlu dövrlə müqayisə edin, kampaniyaları, mövsümi dəyişiklikləri və sayt yeniliklərini nəzərə alın. Yeni AI bölmələri hesabınızda görünmürsə, mövcud hesabatlardan istifadə edin.",
          "Brend adı olan və olmayan məhsul sorğularını ayrıca izləyin. Əhatə dairəsi fərqli hesabatların göstəricilərini bir-birindən birbaşa çıxmayın. Doğrulanmış sosial və video profilləri üçün yeni hesabatlar varsa, onları ayrıca qiymətləndirin."
        ]
      },
      {
        "heading": "Məhsul və kateqoriya səhifələrini ayırın",
        "paragraphs": [
          "Məhsul səhifəsi alış niyyətinə, kateqoriya və bələdçilər isə araşdırma və müqayisəyə xidmət edir. Səhifə növünə görə təhlil görünürlüyün harada yaxşılaşdığını göstərir.",
          "Stok, qiymət, məhsul xüsusiyyətləri və çatdırılma məlumatları aktual olsun. Yalnız axtarış sistemi üçün deyil, müştərinin real suallarını cavablandıran məzmun hazırlayın."
        ]
      },
      {
        "heading": "Klikləri satış nəticələri ilə əlaqələndirin",
        "paragraphs": [
          "Daha çox göstərilmə avtomatik daha çox ziyarət və sifariş demək deyil. Klik, sessiya, səbətə əlavə etmə və alış göstəricilərini birlikdə qiymətləndirin.",
          "Analytics və Search Console məlumatlarının əhatəsi fərqli ola bilər. Kanal, cihaz və səhifə üzrə təhlil edin. AI təsirini dəqiq müəyyənləşdirə bilmədiyiniz halları hesabatda göstərin."
        ]
      },
      {
        "heading": "Davamlı təkmilləşdirmə sistemi qurun",
        "paragraphs": [
          "Saytın taranma imkanlarını, mobil sürətini, orijinal məhsul məlumatlarını və cavabların keyfiyyətini yoxlayın. İlk növbədə görünən, amma nisbətən az klik alan səhifələrə diqqət yetirin.",
          "Dəyişiklikləri qeyd edin və növbəti 28 günlük dövrdə yenidən ölçün. Axtarışda görünmə və satış artımına zəmanət yoxdur; ardıcıl ölçmə resursları daha düzgün yönəltməyə kömək edir."
        ]
      }
    ],
    "relatedLabel": "SEO, GEO, AEO və AIO görünürlük xidmətlərini araşdırın",
    "relatedHref": "/az/seo-geo/",
    "sources": [
      {
        "label": "Google Search Central — 1 dekabr 2026 Search Console yenilikləri",
        "href": "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
      },
      {
        "label": "Google Search Central — AI optimallaşdırma bələdçisi",
        "href": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "trSlug": "search-console-ai-gorunurluk-olcumu-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "ai-alis-veris-agentlerine-hazir-magaza-2027",
    "title": "2027-də AI alış-veriş agentlərinə hazır mağaza",
    "description": "Dəqiq məhsul kataloqu, stok, çatdırılma, qaytarma və kanal uyğunluğu ilə onlayn mağazanızı AI dəstəkli alış-verişə hazırlayın.",
    "intro": "Süni intellekt vasitəsilə məhsul araşdırması klassik axtarış və kateqoriya baxışına yeni alternativ yaradır. Shopify-ın 2026-cı ilin payızında açıqladığı yeniliklər məhsul kəşfindən alış-veriş təcrübəsinə keçidi göstərir. İlk addım müştərilər və platformalar üçün etibarlı məhsul məlumatı hazırlamaqdır.",
    "summary": [
      "Məhsul kəşfi ilə ödənişi ayırın.",
      "Məhsul kataloqunu standartlaşdırın.",
      "Hər ölkə və kanalın uyğunluğunu yoxlayın.",
      "Stok, sifariş və qaytarmaları ölçün."
    ],
    "sections": [
      {
        "heading": "Məhsul kəşfi ödəniş demək deyil",
        "paragraphs": [
          "Süni intellekt aləti məhsul tövsiyə edə, müştərini mağazaya yönləndirə və dəstəklənən kanallarda alış-verişi tamamlamağa kömək edə bilər. Bütün platformalar eyni funksiyaları təqdim etmir.",
          "Kataloqda yer almaq hər AI cavabında görünmək demək deyil. Əvvəlcə hansı bazarlarda hansı məhsulların tapıla və alına bildiyini müəyyənləşdirin."
        ]
      },
      {
        "heading": "Etibarlı məhsul kataloqu",
        "paragraphs": [
          "Aydın məhsul adları, düzgün kateqoriyalar, variant xüsusiyyətləri, keyfiyyətli şəkillər, qiymət, stok və çatdırılma məlumatlarını aktual saxlayın. Rəng və ölçüləri dəqiq müəyyənləşdirin.",
          "Brend, SKU və mövcud olduqda həqiqi GTIN identifikatorlarından ardıcıl istifadə edin. Məhsulun real xüsusiyyətlərini və istifadə şərtlərini izah edin, təsdiqlənməmiş iddialardan çəkinin."
        ]
      },
      {
        "heading": "Kanal uyğunluğunu yoxlayın",
        "paragraphs": [
          "Shopify Agentic Storefronts kanallarının tələbləri fərqlidir. 27 dekabr 2026 tarixinə Google AI Mode və Gemini üzərindən Shopify ödənişi ABŞ, Kanada və ya Avstraliyaya satış edən uyğun mağazalar üçün mərhələli təqdim olunur. Mağaza başqa ölkədə yerləşə bilər; hədəf bazar və digər şərtlər vacibdir.",
          "Merchant Center bağlantısını və məhsul uyğunluğunu yoxlayın. Türkiyə və Azərbaycandakı müştərilərin eyni ödəniş imkanına malik olduğunu düşünməyin. Yalnız B2B, yalnız abunə və bəzi digər məhsullar bu kanalda dəstəklənməyə bilər."
        ]
      },
      {
        "heading": "Çatdırılma və satışdan sonrakı xidmət",
        "paragraphs": [
          "Aktual çatdırılma, qaytarma və müştəri xidməti qaydaları düzgün alış qərarını asanlaşdırır. Hər hədəf bazar üçün valyuta və çatdırılma şərtləri aydın olsun.",
          "Topdansatış qiymətləri gizlədilən B2B mağazalarının kataloq dərcetmə parametrlərini xüsusilə diqqətlə yoxlayın. Pərakəndə və topdansatış qiymətlərinin, həmçinin giriş qaydalarının qarışmasının qarşısını alın."
        ]
      },
      {
        "heading": "Kiçik kataloqla başlayın və ölçün",
        "paragraphs": [
          "Stoku etibarlı və xüsusiyyətləri aydın olan kiçik məhsul qrupunu seçin. Məhsul səhifələrinin, kataloqun və satış kanallarının eyni qiymət və mövcudluq məlumatını göstərdiyini yoxlayın.",
          "Görünürlük, ziyarət, sifariş və qaytarma məlumatlarını müntəzəm təhlil edin. Hər kanalın ölçmə məhdudiyyətlərini nəzərə alın; AI kanalına qoşulmaq satışa və ya tövsiyəyə zəmanət vermir."
        ]
      }
    ],
    "relatedLabel": "Shopify mağaza qurulması və e-ticarət inteqrasiyalarını araşdırın",
    "relatedHref": "/az/shopify-magaza-qurulmasi/",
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
        "label": "Shopify — Google AI Mode və Gemini satış şərtləri",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google"
      }
    ],
    "trSlug": "ai-alisveris-ajanlarina-hazir-magaza-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "merchant-center-qiymet-stok-uygunsuzlugu-2027",
    "title": "Google Merchant Center qiymət və stok bələdçisi 2027",
    "description": "Onlayn mağaza, Merchant Center və strukturlaşdırılmış məlumat arasında qiymət, stok və məhsul variantı uyğunsuzluqlarını tapıb düzəldin.",
    "intro": "Məhsul onlayn mağazada satış üçün hazır olsa da, Merchant Center-də təsdiqlənməyə bilər. 2027-ci ilə hazırlaşarkən düzgün məhsul məlumatları reklam və axtarışda görünürlük üçün vacibdir. Problemin mənbəyini düzəltmək rədd edilən məhsulları əl ilə dəyişməkdən daha dayanıqlıdır.",
    "summary": [
      "Mağazadakı qiymət və stok göndərilən məlumatla uyğun olmalıdır.",
      "Rəng, ölçü və tutum variantlarını sabit məhsul kodları ilə əlaqələndirin.",
      "Kampaniyanın müddətini və valyutanı bütün sistemlərdə eyni saxlayın.",
      "Təsdiqlənən məhsul payını və uyğunsuzluqları həftəlik izləyin."
    ],
    "sections": [
      {
        "heading": "Qiymət uyğunsuzluğu niyə yaranır?",
        "paragraphs": [
          "Merchant Center göndərdiyiniz qiyməti məhsulun açılış səhifəsindəki qiymətlə müqayisə edir. Səhifənin ilkin qiyməti, strukturlaşdırılmış məlumat və göndərilən təklif fərqlidirsə məhsul rədd edilə bilər. Yanlış endirim tarixi və valyuta fərqləri də buna səbəb ola bilər.",
          "Problemli məhsulun kodunu, bildiriş vaxtını və variantını qeyd edin. Ayrı brauzer sessiyasında həmin variantı açaraq qiyməti, valyutanı, endirim şərtini və göndərilən məlumatı müqayisə edin. Dəyişiklikdən əvvəl səbəbi tapın."
        ]
      },
      {
        "heading": "Stok və variantları bir mənbədən idarə edin",
        "paragraphs": [
          "Stok məlumatı müştərinin ala bildiyi konkret variantı göstərməlidir. Bir ölçüsü tükənən, digər ölçüləri mövcud olan ayaqqabını ümumi və yanlış stok vəziyyəti ilə təqdim etməyin.",
          "Hər variantın sabit SKU-nu, düzgün məhsul keçidini, qiymət və stok məlumatını qoruyun. ProductGroup strukturlaşdırılmış məlumatı variantların eyni məhsul ailəsinə aid olduğunu izah edə bilər. Həqiqi GTIN varsa istifadə edin, uydurma kod yaratmayın."
        ]
      },
      {
        "heading": "Kampaniya və çoxvalyutalı satış nəzarəti",
        "paragraphs": [
          "Endirimin başlanğıc və bitmə tarixlərini, saat qurşağını və valyutanı mağazada və göndərilən məlumatlarda uyğunlaşdırın. Sayt EUR göstərirsə, lakin JSON-LD-də TRY qalırsa beynəlxalq satışlarda uyğunsuzluq yarana bilər.",
          "Çatdırılma və qaytarma şərtlərini hədəf ölkəyə uyğun, aydın təqdim edin. Müştəri məhsul səhifəsini açanda əvvəl gördüyü təklifin qüvvədə olub-olmadığını anlamalıdır. Ayrı tətbiqlər və cədvəllərdə qiymət yeniləmələrinin müxtəlif vaxtda aparılmasına yol verməyin."
        ]
      },
      {
        "heading": "Məhsul məlumatının müntəzəm yenilənməsi",
        "paragraphs": [
          "Qiymət və stok yeniliklərini uyğun inteqrasiya, planlı məlumat faylı və lazım olduqda Merchant API ilə göndərin. Avtomatik məhsul yeniləmələri müvəqqəti fərqləri azaltmağa kömək edə bilər, amma əsas məlumat mənbəyinin düzəldilməsini əvəz etmir.",
          "İlk addım olaraq beş problemli SKU seçin. Mağaza və göndərilən məlumatları düzəldin, sonra məhsulun yenidən yoxlanılmasını və cari statusunu izləyin. Problem həll edildikdən sonra lazım olduqda yoxlama tələb edin; təsdiqin dərhal gələcəyini düşünməyin."
        ]
      },
      {
        "heading": "2027 üçün həftəlik izləmə planı",
        "paragraphs": [
          "Ümumi məhsul sayı, təsdiqlənmiş məhsulların payı, qiymət və stok uyğunsuzluqlarının sayı, orta düzəliş müddəti kimi göstəriciləri qeyd edin. Rədd edilən məhsulları stok, kampaniya və ya valyuta səbəbinə görə qruplaşdırın.",
          "QCT Commerce məhsul səhifələrini və satış əməliyyatını vahid sistemdə qiymətləndirir. Dəqiq məlumat görünürlük və rahat alış üçün əsasdır; reklamda, axtarışda və AI cavablarında mütləq göstərilməyə zəmanət vermir."
        ]
      }
    ],
    "relatedLabel": "E-ticarət infrastrukturu və məhsul məlumatı inteqrasiyalarını araşdırın",
    "relatedHref": "/az/e-ticaret/",
    "sources": [
      {
        "label": "Google Merchant Center — Qiymət uyğunsuzluğu",
        "href": "https://support.google.com/merchants/answer/12159029?hl=en"
      },
      {
        "label": "Google Merchant Center — Stok uyğunsuzluğu",
        "href": "https://support.google.com/merchants/answer/12470049"
      },
      {
        "label": "Google Search Central — Məhsul variantları",
        "href": "https://developers.google.com/search/docs/appearance/structured-data/product-variants"
      }
    ],
    "trSlug": "merchant-center-fiyat-stok-uyumsuzlugu-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "turkiye-e-ticaret-2027-bazar-ve-kanal-strategiyasi",
    "title": "Türkiyədə e-ticarət 2027: məlumatlarla satış planı",
    "description": "Türkiyənin rəsmi 2025 e-ticarət göstəriciləri əsasında 2027 satış kanalları, büdcə, gəlirlilik, mobil ödəniş və kampaniya planı hazırlayın.",
    "intro": "2027-ci il üçün e-ticarət planı sadəcə böyümə şüarı deyil, ölçülə bilən büdcə və əməliyyat qərarı olmalıdır. Türkiyənin Ticarət Nazirliyi 12 may 2026-cı ildə 2025-ci ilin e-ticarət hesabatını yayımlayıb. Bu göstəricilər 2025-ci ilə aiddir; 2026-cı ilin faktiki nəticəsi və ya 2027-ci il proqnozu deyil.",
    "summary": [
      "2025-ci ildə ümumi e-ticarət həcmi 4,57 trilyon TL-ni, pərakəndə satış 2,46 trilyon TL-ni təşkil edib.",
      "Ümumi ticarətdə pay 19,3%, e-ticarətlə məşğul olan şirkətlərin sayı 634 611 olub.",
      "Nominal bazar artımı mağazanızın real gəlirinin mütləq yüksəlməsi demək deyil.",
      "2027 büdcəsini kanal üzrə gəlirlilik, dönüşüm, qaytarma və təkrar satışla planlaşdırın."
    ],
    "sections": [
      {
        "heading": "Rəsmi bazar məlumatları nəyi göstərir?",
        "paragraphs": [
          "Nazirliyin 2025-ci il nəticələrinə görə e-ticarət həcmi lirə ilə illik 52,2%, dollarla 28,9% artaraq 115,43 milyard dollara çatıb. Pərakəndə satış həcmi 2,46 trilyon TL, e-ticarətin ümumi ticarətdəki payı 19,3% olub.",
          "Bu göstəricilər nominal məbləğlər və bütöv bazar məlumatlarıdır. Şirkətinizin inkişafını satış sayı, hər sifarişdən qalan məbləğ, təkrar alış və müştəri qazanma xərci ilə ayrıca qiymətləndirin. Bazar artımı bütün məhsul kateqoriyalarında eyni tələbi göstərmir."
        ]
      },
      {
        "heading": "Pazaryeri və öz mağaza xərcləri",
        "paragraphs": [
          "Pazaryerləri müştəriyə çıxışı və əməliyyat prosesini asanlaşdıra bilər; lakin komissiya, kampaniya, çatdırılma və qaytarma xərcləri gəlirliliyə təsir edir. Öz mağazanızda qiymətə və müştəri təcrübəsinə daha birbaşa nəzarət edə bilərsiniz, amma reklam və texniki infrastruktur xərcləri də var.",
          "Hər məhsul üzrə satış qiymətindən malın dəyərini, komissiyanı, ödəniş, çatdırılma, qaytarma və reklam xərclərini çıxarın. Kanal üzrə sifarişdən qalan məbləği müqayisə edin. Ən yüksək dövriyyəsi olan kanal həmişə böyütmək üçün ən sərfəli kanal deyil."
        ]
      },
      {
        "heading": "Mobil alış və ödənişin ölçülməsi",
        "paragraphs": [
          "2025-ci il hesabatında kartla ödənişlərin payı 62,5% olub. Bu göstərici mobil məhsul səhifəsi, səbət və ödəniş prosesini sınaqdan keçirməyin vacibliyini göstərir, ancaq konkret mağazanın dönüşümünü müəyyən etmir.",
          "Səbətə əlavə etməni, ödənişə keçidi, uğurlu sifarişi və qaytarma payını ayrı izləyin. Həqiqi istifadəçi yolunda səhv mesajlarının, gözlənilməz çatdırılma qiymətinin, artıq form sahələrinin və gec açılan səhifələrin satışa mane olduğu nöqtələri müəyyənləşdirin."
        ]
      },
      {
        "heading": "Kampaniyanı stok və gəlirliliklə birgə planlaşdırın",
        "paragraphs": [
          "Nazirliyin məlumatına görə 2025-ci ilin noyabrında e-ticarət həcmi əvvəlki ilin eyni ayına nisbətən 41,5%, satılan məhsul və xidmət sayı isə 11,6% artıb. Bu fərq kampaniyanı yalnız dövriyyə artımı ilə qiymətləndirməyin kifayət olmadığını göstərir.",
          "Kampaniyadan əvvəl minimum gəlirlilik, hazır stok, geri qaytarma imkanı və çatdırılma tarixlərini müəyyənləşdirin. Gündəlik dövriyyədən başqa hər sifarişdən qalan məbləği, yeni müştəri qazanmağı və sonrakı alışların gəlirliliyini də izləyin."
        ]
      },
      {
        "heading": "2027-ci ilin ilk 90 günü",
        "paragraphs": [
          "Birinci ay cari kanalların xərc və dönüşüm cədvəlini hazırlayın. İkinci ay məhsul məlumatı, mobil ödəniş və axtarış görünürlüyündə ən böyük üç problemi aradan qaldırın. Üçüncü ay daha səmərəli kateqoriyalara büdcəni nəzarətlə yönəldin.",
          "QCT Commerce e-ticarət infrastrukturu, ölçmə və görünürlük işlərini bu prioritetlərlə əlaqələndirir. İşin həcmi hədəf bazar, məhsul və mövcud məlumatlardan asılıdır. Satış zəmanəti deyil, ölçülə bilən və yoxlana bilən plan qurmaq əsas məqsəddir."
        ]
      }
    ],
    "relatedLabel": "E-ticarət infrastrukturunuzu və kanal strategiyanızı planlaşdırın",
    "relatedHref": "/az/e-ticaret/",
    "sources": [
      {
        "label": "Türkiyə Ticarət Nazirliyi — 2025 e-ticarət hesabatı, 12 may 2026",
        "href": "https://ticaret.gov.tr/duyurular/turkiyede-e-ticaretin-gorunumu-raporu-yayinlandi-12-05-2026"
      }
    ],
    "trSlug": "turkiye-e-ticaret-2027-pazar-ve-kanal-stratejisi",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },


  {
    "slug":"dinamik-seo-2026-seo-geo-aeo-aio","trSlug":"dinamik-seo-2026-seo-geo-aeo-aio",
    "title":"Dinamik SEO 2026: SEO, GEO, AEO və AIO niyə birlikdə işləməlidir?",
    "description":"Search Console sorğuları, texniki sağlamlıq, məzmun boşluqları və AI görünürlüyü ilə aylıq inkişaf edən dinamik SEO modelini öyrənin.",
    "intro":"Axtarış görünürlüyü artıq birdəfəlik keyword optimallaşdırması deyil. Texniki SEO, real sorğu məlumatı, məzmun arxitekturası, structured data, GEO, AEO və AIO birlikdə idarə olunmalıdır.",
    "summary":["Dinamik SEO aylıq inkişaf dövrüdür.","SEO crawl və intent-i, GEO generativ kəşfi, AEO birbaşa cavabları, AIO isə entity və məzmun kontekstini gücləndirir.","Search Console növbəti optimallaşdırma prioritetini göstərir.","Yalnız yeni blog yazmaq kifayət deyil; kommersiya səhifələri də inkişaf etdirilməlidir."],
    "sections":[
      {"heading":"Dinamik SEO nədir?","paragraphs":["Texniki sağlamlıq, indeksləmə, real sorğular, daxili linklər, schema və dönüşüm siqnallarının mütəmadi yoxlanıb sayta yeni inkişafların tətbiq edilməsidir."]},
      {"heading":"SEO, GEO, AEO və AIO necə birləşir?","paragraphs":["SEO klassik axtarış əsasını, GEO generativ sistemlər üçün mənbə aydınlığını, AEO birbaşa cavab quruluşunu, AIO isə biznes və xidmət kontekstinin AI tərəfindən düzgün anlaşılmasını dəstəkləyir."]},
      {"heading":"Aylıq iş dövrü necə olmalıdır?","paragraphs":["Texniki yoxlama, Search Console analizi, prioritet səhifə optimallaşdırması, yeni məzmun, daxili linklər və kommersiya nəticələrinin ölçülməsi birlikdə işləməlidir."]},
      {"heading":"QCT Commerce modeli","paragraphs":["SEO Care texniki baxıma, Dinamik SEO sorğu və məzmun inkişafına, SEO Growth isə daha intensiv məzmun və landing page böyüməsinə fokuslanır."]}
    ],
    "relatedLabel":"Dinamik SEO, GEO, AEO və AIO xidmətinə baxın","relatedHref":"/az/seo-geo/","published":"2026-09-28","modified":"2026-09-28"
  },
  {
    "slug":"chatgpt-ads-2026-reklam","trSlug":"chatgpt-ads-2026-reklam-verme",
    "title":"ChatGPT Ads 2026: Ads Manager, CPC və Sponsored Agents nədir?",
    "description":"ChatGPT Ads, conversational intent, CPC modeli, Sponsored Agents və AI-native reklam üçün landing page strategiyasını öyrənin.",
    "intro":"ChatGPT Ads klassik keyword reklamından fərqli olaraq istifadəçinin qərar kontekstinə daha yaxın ola bilər. Buna görə reklam, təklif və landing page yalnız açar söz deyil, söhbət niyyəti əsasında qurulmalıdır.",
    "summary":["2026-da self-service Ads Manager CPM, CPC və uyğun hesablarda oCPC məqsədlərini dəstəkləyir.","Sponsored Agents hazırda seçilmiş reklamverənlərlə məhdud alpha mərhələsindədir və reklamdan sonra biznes sponsorlu söhbət təcrübəsinə keçid yarada bilər.","Kreativ mətn konkret fayda və uyğunluğu göstərməlidir.","Landing page sübut, scope, qiymət və aydın CTA ilə söhbəti davam etdirməlidir."],
    "sections":[
      {"heading":"ChatGPT Ads klassik reklamlardan nə ilə fərqlənir?","paragraphs":["İstifadəçi artıq problem, müqayisə və qərar kontekstini söhbətdə paylaşa bilər. Bu daha zəngin intent siqnalları yaradır."]},
      {"heading":"Ads Manager və CPC","paragraphs":["Self-service idarəetmə CPM, CPC və uyğun hesablarda oCPC məqsədləri ilə kampaniyanı daha çevik edir, lakin əsas ölçü klikdən çox keyfiyyətli sorğu və satış nəticəsi olmalıdır."]},
      {"heading":"Sponsored Agents nədir?","paragraphs":["Sponsored Agents hazırda seçilmiş reklamverənlərlə məhdud alpha mərhələsindədir; giriş olduqda reklamla başlayan maraq biznes sponsorlu conversational agent təcrübəsinə davam edə bilər və bu, discovery ilə conversion arasında yeni mərhələ yaradır."]},
      {"heading":"Landing page necə hazırlanmalıdır?","paragraphs":["Səhifə reklamı təkrar etməməli, istifadəçinin qərarını sübut, scope, qiymət və növbəti addımla irəli aparmalıdır. SEO, GEO, AEO və AIO aydınlığı paid acquisition-a da dəstək verir."]},
      {"heading":"Mövcudluq və uyğunluq qeydi","paragraphs":["ChatGPT Ads və Sponsored Agents bütün bazarlarda və bütün reklamverənlər üçün eyni şəkildə açıq deyil. Kampaniya planlamadan əvvəl Ads Manager uyğunluğu, mövcud formatlar və reklam siyasətləri cari hesab və ölkə üzrə yoxlanmalıdır."]}
    ],
    "relatedLabel":"AI-native reklam və landing page yanaşmasına baxın","relatedHref":"/az/meta-reklamlari/","published":"2026-09-28","modified":"2026-09-28"
  },
  {
    "slug":"oai-searchbot-chatgpt-search-2026","trSlug":"oai-searchbot-chatgpt-search-gorunurlugu-2026",
    "title":"OAI-SearchBot və ChatGPT Search görünürlüyü 2026",
    "description":"robots.txt, OAI-SearchBot, canonical, CDN/firewall və çoxdilli texniki siqnalları AI search görünürlüyü üçün yoxlayın.",
    "intro":"AI search-də mənbə olmaq üçün səhifə əvvəlcə texniki olaraq əlçatan olmalıdır. robots.txt, firewall, response code və canonical buna görə ilk nəzarət nöqtələridir.",
    "summary":["Search crawling və model training icazələri eyni anlayış deyil.","Vacib səhifələr robots, CDN və firewall tərəfindən səhvən bloklanmamalıdır.","Texniki giriş yalnız eligibility yaradır; görünürlük zəmanəti deyil.","Çoxdilli saytlarda hreflang, canonical və crawler access uyğun olmalıdır."],
    "sections":[
      {"heading":"Crawler səhifəyə çata bilir?","paragraphs":["Vacib URL-lər düzgün status kodu qaytarmalı, robots.txt tərəfindən bloklanmamalı və təhlükəsizlik qatlarından keçə bilməlidir."]},
      {"heading":"Search və training icazələrini ayırın","paragraphs":["Fərqli AI botları fərqli məqsədlər daşıya bilər; hamısını eyni qayda ilə idarə etmək doğru deyil."]},
      {"heading":"Texniki giriş niyə kifayət deyil?","paragraphs":["Aydın xidmət izahı, orijinal sübut, entity uyğunluğu, faydalı cavablar və daxili linklər məzmunun mənbə kimi dəyərini artırır."]},
      {"heading":"Çoxdilli struktur","paragraphs":["Dil URL-ləri, hreflang, canonical, sitemap və lokal məzmun bir-birini təsdiqləməlidir."]}
    ],
    "relatedLabel":"AI search texniki görünürlüyünü yoxlayın","relatedHref":"/az/seo-geo/","published":"2026-09-28","modified":"2026-09-28"
  },
  {
    "slug":"multimodal-axtaris-seo-2026","trSlug":"multimodal-arama-seo-2026-gorsel-ai",
    "title":"Multimodal axtarış SEO 2026: şəkillər, məhsul datası və AI kəşfi",
    "description":"Şəkil, alt text, surrounding copy, structured data və vizual sübutun multimodal axtarışda necə birlikdə işlədiyini öyrənin.",
    "intro":"Axtarış daha vizual olur. İstifadəçi mətn yazmaq əvəzinə foto və ya ekran görüntüsü ilə başlaya bilər; bu da şəkil konteksti və məhsul datasını daha vacib edir.",
    "summary":["Tək alt text vizual search strategiyası deyil.","Şəklin olduğu səhifədə məhsul və xidmət konteksti aydın olmalıdır.","E-commerce üçün orijinal şəkillər və doğru atributlar önəmlidir.","SEO, GEO, AEO və AIO vizual sübutu eyni entity kontekstinə bağlamalıdır."],
    "sections":[
      {"heading":"Multimodal axtarış nəyi dəyişir?","paragraphs":["Search sistemləri mətn, şəkil və konteksti birlikdə təhlil etdikcə vizual asset ilə səhifənin semantik məlumatı uyğun olmalıdır."]},
      {"heading":"E-commerce nə etməlidir?","paragraphs":["Orijinal məhsul şəkilləri, variant uyğunluğu, doğru atributlar, Product schema, aydın kateqoriya mətnləri və daxili linklər birlikdə işləməlidir."]},
      {"heading":"Xidmət biznesləri üçün","paragraphs":["Real layihə fotoşəkilləri, lokasiya konteksti və case study sübutları xidmətin nə olduğunu daha aydın göstərə bilər."]},
      {"heading":"Dinamik SEO ilə əlaqə","paragraphs":["Texniki giriş, structured data, birbaşa cavablar və vizual sübut eyni marka və xidmət kontekstini gücləndirdiyi üçün multimodal optimallaşdırma dinamik SEO sisteminə daxildir."]}
    ],
    "relatedLabel":"Dinamik SEO və AI görünürlüyünə baxın","relatedHref":"/az/seo-geo/","published":"2026-09-28","modified":"2026-09-28"
  },

  {
    "slug": "pazaryeri-komissiya-dereceleri-2026",
    "trSlug": "pazaryeri-komisyon-oranlari-2026",
    "title": "Türkiyədə pazaryeri komissiyaları 2026: real marjanı necə hesablamaq olar?",
    "description": "Trendyol, Hepsiburada, Amazon Türkiyə, n11, Pazarama və ÇiçekSepeti satışlarında komissiya, reklam, logistika və qaytarma xərclərini birlikdə hesablayın.",
    "intro": "Pazaryerində yüksək satış dövriyyəsi avtomatik olaraq yüksək mənfəət demək deyil. Komissiya, xidmət haqları, kampaniya endirimi, reklam, çatdırılma və qaytarma xərcləri eyni sifarişdə toplandıqda real marja sürətlə darala bilər.",
    "summary": [
      "Tək komissiya faizinə deyil, sifariş üzrə ümumi xərcə baxın.",
      "Cari faizləri kateqoriya və kampaniyaya görə satıcı panelində yoxlayın.",
      "Reklam, logistika və qaytarma payını SKU səviyyəsində hesablayın.",
      "Öz e-ticarət saytınızı pazaryerinə alternativ yox, tamamlayıcı kanal kimi qiymətləndirin.",
      "Qərarı dövriyyə ilə deyil, sifariş başına töhfə marjası ilə verin."
    ],
    "sections": [
      {
        "heading": "2026-da pazaryeri marjası niyə daha vacibdir?",
        "paragraphs": [
          "E-ticarət böyüdükcə qiymət, kampaniya və reklam rəqabəti də artır. Azərbaycan şirkəti Türkiyə bazarında satış edirsə, yalnız görünən komissiya faizinə baxmaq əvəzinə eyni sifariş üzrə bütün dəyişən xərcləri bir cədvəldə toplamalıdır."
        ]
      },
      {
        "heading": "Trendyol və Hepsiburada: cari satıcı şərtlərini əsas götürün",
        "paragraphs": [
          "Komissiya və əlavə kommersiya şərtləri kateqoriya, kampaniya və satıcı müqaviləsinə görə dəyişə bilər. Buna görə internetdə köhnə bir faiz siyahısını deyil, məhsulun yerləşdiyi gün satıcı panelində görünən cari şərtləri əsas götürün."
        ]
      },
      {
        "heading": "Amazon Türkiyə komissiyalarını necə qiymətləndirmək olar?",
        "paragraphs": [
          "Amazon Türkiyədə satış komissiyası kateqoriyaya görə dəyişir və logistika modeli, proqram və saxlama xərcləri əlavə ola bilər. Müqayisəni eyni məhsul üçün komissiya, fulfillment, reklam və ödəniş vaxtını birlikdə nəzərə alaraq aparın."
        ]
      },
      {
        "heading": "n11-də komissiya və xidmət haqları",
        "paragraphs": [
          "n11-də kateqoriya komissiyasından başqa marketinq və pazaryeri xidmət haqları tətbiq oluna bilər. Görünən komissiya faizi buna görə sifarişdən faktiki çıxılan ümumi məbləği tam ifadə etməyə bilər."
        ]
      },
      {
        "heading": "Pazarama və ÇiçekSepeti üçün nəyə baxmaq lazımdır?",
        "paragraphs": [
          "Bu kanallarda da kateqoriya, kampaniya, logistika və satıcı şərtləri dəyişə bilər. Xüsusilə aşağı qiymətli məhsullarda sabit əməliyyat xərclərinin marjaya faizlə təsiri daha yüksək olur."
        ]
      },
      {
        "heading": "Sifariş üzrə töhfə marjası necə hesablanır?",
        "paragraphs": [
          "Praktik yanaşma: satış gəlirindən məhsul maya dəyərini, pazaryeri kəsintilərini, logistikanı, reklam payını, gözlənilən qaytarma/imtina payını və sifarişə bağlı digər xərcləri çıxın. Qalan məbləğ sabit xərclər və vergilərdən əvvəl sifariş töhfəsini göstərir."
        ]
      },
      {
        "heading": "Pazaryerini tərk edib yalnız öz saytınıza keçmək lazımdırmı?",
        "paragraphs": [
          "Adətən tam keçid lazım deyil. Pazaryeri hazır tələb və kəşf təmin edir; öz mağazanız isə marka təcrübəsi, müştəri əlaqəsi, SEO, AI görünürlüyü və marja üzərində daha çox nəzarət verir. Hibrid kanal modeli çox vaxt daha dayanıqlıdır."
        ]
      },
      {
        "heading": "Cari məlumatları haradan yoxlamaq lazımdır?",
        "paragraphs": [
          "Son qərarı platformaların rəsmi satıcı mərkəzləri və öz hesabınızdakı cari kommersiya şərtləri ilə verin. Komissiya və xidmət haqları dəyişə bildiyi üçün bu məlumatları dövri olaraq yenidən yoxlamaq lazımdır."
        ]
      }
    ],
    "relatedLabel": "E-ticarət və kanal strategiyasına baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-22",
    "modified": "2026-09-28"
  },
  {
    "slug": "ikas-qiymetleri-2026",
    "trSlug": "ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri",
    "title": "ikas qiymətləri 2026: paket, qurulum, tema, SEO və əlavə xərclər",
    "description": "ikas layihəsində platforma lisenziyası, peşəkar qurulum, tema, məhsul girişi, SEO, inteqrasiya və üçüncü tərəf xərclərini ayrı planlayın.",
    "intro": "“ikas nə qədərdir?” sualının tək rəqəmli cavabı yoxdur. Platforma lisenziyası ilə mağazanın satışa hazır vəziyyətə gətirilməsi fərqli xərc qruplarıdır.",
    "summary": [
      "Platforma paketini xidmət haqqından ayırın.",
      "Tema, məhsul girişi və miqrasiya əhatəsini əvvəlcədən yazın.",
      "SEO-nu sadəcə paneldəki sahələri doldurmaq kimi qəbul etməyin.",
      "Ən az 12 aylıq ümumi sahibolma xərcini müqayisə edin."
    ],
    "sections": [
      {
        "heading": "ikas qiyməti niyə tək rəqəm deyil?",
        "paragraphs": [
          "Layihədə platforma paketi, professional qurulum, tema işi, məhsul məlumatının hazırlanması, miqrasiya, analitika və inteqrasiyalar ayrı iş yükü yaradır. Təklifdə bunların hansının daxil olduğunu açıq göstərmək lazımdır."
        ]
      },
      {
        "heading": "Peşəkar ikas mağaza qurulması",
        "paragraphs": [
          "Yaxşı qurulum yalnız hesab açmaq deyil. Kateqoriya və menyu, mobil görünüş, məhsul səhifəsi, ödəniş və çatdırılma axını, analitika və əsas texniki SEO canlıya çıxmazdan əvvəl birlikdə yoxlanmalıdır."
        ]
      },
      {
        "heading": "Tema, məhsullar və miqrasiya",
        "paragraphs": [
          "Xüsusi tema düzəlişləri, məhsul girişi, CSV təmizliyi, kateqoriya uyğunlaşdırması, şəkil optimallaşdırması və köhnə URL-lərin yönləndirilməsi layihənin əhatəsini və qiymətini dəyişir."
        ]
      },
      {
        "heading": "SEO və ümumi sahibolma xərci",
        "paragraphs": [
          "Peşəkar SEO indeksləmə, arxitektura, axtarış niyyəti, schema, daxili linklər və Search Console nəzarətini əhatə edə bilər. Platformanı müqayisə edərkən yalnız aylıq lisenziyaya yox, 12 aylıq ümumi əməliyyat xərcinə baxın."
        ]
      }
    ],
    "relatedLabel": "ikas mağaza qurulmasına baxın",
    "relatedHref": "/az/ikas-magaza-qurulmasi/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "saytim-google-da-niye-gorunmur",
    "trSlug": "web-sitem-google-da-neden-cikmiyor",
    "title": "Saytım Google-da niyə görünmür? 2026 yoxlama siyahısı",
    "description": "İndeksləmə, Search Console, robots, canonical, məzmun keyfiyyəti, daxili linklər və şirkət siqnallarını yoxlayın.",
    "intro": "Saytın Google-da görünməməsi bir səbəbdən baş vermir. İndeksləmə, canonical/noindex səhvləri, zəif məzmun, daxili link çatışmazlığı və qeyri-müəyyən şirkət məlumatları eyni anda təsir göstərə bilər.",
    "summary": [
      "Səhifənin indeksdə olub-olmadığını yoxlayın.",
      "Robots, noindex, canonical və sitemap səhvlərini aradan qaldırın.",
      "Search Console-u URL səviyyəsində analiz edin.",
      "Səhifənin real axtarış niyyətinə birbaşa cavab verdiyinə əmin olun."
    ],
    "sections": [
      {
        "heading": "Google səhifəni görə bilir?",
        "paragraphs": [
          "URL Inspection, HTTP statusu, sitemap, robots.txt və daxili linklərdən başlayın. İndekslənməyən səhifədə kontent və backlink işi etmədən əvvəl texniki girişi düzəltmək lazımdır."
        ]
      },
      {
        "heading": "Canonical və URL quruluşu düzgündür?",
        "paragraphs": [
          "Dublikat URL-lər, parametrli səhifələr və səhv canonical etiketi Google-a hansı səhifənin əsas olduğunu qeyri-müəyyən göstərə bilər. Hər indekslənən səhifə üçün aydın self-canonical quruluş saxlayın."
        ]
      },
      {
        "heading": "Səhifə sorğuya həqiqətən cavab verir?",
        "paragraphs": [
          "Başlıqda açar söz yazmaq kifayət deyil. İstifadəçinin nə öyrənmək və ya nə almaq istədiyini anlayıb cavabı səhifənin əvvəlində aydın şəkildə vermək lazımdır."
        ]
      },
      {
        "heading": "Marka və yerli siqnallar ardıcıldır?",
        "paragraphs": [
          "Şirkət adı, xidmətlər, əlaqə məlumatı, xidmət bölgəsi, sosial profillər və strukturlaşdırılmış məlumat bir-biri ilə ziddiyyət təşkil etməməlidir. Azərbaycan şirkəti Türkiyə və ya başqa bazara çıxırsa, bazar və dil siqnalları da ayrıca aydın olmalıdır."
        ]
      },
      {
        "heading": "Praktik indeksləmə və sıralama iş axını",
        "paragraphs": [
          "Yoxlamaya bütün saytdan deyil, konkret URL-dən başlayın. Səhifənin 200 cavabı verdiyini, robots və noindex ilə bloklanmadığını, düzgün canonical göstərdiyini, XML sitemap-da olduğunu və daxili linklərlə əlçatan qaldığını təsdiqləyin. Sonra Search Console URL Inspection ilə kəşf/indeksləmə problemini sıralama problemindən ayırın. İndekslənmiş, amma az impression alan səhifə ilə Google-ın indeksə seçmədiyi səhifə üçün eyni həll tətbiq olunmamalıdır.",
          "Texniki yoxlamadan sonra səhifəni hədəf axtarış niyyəti ilə müqayisə edin. Title, H1, ilk cavab, sübutlar, daxili linklər və strukturlaşdırılmış məlumat eyni mövzunu dəstəkləməlidir. Eyni sorğu üçün çox oxşar səhifələr yaratmayın. Bir neçə URL eyni niyyətə rəqabət aparırsa yeni məzmun əlavə etməzdən əvvəl onları birləşdirin və ya fərqləndirin."
        ]
      }
    ],
    "relatedLabel": "SEO, GEO, AEO və AIO xidmətinə baxın",
    "relatedHref": "/az/seo-geo/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "chatgpt-de-sirketim-nece-gorunsun",
    "trSlug": "chatgpt-de-firmam-nasil-gorunur",
    "title": "Şirkətim ChatGPT və AI axtarışlarında necə görünsün?",
    "description": "ChatGPT, Gemini, Claude, Perplexity və AI axtarışında şirkətin daha aydın anlaşılması üçün entity, məzmun və mənbə siqnallarını gücləndirin.",
    "intro": "Şirkəti ChatGPT-də göstərən tək qeydiyyat forması və ya zəmanətli meta etiketi yoxdur. Məqsəd şirkətin kim olduğunu, nə etdiyini və hansı bazara xidmət göstərdiyini açıq və doğrulana bilən şəkildə təqdim etməkdir.",
    "summary": [
      "Şirkət və xidmət məlumatlarını bütün səhifələrdə ardıcıl saxlayın.",
      "Real müştəri suallarına birbaşa cavab verən məzmun yaradın.",
      "Schema görünən məzmunla uyğun olmalıdır.",
      "Marka və xidmət sorğularını, sitat və referral siqnallarını izləyin."
    ],
    "sections": [
      {
        "heading": "AI sistemi şirkəti necə anlaya bilər?",
        "paragraphs": [
          "Açıq veb səhifələri, axtarış nəticələri və digər etibarlı mənbələr şirkət haqqında kontekst yaradır. Sayt şirkətin adı, xidmətləri, bazarı, əlaqə yolu və real təcrübəsini bir-birini təsdiqləyən formada təqdim etməlidir."
        ]
      },
      {
        "heading": "GEO, AEO və AIO nə edir?",
        "paragraphs": [
          "GEO generativ sistemlərin konteksti anlamasına, AEO birbaşa cavab formatına, AIO isə daha geniş AI dəstəkli kəşf kanallarına fokuslanır. Bunlar klassik texniki SEO-nu əvəz etmir, onun üzərində işləyir."
        ]
      },
      {
        "heading": "Hansı səhifələr AI görünürlüyünü gücləndirir?",
        "paragraphs": [
          "Ətraflı xidmət səhifələri, qiymətlər, müqayisələr, FAQ, real iş nümunələri və aktual bələdçilər ümumi marketinq cümlələrindən daha faydalı kontekst yaradır."
        ]
      },
      {
        "heading": "Schema təkbaşına kifayətdirmi?",
        "paragraphs": [
          "Xeyr. Strukturlaşdırılmış məlumat görünən məzmunu təsvir edir; zəif, natamam və ya ziddiyyətli məzmunu kompensasiya edə bilməz. Xarici etibar siqnalları və ardıcıl marka məlumatı da vacibdir."
        ]
      },
      {
        "heading": "AI hiylələri yox, doğrulana bilən şirkət siqnalları qurun",
        "paragraphs": [
          "Şirkətin ChatGPT və ya başqa generativ sistemdə görünməsini zəmanət edən tək bir qeydiyyat formu yoxdur. Davamlı yanaşma şirkəti açıq vebdə asan doğrulana bilən etməkdir: hüquqi və ya kommersiya adını ardıcıl istifadə edin, xidmətləri aydın yazın, əlaqə məlumatını sabit saxlayın, ekspert səhifələri və real layihə sübutları yaradın, strukturlaşdırılmış məlumat və üçüncü tərəf istinadlarını bir-biri ilə uyğunlaşdırın.",
          "İrəliləyişi ölçülə bilən siqnallarla izləyin. Marka axtarışları, uzun quyruqlu qeyri-marka sorğuları, mövcud olduqda AI referral trafiki, əl ilə tapılan sitat və mention-lar, eləcə də bu trafikin yaratdığı sorğuların keyfiyyəti birlikdə qiymətləndirilməlidir. AI görünürlüyünü zəmanət verilən sıralama kimi deyil, axtarış və entity keyfiyyətinin davamı kimi idarə edin."
        ]
      }
    ],
    "relatedLabel": "AI görünürlüyü və GEO xidmətinə baxın",
    "relatedHref": "/az/seo-geo/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "veb-sayt-qiymetleri-2026",
    "trSlug": "web-sitesi-yaptirma-fiyatlari-2026",
    "title": "Veb sayt qiymətləri 2026: layihənin qiymətini nə dəyişir?",
    "description": "Korporativ sayt, e-ticarət və yenilənmə layihələrində səhifə sayı, məhsul, inteqrasiya, miqrasiya və məzmun əhatəsinin qiymətə təsirini anlayın.",
    "intro": "Görünüşcə oxşar iki saytın qiyməti çox fərqli ola bilər. Real iş yalnız dizayn deyil; informasiya arxitekturası, mobil UX, məzmun, inteqrasiya, SEO miqrasiyası və QA da layihəyə daxildir.",
    "summary": [
      "Funksiya və məzmun əhatəsi səhifə sayı qədər vacibdir.",
      "Məhsul və inteqrasiya sayı e-ticarət qiymətini dəyişir.",
      "Yenilənmədə mövcud SEO və URL tarixçəsi qorunmalıdır.",
      "Lisenziya və üçüncü tərəf xərclərini xidmət haqqından ayırın."
    ],
    "sections": [
      {
        "heading": "Korporativ sayt qiymətini nə müəyyən edir?",
        "paragraphs": [
          "Səhifə və şablon sayı, mobil interfeys, mətn və vizual hazırlıq, formalar, analitika, texniki SEO və canlıya çıxış QA-sı əsas iş yükünü formalaşdırır."
        ]
      },
      {
        "heading": "E-ticarətdə əlavə xərci nə yaradır?",
        "paragraphs": [
          "Platforma seçimi, məhsul və variant sayı, məhsul girişi, ödəniş/kargo inteqrasiyası, kateqoriya quruluşu və mövcud mağazadan miqrasiya qiyməti dəyişdirir."
        ]
      },
      {
        "heading": "Niyə mövcud saytı yeniləmək bəzən yenisini qurmaqdan çətindir?",
        "paragraphs": [
          "İndekslənən URL-lər, analitika, mövcud inteqrasiyalar və trafik tarixçəsi qorunmalıdır. Səhv miqrasiya vizual olaraq yaxşı nəticə versə də orqanik görünürlüyə zərər verə bilər."
        ]
      },
      {
        "heading": "Şəffaf qiymət təklifi nə göstərməlidir?",
        "paragraphs": [
          "Başlanğıc əhatə, daxil olan səhifə və məhsul sayı, reviziya limiti, inteqrasiyalar, lisenziyalar, istisnalar və üçüncü tərəf xərcləri ayrıca göstərilməlidir."
        ]
      },
      {
        "heading": "Təklifləri yalnız başlıq qiymətinə görə deyil, əhatəyə görə müqayisə edin",
        "paragraphs": [
          "Faydalı kommersiya təklifi səhifə şablonlarının sayını, məzmun məsuliyyətini, reviziya limitini, miqrasiya işini, analitika qurulumunu, texniki SEO-nu, inteqrasiyaları, testləri və canlıya çıxış dəstəyini göstərməlidir. Hosting, platforma abunəliyi, pullu tətbiq, ödəniş komissiyası və reklam büdcəsi kimi davamlı üçüncü tərəf xərcləri ayrıca yazılmalıdır. Bu sərhədlər olmadan eyni görünən iki qiymət tamamilə fərqli layihələri ifadə edə bilər.",
          "E-ticarətdə neçə məhsul və variantın daxil olduğunu, məhsul mətninin və şəkil hazırlığının qiymətə daxil olub-olmadığını, hansı ödəniş və çatdırılma bağlantılarının qurulduğunu və mövcud mağaza köçürülürsə redirect planını soruşun. Çoxdilli layihədə qiymətin yalnız texniki locale infrastrukturunu, yoxsa peşəkar tərcümə və yerli bazara uyğunlaşdırmanı da əhatə etdiyini dəqiqləşdirin."
        ]
      }
    ],
    "relatedLabel": "Azərbaycan qiymətlərinə baxın",
    "relatedHref": "/az/qiymetler/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "ikas-yoxsa-shopify",
    "trSlug": "ikas-mi-shopify-mi-2026",
    "title": "ikas yoxsa Shopify? 2026 müqayisəsi",
    "description": "Ödəniş, inteqrasiya, əməliyyat, beynəlxalq satış, SEO və ümumi sahibolma xərci üzrə ikas və Shopify platformalarını müqayisə edin.",
    "intro": "ikas və Shopify arasında hamı üçün tək qalib yoxdur. Seçim satış ölkələrinizə, komandanın texniki imkanına, lokal inteqrasiyalara və beynəlxalq böyümə planına görə dəyişir.",
    "summary": [
      "Əvvəl satış ölkələrini, ödəniş və əməliyyat ehtiyacını müəyyən edin.",
      "Lokal inteqrasiya rahatlığını qlobal tətbiq ekosistemi ilə müqayisə edin.",
      "SEO nəticəsi platformadan çox tətbiq keyfiyyətindən asılıdır.",
      "12 aylıq ümumi sahibolma xərci ilə qərar verin."
    ],
    "sections": [
      {
        "heading": "Azərbaycan və Türkiyə ilə işləyən biznes üçün nə vacibdir?",
        "paragraphs": [
          "Ödəniş provayderləri, kargo, e-faktura, marketplace inteqrasiyaları, dəstək dili və komandanın platformanı idarə etmə bacarığı seçimdə əsas rol oynayır. Sərhədlərarası satış planı varsa valyuta və lokalizasiya ehtiyacları da ayrıca qiymətləndirilməlidir."
        ]
      },
      {
        "heading": "Shopify nə zaman daha məntiqli ola bilər?",
        "paragraphs": [
          "Çox ölkəyə satış, geniş qlobal tətbiq ekosistemi və beynəlxalq developer dəstəyi tələb edən markalar üçün Shopify daha uyğun ola bilər. Bununla yanaşı lokal ödəniş və əməliyyat inteqrasiyaları əvvəlcədən yoxlanmalıdır."
        ]
      },
      {
        "heading": "ikas nə zaman daha məntiqli ola bilər?",
        "paragraphs": [
          "Türkiyə bazarında lokal dəstək, yerli inteqrasiyalar və daha aşağı texniki idarəetmə yükü prioritetdirsə ikas praktik seçim ola bilər. Azərbaycan şirkətləri üçün Türkiyə əməliyyatı varsa bu üstünlüklər xüsusilə əhəmiyyətli ola bilər."
        ]
      },
      {
        "heading": "SEO üçün hansı platforma daha yaxşıdır?",
        "paragraphs": [
          "Heç biri avtomatik SEO nəticəsi vermir. URL quruluşu, kateqoriya arxitekturası, məzmun, schema, performans və daxili link keyfiyyəti platforma seçimindən daha çox təsir göstərə bilər."
        ]
      },
      {
        "heading": "Seçimdən əvvəl 12 aylıq əməliyyat modeli qurun",
        "paragraphs": [
          "ikas və Shopify-ı yalnız aylıq abunə haqqına görə müqayisə etməyin. 12 aylıq modeldə baza paketini, tema işini, tətbiqləri, ödəniş emalını, lokal inteqrasiyaları, məhsul əməliyyatını, developer dəstəyini, çoxdilli quruluşu və mağazanı idarə edən komandanın vaxtını birlikdə hesablayın. Lisenziyası daha ucuz görünən platforma gündəlik iş üçün çox manual əməliyyat və xüsusi inteqrasiya tələb edirsə ümumi xərci daha yüksək ola bilər.",
          "Qərardan əvvəl kritik axınları ayrıca test edin: ödəniş provayderləri, çatdırılma, faktura, qaytarma, stok sinxronizasiyası, məhsul feed-ləri, analitika, consent və pazaryeri bağlantıları. Beynəlxalq genişlənmə planı varsa valyuta, dil, vergi və hər hədəf bazarda lokal ödəniş üsullarının mövcudluğunu platforma adından asılı olmayaraq yoxlayın."
        ]
      }
    ],
    "relatedLabel": "E-ticarət platforma seçimlərinə baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "mobil-e-ticaret-niye-satmir",
    "trSlug": "mobil-e-ticaret-sitesi-neden-satis-yapmiyor",
    "title": "Mobil e-ticarət saytı niyə satış etmir? 2026 bələdçisi",
    "description": "Sürət, menyu, filtr, variant, səbət və checkout sürtünməsini yoxlayaraq mobil dönüşüm problemlərini tapın.",
    "intro": "Sayt desktopda yaxşı görünə bilər, amma mobil cihazda menyu, filtr, variant, çatdırılma məlumatı və checkout problemləri birlikdə satış itkisi yarada bilər.",
    "summary": [
      "Menyu, axtarış və filtrləri real telefonda test edin.",
      "Qiymət, variant, çatdırılma və CTA qərar sahəsinə yaxın olsun.",
      "Səbət və checkout addımlarını sadələşdirin.",
      "Performans göstəricilərini dönüşüm məlumatı ilə birlikdə oxuyun."
    ],
    "sections": [
      {
        "heading": "İlk 10 saniyədə istifadəçi nə görür?",
        "paragraphs": [
          "İstifadəçi məhsulu və ya əsas dəyər təklifini, qiyməti və növbəti addımı sürətlə anlamalıdır. İlk ekranda lazımsız vizual yük və qeyri-müəyyən CTA dönüşümü zəiflədə bilər."
        ]
      },
      {
        "heading": "Menyu, axtarış və filtrlər həqiqətən işləyir?",
        "paragraphs": [
          "Touch sahələri, menyunun bağlanması, arxa fon scroll-u, filtr seçimi və kateqoriya keçidləri real cihazlarda yoxlanmalıdır. Responsive görünmək mobil istifadə rahatlığı demək deyil."
        ]
      },
      {
        "heading": "Məhsul səhifəsində kritik sürtünmə",
        "paragraphs": [
          "Variant, stok, çatdırılma, qaytarma, ödəniş və zəmanət məlumatları səbətə əlavə etməzdən əvvəl başa düşülən olmalıdır. Xüsusilə mobil ekranda əsas CTA-nın itib getməməsi vacibdir."
        ]
      },
      {
        "heading": "Checkout niyə yarımçıq qalır?",
        "paragraphs": [
          "Gözlənilməz çatdırılma haqqı, məcburi hesab, uzun formalar və anlaşılmayan səhv mesajları checkout tərkini artıra bilər. Uğursuz ödəniş və geri qayıtma ssenarilərini də test edin."
        ]
      },
      {
        "heading": "Mobil dönüşümü bütün funnel üzrə diaqnostika edin",
        "paragraphs": [
          "Zəif mobil satışın səbəbi yalnız yavaş səhifə olmaya bilər. Landing-dən uğurlu ödənişə qədər bütün funnel-i yoxlayın: trafik mənbəyi, axtarış və kateqoriya keçidləri, məhsul kəşfi, variant seçimi, çatdırılma məlumatı, səbətə əlavə, səbətin redaktəsi, checkout, ödəniş xətaları və təsdiq mərhələsi. Bir problemli mərhələ yaxşı vizual dizaynın bütün üstünlüyünü itirə bilər.",
          "Analitikanı tək ümumi conversion rate ilə yox, cihaz və trafik mənbəyinə görə seqmentləşdirin. Product view-dan add-to-cart-a, səbətdən checkout-a və checkout-dan purchase-a keçidi müqayisə edin. Ən böyük itkini real telefonlarda və daha zəif mobil şəbəkədə təkrar test edin. Beləliklə redesign qərarı zövqə deyil, yoxlana bilən hipotezə çevrilir."
        ]
      }
    ],
    "relatedLabel": "Mobil e-ticarət yaxşılaşdırmasına baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "shopify-magaza-qurulmasi-beledci",
    "trSlug": "shopify-magaza-kurma-rehberi",
    "title": "Shopify mağaza qurulması: canlıya çıxmazdan əvvəl nə planlanmalıdır?",
    "description": "Shopify layihəsində platforma uyğunluğu, məhsul, kateqoriya, ödəniş, çatdırılma, mobil UX, analitika və canlıya çıxış QA-sını planlayın.",
    "intro": "Shopify qurmaq tema seçib məhsul yükləməkdən ibarət deyil. Platforma uyğunluğu, ödəniş, çatdırılma, məhsul quruluşu, mobil UX və əməliyyat birlikdə planlanmalıdır.",
    "summary": [
      "Shopify-ın biznes modelinizə uyğunluğunu əvvəl yoxlayın.",
      "Dizayndan əvvəl məhsul, kateqoriya, ödəniş və çatdırılma axınını müəyyən edin.",
      "Mobil alış prosesini real sifariş ssenariləri ilə test edin.",
      "Analitikanı düzgün event-lərlə canlıya çıxmazdan əvvəl hazırlayın."
    ],
    "sections": [
      {
        "heading": "Shopify kimə uyğun ola bilər?",
        "paragraphs": [
          "Texniki baxım yükünü azaltmaq, məhsul və sifarişi mərkəzləşdirmək, gələcəkdə bir neçə ölkəyə satış etmək istəyən şirkətlər üçün Shopify uyğun ola bilər. Lokal ödəniş və logistika uyğunluğu isə ayrıca yoxlanmalıdır."
        ]
      },
      {
        "heading": "Məhsul və kateqoriyalar necə hazırlanmalıdır?",
        "paragraphs": [
          "Kateqoriya və filtrlər daxili anbar məntiqinə deyil, müştərinin məhsulu necə axtardığına görə qurulmalıdır. Məhsul adı, variant, ölçü, material və istifadə məlumatı standartlaşdırılmalıdır."
        ]
      },
      {
        "heading": "Ödəniş, çatdırılma və canlıya çıxış testləri",
        "paragraphs": [
          "Provayder uyğunluğunu təsdiqləyin; uğurlu alış, uğursuz ödəniş, stok dəyişməsi, bildirişlər, yönləndirmələr, analitika və indeksləmə ssenarilərini canlıya çıxmazdan əvvəl yoxlayın."
        ]
      },
      {
        "heading": "Yalnız dizayn yox, əməliyyat yoxlama siyahısı ilə canlıya çıxın",
        "paragraphs": [
          "Canlıya çıxmazdan əvvəl bütün vacib ödəniş və çatdırılma yolları ilə real test sifarişləri yaradın. Vergi, çatdırılma həddi, endirim qaydası, stok dəyişməsi, təsdiq e-poçtu, uğursuz ödənişdən geri qayıtma, refund prosesi və analitikaya gedən məlumatı yoxlayın. Vizual olaraq hazır mağaza komanda sifarişi etibarlı şəkildə yerinə yetirə, ləğv edə və geri ödəyə bilmirsə kommersiya baxımından hazır deyil.",
          "Canlıya çıxış zamanı axtarış görünürlüyünü də qoruyun. Indexability, canonical URL-lər, məhsul və kolleksiya metadata-sı, daxili linklər, strukturlaşdırılmış məlumat, sitemap və əvvəlki platformadan redirect-ləri yoxlayın. Mövcud sayt əvəz olunursa faydalı URL tarixçəsini qorumaq hər yeni dizayn detalını ilk gündə yayımlamaqdan daha vacib ola bilər."
        ]
      }
    ],
    "relatedLabel": "Shopify mağaza qurulmasına baxın",
    "relatedHref": "/az/shopify-magaza-qurulmasi/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "e-ticaretde-yaygin-sehvler",
    "trSlug": "e-ticarette-yapilan-hatalar",
    "title": "E-ticarətdə satış yolunu zəiflədən yayğın səhvlər",
    "description": "Auditoriya, məhsul məlumatı, mobil istifadə, checkout etibarı və ölçüm üzrə e-ticarət problemlərini yoxlayın.",
    "intro": "E-ticarət problemi çox vaxt tək bir pis düymədən yaranmır. Qeyri-müəyyən təklif, zəif məhsul məlumatı, çətin mobil istifadə və natamam ölçüm birlikdə dönüşümü aşağı sala bilər.",
    "summary": [
      "Təklifi konkret müştəri ehtiyacına uyğunlaşdırın.",
      "Məhsul səhifəsində qərar suallarını cavablandırın.",
      "Mobil axını real cihazlarda test edin.",
      "Dönüşüm mərhələlərini düzgün ölçün."
    ],
    "sections": [
      {
        "heading": "Auditoriya qeyri-müəyyəndir və məhsul izahı zəifdir",
        "paragraphs": [
          "Ana səhifə, kateqoriya, məhsul səhifəsi və reklam mesajı eyni müştəri probleminə cavab verməlidir. Məhsulun kimə uyğun olduğu, əsas fərqi və seçim meyarları aydın deyilsə trafik satışa çevrilməyə bilər."
        ]
      },
      {
        "heading": "Mobil və checkout sürtünməsi",
        "paragraphs": [
          "Responsive dizayn mobil istifadə rahatlığı ilə eyni deyil. Filtrlər, variantlar, səbət, kupon, çatdırılma və checkout real telefonda addım-addım yoxlanmalıdır."
        ]
      },
      {
        "heading": "Ölçmədən dəyişiklik etmək",
        "paragraphs": [
          "Product view, add-to-cart, checkout və purchase event-ləri düzgün deyilsə hansı dəyişikliyin nəticə verdiyini anlamaq çətinləşir. Dizayn qərarlarını yalnız şəxsi zövqlə deyil, real davranış məlumatı ilə yoxlayın."
        ]
      },
      {
        "heading": "Audit nəticəsini prioritetləşdirilmiş conversion planına çevirin",
        "paragraphs": [
          "Bütün e-ticarət problemlərini eyni anda düzəltməyin. Blokerlərlə yaxşılaşdırmaları ayırın. Ödəniş xətası, işləməyən mobil menyu, çatdırılma məlumatının olmaması, əlçatmaz variant və yanlış analitika birbaşa alışa mane olduğu və ya problemi gizlətdiyi üçün bloker sayılır. Kosmetik dəyişiklik və əlavə funksiya yalnız data böyük müştəri etirazını göstərirsə önə çəkilməlidir.",
          "Hər dəyişiklik üçün hansı metrik və hansı istifadəçi seqmentinin təsirlənəcəyini əvvəlcədən yazın. Daha yaxşı filtr category-to-product keçidini, aydın çatdırılma məlumatı add-to-cart nisbətini, daha qısa checkout isə checkout-to-purchase nəticəsini yaxşılaşdıra bilər. Bu yanaşma redesign prosesini ölçülə bilən edir və sübutsuz sonsuz dəyişikliklərin qarşısını alır."
        ]
      }
    ],
    "relatedLabel": "E-ticarət yanaşmamıza baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "pazaryerinden-oz-saytina-kecid",
    "trSlug": "pazaryerinden-kendi-sitene-gecis",
    "title": "Pazaryerindən öz e-ticarət saytınıza nəzarətli keçid",
    "description": "Kanal rolları, xərclər, müştəri məlumatı və əməliyyatı müqayisə edərək öz mağazanıza daha aşağı risklə keçid planlayın.",
    "intro": "Öz e-ticarət saytınızı qurmaq pazaryerini dərhal bağlamaq demək deyil. Daha sağlam yanaşma birbaşa satış kanalını mərhələli şəkildə böyütməkdir.",
    "summary": [
      "Hər satış kanalına aydın rol verin.",
      "Tək komissiya deyil, ümumi xərci müqayisə edin.",
      "Müştəri məlumatını icazə və hüquqi çərçivəyə uyğun idarə edin.",
      "Məhsul, stok və sifariş əməliyyatını əvvəlcədən planlayın."
    ],
    "sections": [
      {
        "heading": "Öz mağazanız nə zaman məntiqli olur?",
        "paragraphs": [
          "Marka məhsulu daha detallı izah etmək, istifadəçi təcrübəsinə nəzarət etmək, birinci tərəf ölçüm qurmaq və təkrar alış münasibətini idarə etmək istəyirsə öz mağaza daha dəyərli olur."
        ]
      },
      {
        "heading": "Xərc və əməliyyat müqayisəsi",
        "paragraphs": [
          "Platforma, ödəniş komissiyası, reklam, məzmun, dəstək, logistika, qaytarma və komanda vaxtını birlikdə hesablayın. Pazaryeri komissiyasını sıfırlamaq öz saytın avtomatik daha ucuz olması demək deyil."
        ]
      },
      {
        "heading": "Daha aşağı riskli keçid planı",
        "paragraphs": [
          "Əvvəl məhdud məhsul qrupu ilə başlayın; ödəniş, çatdırılma, stok, bildiriş və müştəri dəstəyi ssenarilərini doğrulayın. Sonra reklam və orqanik trafiki mərhələli artırın."
        ]
      },
      {
        "heading": "Pazaryeri və öz mağazanızı kanal portfeli kimi idarə edin",
        "paragraphs": [
          "Keçid ikili qərar olmaq məcburiyyətində deyil. Pazaryerləri müştəri əldə etmə və tələb kəşfi kanalı kimi saxlamaq, öz mağazanızda isə daha geniş məhsul izahı, bundle, təkrar alış, first-party ölçüm və marka təcrübəsini idarə etmək mümkündür. Hər kanala rol verin və yalnız ciroya deyil, bütün dəyişən xərclərdən sonrakı contribution margin-ə baxın.",
          "Əməliyyat çətinliyini mərhələli daşıyın. Məhdud məhsul qrupu ilə başlayın, stok sinxronizasiyasını qurun, ödəniş və fulfilment-i doğrulayın, müştəri xidməti axınını test edin və qaytarma prosesinin problemsiz işlədiyini təsdiqləyin. Yalnız bundan sonra reklam və birbaşa trafiki artırın. Mərhələli keçid pul axınını qoruyur və problemləri bütün kataloqa yayılmadan göstərir."
        ]
      }
    ],
    "relatedLabel": "E-ticarət platforma seçimlərinə baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "seo-geo-aeo-aio-beledci",
    "trSlug": "ai-overviews-geo-aio-seo-rehberi",
    "title": "SEO, GEO, AEO və AIO: 2026 görünürlük bələdçisi",
    "description": "Klassik SEO və AI dəstəkli kəşf üçün texniki SEO, birbaşa cavab məzmunu, schema, entity və ölçüm çərçivəsini anlayın.",
    "intro": "Axtarış görünürlüyü artıq tək bir açar söz üzrə sıralamadan ibarət deyil. Səhifə aydın suallara cavab verməli və şirkət haqqında doğrulana bilən entity məlumatı yaratmalıdır.",
    "summary": [
      "GEO və AIO-dan əvvəl texniki SEO bazasını düzəldin.",
      "Hər səhifəyə aydın axtarış niyyəti və cavab verin.",
      "Schema yalnız görünən məzmunla uyğun olduqda istifadə edin.",
      "Marka, xidmət və mənbə siqnallarını ardıcıl saxlayın."
    ],
    "sections": [
      {
        "heading": "SEO, GEO, AEO və AIO arasında fərq nədir?",
        "paragraphs": [
          "SEO tarama və indeksləmə bazasını qurur, AEO birbaşa cavabları strukturlaşdırır, GEO generativ sistemlərin konteksti anlamasını dəstəkləyir, AIO isə daha geniş AI əsaslı kəşf mühitini əhatə edir."
        ]
      },
      {
        "heading": "Məzmun necə hazırlanmalıdır?",
        "paragraphs": [
          "Sual yönümlü başlıq, səhifənin əvvəlində qısa cavab, sonra şərtlər, istisnalar, nümunələr və tətbiq detalı verin. Marketinq şüarından çox qərar verməyə kömək edən məlumat yaradın."
        ]
      },
      {
        "heading": "Strukturlaşdırılmış məlumat kifayətdirmi?",
        "paragraphs": [
          "Xeyr. Schema görünən məzmunun maşın tərəfindən anlaşılmasına kömək edir, amma zəif məzmunu və ya yanlış şirkət məlumatını düzəltmir."
        ]
      },
      {
        "heading": "Nəticəni necə ölçmək lazımdır?",
        "paragraphs": [
          "Klik və sıralamaya əlavə olaraq marka axtarışları, long-tail görünürlük, keyfiyyətli sorğular, Search Console dəyişiklikləri və ölçülə bildiyi halda AI referral trafikini birlikdə izləyin."
        ]
      },
      {
        "heading": "Həm axtarış sistemi, həm də insan üçün doğrulana bilən sübut yaradın",
        "paragraphs": [
          "Güclü AI axtarış görünürlüyü şirkəti diqqətli alıcı üçün başa düşülən edən eyni təmələ söykənir. Şirkət adı, xidmətlər, lokasiyalar, əlaqə məlumatı və ekspertiza bütün saytda ardıcıl qalmalıdır. İddiaları case study, konkret proses, uyğun olduqda qiymət və əhatə, müəllif məlumatı və xarici istinadlarla dəstəkləyin. Strukturlaşdırılmış məlumat görünən sübutu təsvir etməlidir; istifadəçinin görə bilmədiyi məlumatı uydurmamalıdır.",
          "Məzmun əsas suala səhifənin əvvəlində cavab verməli, sonra şərtlər, istisnalar, nümunələr və qərar meyarları ilə dərinləşməlidir. Daxili linklər əlaqəli entity və xidmətləri təbii şəkildə bağlamalıdır. Bu həm crawler-lara saytın mövzu modelini daha aydın göstərir, həm də generativ sistemlərə konkret sual üçün uyğunluğu qiymətləndirmək üçün daha çox kontekst verir."
        ]
      }
    ],
    "relatedLabel": "SEO, GEO, AEO və AIO xidmətinə baxın",
    "relatedHref": "/az/seo-geo/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "mehsul-tesvirlerini-ai-ile-hazirlamaq",
    "trSlug": "yapay-zeka-ile-urun-aciklamasi-hazirlama",
    "title": "AI ilə məhsul təsviri: SEO və satış üçün nəzarətli metod",
    "description": "Strukturlaşdırılmış məhsul məlumatı, kateqoriya şablonları və insan yoxlaması ilə AI məhsul təsvirlərini daha təhlükəsiz və faydalı hazırlayın.",
    "intro": "AI məhsul təsvirini sürətləndirə bilər, amma yüzlərlə məhsula yoxlanmadan eyni mətn şablonunu tətbiq etmək yanlış, təkrarlanan və zəif səhifələr yarada bilər.",
    "summary": [
      "Əvvəl məhsul məlumatı üçün tək doğruluq mənbəyi yaradın.",
      "Kateqoriyaya görə ayrı məzmun şablonları istifadə edin.",
      "İnsan və məhsul sahibi yoxlamasını məcburi edin.",
      "Axtarış niyyəti və alış qərarı məlumatını birlikdə optimallaşdırın."
    ],
    "sections": [
      {
        "heading": "AI-a hansı məhsul məlumatı verilməlidir?",
        "paragraphs": [
          "Məhsul adı, model, material, ölçü, uyğunluq, istifadə sahəsi, qulluq, çatdırılma və zəmanət kimi faktları strukturlaşdırılmış formada verin. AI-dan bilmədiyi texniki xüsusiyyəti uydurmasını istəməyin."
        ]
      },
      {
        "heading": "Güclü məhsul təsviri nə daxil etməlidir?",
        "paragraphs": [
          "Qısa dəyər təklifi, əsas xüsusiyyətlər, istifadə ssenarisi, texniki detal, çatdırılma/qaytarma və real müştəri sualları məhsul səhifəsini həm axtarış, həm də satış üçün gücləndirir."
        ]
      },
      {
        "heading": "Dublikat məzmun riskini necə azaltmaq olar?",
        "paragraphs": [
          "Sadəcə sifətləri dəyişən bir şablon əvəzinə real variant fərqlərini məhsul datasından istifadə edin. Kateqoriya üzrə ortaq hissələri və məhsula xüsusi faktları ayrıca idarə edin."
        ]
      },
      {
        "heading": "Yayımdan əvvəl yoxlama siyahısı",
        "paragraphs": [
          "Texniki dəqiqlik, marka dili, oxunaqlılıq, daxili linklər, mobil görünüş, CTA və schema uyğunluğunu insan tərəfindən yoxlayın. Hüquqi və tibbi iddia tələb edən məhsullarda əlavə ekspert təsdiqi vacibdir."
        ]
      },
      {
        "heading": "Böyük kataloqda idarə olunan məzmun workflow-u qurun",
        "paragraphs": [
          "Böyük kataloqda məhsul faktlarını generativ marketinq mətnindən ayırın. Material, ölçü, uyğunluq, tərkib, zəmanət və qulluq kimi doğrulanmış atributları strukturlaşdırılmış sahələrdə saxlayın. Generasiya addımı yalnız təsdiqlənmiş faktları və kateqoriyaya uyğun qaydaları oxumalıdır. Bu, hallucination riskini azaldır və bir məlumat sahəsi dəyişəndə yüzlərlə səhifəni əl ilə yenidən yazmaq ehtiyacını aradan qaldırır.",
          "Səhvin dəyəri yüksək olan yerlərdə insan yoxlamasını məcburi edin. Tənzimlənən iddialar, təhlükəsizlik məlumatı, tibbi və qidalanma dili, texniki uyğunluq və hüquqi zəmanətlər yalnız model yaratdığı üçün yayımlanmamalıdır. Keyfiyyət yoxlaması təkrarlanan ifadələri, daxili linkləri, title/meta uyğunluğunu, oxunaqlılığı və mətnin həqiqətən alış qərarına kömək edib-etmədiyini də qiymətləndirməlidir."
        ]
      }
    ],
    "relatedLabel": "E-ticarət məzmun arxitekturasına baxın",
    "relatedHref": "/az/e-ticaret/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "whatsapp-satis-avtomatlasdirma",
    "trSlug": "whatsapp-satis-otomasyonu-rehberi",
    "title": "WhatsApp satış avtomatlaşdırması necə qurulur? B2B bələdçisi",
    "description": "Kontekst toplayan, sorğunu doğru komandaya yönləndirən, follow-up-u görünən edən və insan nəzarətini qoruyan WhatsApp satış sistemi qurun.",
    "intro": "WhatsApp satış avtomatlaşdırması sonsuz bot cavabları demək deyil. Faydalı sistem konteksti toplayır, təkrarlanan sualları cavablandırır, fürsəti yönləndirir və follow-up prosesini görünən edir.",
    "summary": [
      "Avtomatlaşdırmadan əvvəl sorğu növlərini və məsul şəxsi müəyyən edin.",
      "Sayt və reklam kontekstini WhatsApp-a daşıyın.",
      "Bot sərhədi və insana keçid qaydasını aydın yazın.",
      "İcazə, məxfilik və ölçümü başlanğıcdan planlayın."
    ],
    "sections": [
      {
        "heading": "WhatsApp satış avtomatlaşdırması hansı problemi həll edir?",
        "paragraphs": [
          "Gec cavab, natamam məlumat, yanlış komandaya yönləndirmə və unudulan follow-up real tələbi itirilmiş satışa çevirə bilər. Sistem bu nöqtələri standartlaşdırmaq üçün istifadə olunur."
        ]
      },
      {
        "heading": "Əsas axın necə qurulmalıdır?",
        "paragraphs": [
          "Yalnız həqiqətən lazım olan məlumatı toplayın: xidmət və ya məhsul, şirkət, hədəf, miqdar və əlaqə kimi. Müştəri uyğun nöqtədə real insana keçə bilməlidir."
        ]
      },
      {
        "heading": "Sayt və reklamla necə bağlanır?",
        "paragraphs": [
          "Fərqli xidmət səhifələri və kampaniyalar fərqli başlanğıc mesajı və source etiketi göndərə bilər. Beləliklə satış komandası müştərinin haradan və hansı niyyətlə gəldiyini ilk mesajdan anlayır."
        ]
      },
      {
        "heading": "Hansı göstəricilər vacibdir?",
        "paragraphs": [
          "İlk cavab müddəti, keyfiyyətli sorğu faizi, təklifə keçid, satış dönüşümü və cavabsız qalan söhbətlər əsas əməliyyat göstəriciləridir. Tək mesaj sayını uğur ölçüsü kimi istifadə etməyin."
        ]
      },
      {
        "heading": "Avtomatlaşdırmadan əvvəl insana keçid və xəta ssenarilərini dizayn edin",
        "paragraphs": [
          "WhatsApp avtomatlaşdırması yalnız ssenaridən kənara çıxanda müştəri real insana çata bilirsə faydalıdır. Keyfiyyətli satış fürsəti, şikayət, ödəniş sualı, xüsusi təklif və sistemin təsnif edə bilmədiyi mesajlar üçün aydın handoff qaydaları yazın. Satış komandası söhbət kontekstini, mənbə səhifəni və toplanmış məlumatı görməlidir ki, müştəri hər şeyi yenidən izah etməsin.",
          "Uğurlu axın qədər xəta ssenarisini də planlayın. API işləməyəndə, CRM yazılması uğursuz olanda, mesaj təkrarlandıqda və ya satış nümayəndəsi hədəf müddətdə cavab vermədikdə nə baş verəcəyini əvvəlcədən müəyyən edin. Log, alert və manual recovery addımları avtomatlaşdırmanı sadə demo-dan real əməliyyat satış sisteminə çevirir."
        ]
      }
    ],
    "relatedLabel": "WhatsApp satış sistemlərinə baxın",
    "relatedHref": "/az/whatsapp-satis/",
    "published": "2026-09-21",
    "modified": "2026-09-28"
  },
  {
    "slug": "shopify-turkiye-virtual-pos-komissiyalari-2026",
    "trSlug": "shopify-turkiye-sanal-pos-komisyonlari-2026",
    "title": "Shopify Türkiyə Virtual POS və Komissiyalar 2026: iyzico, PayTR, Stripe",
    "description": "Shopify mağazasında iyzico, PayTR, Stripe və Shopify üçüncü tərəf əməliyyat komissiyalarının, taksit və valyuta qəbulunun 2026 müqayisəsi.",
    "intro": "Türkiyə üzərindən Shopify mağazası quran brendlərin ən çox diqqətdən qaçırdığı məqam aylıq paket haqqı deyil, virtual POS və üçüncü tərəf ödəniş komissiyalarının vahid mənfəətə birgə təsiridir. Shopify Payments Türkiyədə yerli olaraq aktiv olmadığı üçün hər sifarişdə həm ödəniş provayderinin, həm də Shopify-ın xarici şlüz komissiyası birlikdə hesablanmalıdır.",
    "summary": [
      "Shopify Payments Türkiyədə yerli dəstəklənmədiyi üçün iyzico, PayTR və ya GarantiPay kimi BDDK lisenziyalı üçüncü tərəf şlüzlər inteqrasiya olunur.",
      "Seçilən Shopify paketindən asılı olaraq %0,6 ilə %2 arasında dəyişən əlavə əməliyyat komissiyası virtual POS faizinin üzərinə əlavə edilir.",
      "Yerli TL satışlarda taksit və valör balansı iyzico və ya PayTR ilə həll olunur; ABŞ, Böyük Britaniya və ya Aİ şirkəti üzərindən Stripe açıldıqda çoxvalyutalı ödəniş axını sadələşir.",
      "Aylıq dövriyyə və orta səbət məbləği böyüdükcə Basic paketindən Grow və ya Advanced planına keçid komissiya qənaəti hesabına öz xərcini ödəyə bilər."
    ],
    "sections": [
      {
        "heading": "Shopify Türkiyə ödəniş arxitekturası necə işləyir?",
        "paragraphs": [
          "Türkiyə vergi qeydiyyatı ilə açılan Shopify mağazasında kart ödənişlərini qəbul etmək üçün BDDK lisenziyalı ödəniş qurumu (iyzico və ya PayTR) qoşulur. Müştəri ödəniş mərhələsində 3D Secure uyğun təhlükəsiz ödəniş ekranı və ya dəstəklənən daxili axın üzərindən əməliyyatı tamamlayır.",
          "Hər sifarişin ümumi ödəniş xərci iki ayrı maddədən ibarətdir: ödəniş provayderinin birdəfəlik və ya taksit komissiyası və Shopify-ın abunə paketinə görə tutduğu üçüncü tərəf əməliyyat haqqı. Layihəyə başlamazdan əvvəl qaytarma faizi və hesaba köçürmə (valör) müddəti birlikdə hesablanmalıdır."
        ]
      },
      {
        "heading": "iyzico, PayTR və Stripe nə zaman seçilməlidir?",
        "paragraphs": [
          "Doğru ödəniş kombinasiyası hədəf bazar və hüquqi strukturdan asılıdır. iyzico sürətli aktivləşdirmə, geniş taksit şəbəkəsi və güclü Shopify uyğunluğu ilə bazara tez çıxmaq istəyən brendlər üçün əlverişlidir.",
          "PayTR yüksək həcmli TL dövriyyəsində rəqabətli komissiya dərəcələri və növbəti gün və ya həftəlik valör seçimləri ilə fərqlənir. Xarici şirkət (ABŞ, Böyük Britaniya, Aİ) üzərindən Stripe və ya Shopify Payments istifadə olunduqda isə Apple Pay, yerli Avropa ödəniş üsulları və USD/EUR/GBP qəbulu daha az itki ilə idarə olunur."
        ]
      },
      {
        "heading": "Aylıq dövriyyəyə görə paket seçimi: Basic, yoxsa Grow?",
        "paragraphs": [
          "Bir çox mağaza aylıq paket fərqinə baxaraq uzun müddət Basic planında qalır, lakin müəyyən dövriyyə həddindən sonra xarici əməliyyat komissiyasındakı 1% azalma üst paketin abunə fərqini tam qarşılayır.",
          "Mağaza arxitekturasını təsdiqləməzdən əvvəl orta səbət məbləği, taksitli sifariş payı, qaytarma nisbəti və yerli/ixrac satış bölgüsü birlikdə modelləşdirilməlidir. Paket, POS müqaviləsi və valyuta axını başlanğıcda düzgün qurulanda böyümə mərhələsində mənfəət marjası qorunur."
        ]
      }
    ],
    "relatedLabel": "Shopify mağaza qurulmasına baxın",
    "relatedHref": "/az/shopify-magaza-qurulmasi/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  },
  {
    "slug": "mikro-ixrac-etgb-e-ticaret-rehberi-2026",
    "trSlug": "mikro-ihracat-etgb-e-ihracat-rehberi-2026",
    "title": "Mikro İxrac (ETGB) ilə Xaricə E-Ticarət Bələdçisi 2026",
    "description": "300 kq və 15.000 Avro limitinə qədər ETGB mikro ixrac ilə ƏDV-siz faktura, sürətli kargo və çoxdilli e-ticarət mağazası qurulması.",
    "intro": "İstehsalçı və brend sahibləri üçün xaricə valyuta ilə satış etməyin ən sürətli yolu Elektron Ticarət Gömrük Bəyannaməsi (ETGB), yəni mikro ixracdır. Gömrük müşaviri xərci olmadan, səlahiyyətli sürətli kargo operatorları vasitəsilə çıxış edilərək ƏDV-siz faktura və ixrac üstünlüklərindən yararlanmaq mümkündür.",
    "summary": [
      "ETGB çərçivəsində 300 kq çəki və 15.000 Avro faktura həddinə qədər göndərişlər səlahiyyətli sürətli kargo operatoru bəyannaməsi ilə ixrac olunur.",
      "E-ixrac fakturası 0% ƏDV ilə kəsilir və uyğun istehsalçılar üçün istehsal/alış mərhələsində ödənilən ƏDV-nin geri qaytarılması prosesi işlədilə bilər.",
      "Çoxdilli məhsul səhifələri, yerli valyuta göstərimi və gömrük rüsumu (DDP/DAP) şəffaflığı beynəlxalq səbətdə tərketməni əhəmiyyətli dərəcədə azaldır.",
      "Kargo və qaytarma logistikası əvvəlcədən qiymətə daxil edilmədikdə valyuta gəliri yüksək görünsə də xalis mənfəət əriyə bilər."
    ],
    "sections": [
      {
        "heading": "ETGB mikro ixrac hədləri və faktura prosesi",
        "paragraphs": [
          "Mikro ixrac çərçivəsində göndərilən sifarişlərin 300 kq çəki və 15.000 Avro dəyər limitini aşmaması, həmçinin qəti satış xarakteri daşıması tələb olunur. İxracatçı şirkət 0% ƏDV-li e-ixrac fakturasını düzgün GTİP (HS) kodları ilə hazırlayaraq DHL, FedEx, UPS və ya PTS kimi səlahiyyətli operatorlara təqdim edir.",
          "Səlahiyyətli kargo operatoru elektron gömrük bəyannaməsini rəsmiləşdirir və mühasibatlıq üçün tələb olunan təsdiqli ETGB sənədini təqdim edir. Mağaza bazasında SKU və HS kodlarının əvvəlcədən düzgün eşləşdirilməsi göndəriş prosesini sürətləndirir."
        ]
      },
      {
        "heading": "E-ixrac saytında dönüşümü müəyyən edən 4 texniki detal",
        "paragraphs": [
          "Saytı sadəcə başqa dilə tərcümə etmək beynəlxalq satış gətirmir; alıcı etibarı dörd praktiki detalla qurulur: hədəf ölkənin valyutası və real çatdırılma müddəti (məsələn, Almaniyaya 3–5 iş günü), qapıda gözlənilməz rüsum çıxmaması üçün DDP və ya aydın vergi məlumatlandırması, həmçinin beynəlxalq kart və Apple Pay dəstəyi.",
          "Axtarış görünürlüyü tərəfində isə hər bazar üçün ayrı URL strukturu, qarşılıqlı hreflang etiketləri, yerli axtarış ifadələri və strukturlaşdırılmış məhsul schema məlumatı (qiymət, stok, çatdırılma) düzgün qurulmalıdır."
        ]
      },
      {
        "heading": "Pazaryeri, yoxsa öz e-ixrac mağazanız?",
        "paragraphs": [
          "Amazon və ya Etsy kimi platformalar yeni bazarlarda ilkin tələbi yoxlamaq üçün faydalı ola bilər, lakin yalnız pazaryerinə bağlı qalmaq müştəri məlumatına sahib olmağı məhdudlaşdırır və yüksək komissiya asılılığı yaradır.",
          "Uzunmüddətli və dayanıqlı ixrac modeli üçün pazaryeri kanalları ilə paralel şəkildə öz çoxdilli e-ticarət infrastrukturunuzu qurmaq vacibdir. Öz kanalınız həm təkrar satışları artırır, həm də beynəlxalq topdansatış müraciətlərini birbaşa toplamağa imkan verir."
        ]
      }
    ],
    "relatedLabel": "İxracatçılar üçün e-ticarət həllərinə baxın",
    "relatedHref": "/az/ixracatcilar/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  },
  {
    "slug": "b2b-topdansatis-e-ticaret-portali-qurulmasi-2026",
    "trSlug": "b2b-toptan-satis-e-ticaret-sitesi-nasil-kurulur",
    "title": "B2B Diler və Topdansatış E-Ticarət Portalı Necə Qurulur? (2026)",
    "description": "İstehsalçı və distribütorlar üçün dilerə özəl qiymət, MOQ qaydaları, sürətli SKU sifariş cədvəli və ERP inteqrasiyası.",
    "intro": "Bir çox istehsalçı və topdansatış şirkəti hələ də sifarişləri WhatsApp yazışmaları, PDF kataloqlar və Excel cədvəlləri ilə toplayır. Çeşid və diler sayı artdıqca bu yanaşma qiymət xətalarına, stok uyğunsuzluğuna və satış komandasının təkrarlanan əməliyyatlara bağlanmasına səbəb olur. Düzgün qurulmuş B2B diler portalı satış komandasını əl ilə sifariş qeydiyyatından azad edir.",
    "summary": [
      "B2B e-ticarət portalı qiymətləri hamıya açıq göstərmək məcburiyyətində deyil; təsdiqli diler girişi ilə fərdi qiymət siyahıları təyin olunur.",
      "Minimum sifariş sayı (MOQ), qutu/palet vahidləri və həcmə görə pilləli endirim qaydaları sistem tərəfindən avtomatik tətbiq edilməlidir.",
      "Cari hesab limiti, möhlətli ödəniş, köçürmə bildirimi və proforma təklif (RFQ) axını pərakəndə e-ticarətdən köklü şəkildə fərqlənir.",
      "ERP və mühasibatlıq stok-qiymət sinxronizasiyası sabit işləmədikdə dilerlər portala güvənmir və yenidən telefonla sifarişə qayıdır."
    ],
    "sections": [
      {
        "heading": "Pərakəndə (B2C) ilə topdansatış (B2B) arxitektura fərqləri",
        "paragraphs": [
          "B2C mağazada əsas hədəf tək alıcının bir-iki məhsulu sürətlə səbətə atıb ödəməsidir. B2B tərəfdə isə eyni diler hər həftə 20–50 çeşid məhsulu SKU kodu, qutu sayı və müqavilə endirimi ilə sifariş edir.",
          "Buna görə B2B portalında sürətli SKU axtarışı, toplu say giriş cədvəli və əvvəlki sifarişi bir kliklə təkrarlama funksiyası həlledicidir. Sifariş prosesinin 30 dəqiqəlik telefon danışığından 3 dəqiqəlik özünəxidmət axınına düşməsi təkrar sifariş tezliyini yüksəldir."
        ]
      },
      {
        "heading": "İşlək B2B diler portalında olmalı 5 əsas modul",
        "paragraphs": [
          "Sahədə real istifadə olunan B2B portalı beş əsas qatı birləşdirməlidir: admin təsdiqi ilə açılan qapalı diler qiymət görünürlüyü, müştəri qrupuna özəl endirim matrisi və qutu/palet əsaslı MOQ qaydaları, həmçinin sürətli SKU sifariş cədvəli və keçmiş sifarişdən təkrar sifariş imkanı.",
          "Maliyyə və əməliyyat hissəsində isə korporativ kart, bank köçürməsi bildirimi, açıq hesab limiti və proforma/RFQ təklif sorğusu dəstəklənməli; Logo, Mikro, Netsis və ya mövcud ERP sistemi ilə canlı stok və cari balans sinxronizasiyası qurulmalıdır."
        ]
      },
      {
        "heading": "Həm Google-dan yeni diler qazanmaq, həm mövcud dilerlərə xidmət",
        "paragraphs": [
          "Topdansatış qiymətlərinin giriş arxasında gizlədilməsi bütün kataloqun axtarış motorlarına bağlanması demək deyil. Kateqoriya səhifələri, texniki spesifikasiyalar, məhsul xüsusiyyətləri və dilerlik müraciət səhifələri Google-da indekslənə bilən şəkildə hazırlanmalıdır.",
          "Beləliklə portal yalnız mövcud dilerlərin sifariş ekranı olaraq qalmır, eyni zamanda həm ölkə daxilindən, həm də xaricdən yeni distribütor və topdan alıcı gətirən davamlı B2B satış kanalına çevrilir."
        ]
      }
    ],
    "relatedLabel": "B2B distribütor həllərinə baxın",
    "relatedHref": "/az/distributor-b2b/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  }
];
export function getAzBlogPost(slug:string){const p=azBlogPosts.find(x=>x.slug===slug);if(!p)throw new Error('Azerbaijani article not found: '+slug);return p;}
