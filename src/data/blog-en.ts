export interface BlogArticleEn{slug:string;trSlug:string;title:string;description:string;published:string;modified:string;intro:string;summary:string[];sections:{heading:string;paragraphs:string[];items?:string[]}[];relatedLabel:string;relatedHref:string;sources?:{label:string;href:string}[]}
export const articlesEn:BlogArticleEn[]=[
  {
    "slug": "turkiye-kvkk-ecommerce-forms-cookies-ai-2027",
    "trSlug": "kvkk-e-ticaret-form-cerez-yapay-zeka-2027",
    "title": "Türkiye’s KVKK in 2027: Ecommerce Forms, Cookies and AI",
    "description": "Review Türkiye’s KVKK requirements for website forms, privacy notices, consent, cookies, VERBIS registration, AI tools and overseas data transfers.",
    "intro": "An ecommerce store or corporate website does more than present products and services. Contact, payment, customer support and analytics workflows may process personal data. As 2027 starts, the key question is what each tool actually processes, for which purpose, and how the business controls that processing.",
    "summary": [
      "Separate privacy notices from consent; identify the lawful basis for each activity.",
      "Minimise unnecessary collection and prevent consent-based cookies from running beforehand.",
      "Assess VERBIS registration separately for each business.",
      "Review AI support and international transfers before enabling them."
    ],
    "sections": [
      {
        "heading": "1. A privacy notice is not consent",
        "paragraphs": [
          "Under Türkiye’s Law No. 6698, when collecting personal data the controller must clearly explain its identity, processing purposes, potential recipients and transfer purposes, collection method and lawful basis, and the individual’s rights. A general privacy policy does not automatically fulfil the notice obligation for every activity.",
          "In Principle Decision 2026/347 of 18 February 2026, the Board addresses the need to prepare notices and explicit consent separately. Consent is not mandatory for every activity. Where another lawful basis genuinely applies, such as processing necessary for establishing or performing a contract, assess that basis and do not force the customer to agree to optional marketing."
        ]
      },
      {
        "heading": "2. Simplify contact, quote and order forms",
        "paragraphs": [
          "Ask a person requesting a quote only for information needed to respond. Separate fields necessary for an order and delivery from optional purposes such as promotional subscriptions. Make the notice readily available before or at collection; do not present acknowledgement of reading it as consent.",
          "Where explicit consent is required, provide a separate, informed, freely chosen option for a specific purpose. Avoid preselected boxes, bundled consent for different purposes, and conditioning the service on unnecessary permission. Establish retention with reference to actual purposes and legal obligations."
        ]
      },
      {
        "heading": "3. Test real data flows, not only the cookie banner",
        "paragraphs": [
          "Cookies genuinely necessary for a shopping cart, session security or an explicitly requested service need a separate assessment. For optional cookies such as advertising, performance or analytics, where there is no other valid processing condition, use consent-based opt-in and prevent activation before the visitor’s choice.",
          "Make accepting, rejecting and changing preferences easy to find and comparably visible. In a clean browser, inspect cookies, storage and network requests before consent, after rejection, after acceptance and after withdrawal. A cookie-free tool does not automatically mean no personal data is processed."
        ]
      },
      {
        "heading": "4. VERBIS registration depends on the business",
        "paragraphs": [
          "The general exemption described in Board Decision 2025/1572 and its implementation notice applies to controllers whose main activity is not processing special-category personal data, with fewer than 50 annual employees and an annual financial balance-sheet total below TRY 100 million. Different thresholds apply to controllers principally processing special-category data, and other exemptions may exist.",
          "Verify the entity’s accounting method, completed financial year, activity and exemption criteria with accounting and legal advisers. Exemption from the register does not remove the controller’s other data protection duties."
        ]
      },
      {
        "heading": "5. Assess AI tools and overseas transfers together",
        "paragraphs": [
          "Support bots, CRMs, analytics and foreign AI APIs may send contact details, conversation content or technical identifiers to providers. Document actual transmitted data, processing and access countries, subprocessors, retention, deletion and model-development terms. Use synthetic data instead of customer records during testing and avoid sending unnecessary identifiers.",
          "If personal data is transferred abroad, assess the current mechanisms under Article 9 separately. Adequacy, applicable safeguards and limited occasional-transfer exceptions have different requirements. When a Turkish KVKK standard contract is chosen, it must be notified to the Authority within five business days of signature. An EU standard contract or cookie consent alone does not establish a valid Turkish safeguard."
        ]
      },
      {
        "heading": "6. Technical checklist before release",
        "paragraphs": [
          "Map form fields and data flows; document purpose, lawful basis, recipients, retention and deletion. Disable cookies and SDKs requiring consent by default. Restrict access, test secure connections and prevent personal-data exposure on error paths. Keep evidence of preference changes and deletion operations.",
          "Penalties depend on the specific obligation breached and the circumstances; a maximum figure quoted on social media is not an automatic fine for every business. This guide is for technical planning and general information, not legal advice or a compliance guarantee. Obtain specialist review for entity-specific notices, transfer mechanisms and registration requirements."
        ]
      }
    ],
    "sources": [
      {
        "label": "KVKK — Principle Decision 2026/347 of 18 February 2026",
        "href": "https://www.kvkk.gov.tr/Icerik/8710/veri-sorumlulari-tarafindan-acik-riza-ve-aydinlatma-metinlerinin-ayri-ayri-duzenlenmesi-gerektigi-hakkinda-kisisel-verileri-koruma-kurulunun-18-02-2026-tarihli-ve-2026-347-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — Communiqué on the obligation to inform",
        "href": "https://www.kvkk.gov.tr/Icerik/4132/aydinlatma-yukumlulugunun-yerine-getirilmesinde-uyulacak-usul-ve-esaslar-hakkinda-teblig"
      },
      {
        "label": "KVKK — Cookie decision summary 2022/1358",
        "href": "https://www.kvkk.gov.tr/Icerik/7595/2022-1358"
      },
      {
        "label": "KVKK — Application of VERBIS registration exemptions",
        "href": "https://www.kvkk.gov.tr/Icerik/8577/kisisel-verileri-koruma-kurulunun-04-09-2025-tarihli-ve-2025-1572-sayili-kararinin-uygulama-esaslarina-iliskin-kamuoyu-duyurusu"
      },
      {
        "label": "KVKK — International personal data transfers",
        "href": "https://www.kvkk.gov.tr/Icerik/2053/Yurtdisina-Aktarim"
      },
      {
        "label": "KVKK — Generative AI and personal data protection guide",
        "href": "https://www.kvkk.gov.tr/Icerik/8547/uretken-yapay-zeka-ve-kisisel-verilerin-korunmasi-rehberi-15-soruda"
      },
      {
        "label": "KVKK — Standard contract notification guidance",
        "href": "https://www.kvkk.gov.tr/Icerik/8170/Yurt-Disina-Kisisel-Veri-Aktariminda-Kullanilacak-Standart-Sozlesmelerde-Dikkat-Edilmesi-Gereken-Hususlara-Iliskin-Kamuoyu-Duyurusu"
      }
    ],
    "relatedLabel": "Explore AI automation and controlled digital workflows",
    "relatedHref": "/en/ai-automation/",
    "published": "2027-01-02",
    "modified": "2027-01-02"
  },
  {
    "slug": "search-console-ai-visibility-measurement-2027",
    "title": "Search Console AI Visibility: 2027 Guide",
    "description": "Measure AI Overviews and AI Mode visibility with Google Search Console, compare reporting periods and track commercial outcomes.",
    "intro": "AI-powered search is changing the scope of SEO reporting. On 1 December 2026, Google expanded Search Console's generative AI reporting. For online businesses, visibility is only the beginning: reaching the right customer and turning visits into orders matters most.",
    "summary": [
      "Measure AI search visibility in dedicated reports.",
      "Compare equivalent 28-day periods.",
      "Evaluate pages, query groups and impression share together.",
      "Track clicks, visits and commercial outcomes separately."
    ],
    "sections": [
      {
        "heading": "What the new data tells you",
        "paragraphs": [
          "Google expanded its AI reports, adding clicks and average CTR to the previously impression-focused measurements. AI query groups and impression share are being introduced gradually. Groups combine related search intentions rather than exposing individual private queries.",
          "Impression share is the proportion of generative responses for a query group that contain a link to your property. Where available, the metric helps compare topic coverage; it is not overall market share or an exact ranking position."
        ]
      },
      {
        "heading": "Establish a 28-day baseline",
        "paragraphs": [
          "Record the last 28 days of impressions, clicks and CTR. Compare against the preceding equivalent period and note campaigns, seasonality and site changes. Continue to use existing performance reports if the AI fields are not yet available for your account.",
          "Track branded and non-branded product searches separately. Avoid subtracting numbers across reports with different scopes. Where available, evaluate reports for verified social and video properties separately as well."
        ]
      },
      {
        "heading": "Separate product and category pages",
        "paragraphs": [
          "Product pages serve purchase intent; categories and guides help people compare and research. Segmenting by page type helps identify where discoverability is improving.",
          "Keep inventory, prices, specifications and delivery information current. Publish useful answers to genuine customer questions instead of text written solely for search engines."
        ]
      },
      {
        "heading": "Connect clicks to commercial outcomes",
        "paragraphs": [
          "More impressions do not automatically lead to more visits or orders. Examine clicks, sessions, add-to-cart events and purchase rates together.",
          "Analytics and Search Console may cover different data populations. Assess channel, device and page results, and acknowledge cases where you cannot conclusively attribute the outcome to AI."
        ]
      },
      {
        "heading": "Build a repeatable improvement cycle",
        "paragraphs": [
          "Check crawl accessibility, mobile speed, original product information and answer quality. Prioritise pages gaining visibility but receiving relatively few clicks.",
          "Document changes and measure the next 28-day period. Search visibility and sales are not guaranteed; consistent measurement helps direct investment more effectively."
        ]
      }
    ],
    "relatedLabel": "Explore SEO, GEO, AEO and AIO visibility services",
    "relatedHref": "/en/search-visibility/",
    "sources": [
      {
        "label": "Google Search Central — Search Console updates, 1 December 2026",
        "href": "https://developers.google.com/search/blog/2026/12/search-generative-ai-insights"
      },
      {
        "label": "Google Search Central — AI optimisation guide",
        "href": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide"
      }
    ],
    "trSlug": "search-console-ai-gorunurluk-olcumu-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "ai-shopping-agents-ecommerce-readiness-2027",
    "title": "AI Shopping Agents: Ecommerce Readiness for 2027",
    "description": "Prepare your ecommerce store for AI-assisted shopping with accurate product catalogs, stock, delivery, returns and channel eligibility.",
    "intro": "Product research through AI offers a new alternative to conventional search and category browsing. Shopify’s Fall 2026 announcements illustrate an evolution from product discovery toward shopping experiences. Start with dependable product information for customers and platforms.",
    "summary": [
      "Distinguish discovery from checkout.",
      "Standardise your product catalogue.",
      "Verify channel and country eligibility.",
      "Measure inventory, orders and returns."
    ],
    "sections": [
      {
        "heading": "Discovery is not checkout",
        "paragraphs": [
          "An AI tool may recommend a product, direct someone to your store or help complete shopping through supported channels. Platforms do not all offer the same functions.",
          "Inclusion in a catalogue does not mean appearing in every AI answer. Establish which products can be discovered and purchased in each market."
        ]
      },
      {
        "heading": "Build a dependable product catalogue",
        "paragraphs": [
          "Maintain clear product names, accurate categories, variant attributes, quality images, price, stock and delivery information. Define each colour and size correctly.",
          "Use consistent brands, SKUs and genuine GTINs where available. Describe actual product features and terms of use without unsupported claims."
        ]
      },
      {
        "heading": "Verify channel eligibility",
        "paragraphs": [
          "Requirements differ across Shopify Agentic Storefronts. As of 27 December 2026, Shopify-powered checkout in Google AI Mode and Gemini is rolling out for eligible stores selling to the US, Canada or Australia. Stores can be based elsewhere; target-market and other eligibility conditions matter.",
          "Review Merchant Center linkage and product eligibility. Do not assume customers in Türkiye or Azerbaijan can access the same checkout. B2B-only, subscription-only and some other products may not be supported."
        ]
      },
      {
        "heading": "Delivery and after-sales processes",
        "paragraphs": [
          "Current shipping, returns and customer support policies help people make informed purchasing decisions. Make currency and delivery terms clear for every target market.",
          "Review catalogue publication settings particularly carefully if your B2B store hides wholesale prices. Prevent accidental exposure or mixing of retail and trade pricing and access rules."
        ]
      },
      {
        "heading": "Start small and measure",
        "paragraphs": [
          "Select a small group of products with reliable stock and well-defined attributes. Verify consistent prices and availability across product pages, catalogues and sales channels.",
          "Review visibility, visits, purchases and returns regularly. Respect each channel's measurement limitations; participation does not guarantee sales or AI recommendations."
        ]
      }
    ],
    "relatedLabel": "Explore Shopify store setup and ecommerce integrations",
    "relatedHref": "/en/shopify-store-setup/",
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
        "label": "Shopify — Google AI Mode and Gemini eligibility",
        "href": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google"
      }
    ],
    "trSlug": "ai-alisveris-ajanlarina-hazir-magaza-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "merchant-center-price-stock-mismatch-2027",
    "title": "Google Merchant Center price and stock checklist 2027",
    "description": "Diagnose and prevent Merchant Center price, availability and variant inconsistencies across your storefront, product feed and structured data.",
    "intro": "A product can be available in your store and still be disapproved in Merchant Center. As 2027 approaches, reliable product information is a foundation for both shopping discovery and paid acquisition. Fixing the underlying data flow is more sustainable than editing rejected records one by one.",
    "summary": [
      "The product page, submitted data and structured data must agree on price and stock.",
      "Map individual size, colour and capacity variants to stable product identifiers.",
      "Synchronise campaigns and currencies across your store and product data.",
      "Track approval rate, mismatch count and time to resolution every week."
    ],
    "sections": [
      {
        "heading": "Why do product prices disagree?",
        "paragraphs": [
          "Merchant Center compares your submitted price with the product landing page. A discrepancy between the initial rendered price, structured data and the submitted offer can cause disapproval. Incorrect sale dates or currency differences are common problems.",
          "Record the affected product ID, notification time and variant. Open that variant in a separate browser session and compare the displayed amount, currency, sale conditions and submitted price. Identify the source before changing the offer."
        ]
      },
      {
        "heading": "Use a single source for inventory and variants",
        "paragraphs": [
          "Availability should describe the specific option a customer can purchase. A shoe with one size sold out and other sizes in stock should not be represented by an inaccurate generic stock status.",
          "Maintain a stable SKU, appropriate product URL, accurate price and availability for every variant. ProductGroup structured data can help search systems connect related options. Include genuine GTINs when they exist, never invented identifiers."
        ]
      },
      {
        "heading": "Check promotions and multiple currencies",
        "paragraphs": [
          "Synchronise sale start and end dates, time zones and currencies in the store and submitted offer data. A store that shows EUR while its JSON-LD still indicates TRY is a useful example of what to check in international commerce.",
          "Present shipping and return conditions for the right destination. Shoppers should be able to confirm the offer they saw in the listing. Avoid maintaining independent price updates across apps and spreadsheets."
        ]
      },
      {
        "heading": "Keep submitted product information up to date",
        "paragraphs": [
          "Synchronise price and inventory changes through your supported integration, scheduled feed uploads or Merchant API where appropriate. Automatic item updates can help reduce temporary discrepancies, but are not a substitute for correcting the source data.",
          "Start with five affected SKUs. Correct the corresponding storefront and submitted records, then monitor recrawling and current product status. Request a review where appropriate after correcting the issue; do not assume approval is immediate."
        ]
      },
      {
        "heading": "A weekly 2027 monitoring plan",
        "paragraphs": [
          "Record total products, approved-product rate, price and inventory mismatches and the average time to resolution. Categorise disapprovals by the cause, such as stock, promotion scheduling or currency.",
          "QCT Commerce treats product pages and sales operations as part of the same system. Reliable information supports eligibility and a better buying experience. It does not guarantee placement in advertising, organic search or AI-generated results."
        ]
      }
    ],
    "relatedLabel": "Explore ecommerce infrastructure and product data integrations",
    "relatedHref": "/en/ecommerce/",
    "sources": [
      {
        "label": "Google Merchant Center — Fix mismatched product price",
        "href": "https://support.google.com/merchants/answer/12159029?hl=en"
      },
      {
        "label": "Google Merchant Center — Fix mismatched availability",
        "href": "https://support.google.com/merchants/answer/12470049"
      },
      {
        "label": "Google Search Central — Product variant structured data",
        "href": "https://developers.google.com/search/docs/appearance/structured-data/product-variants"
      }
    ],
    "trSlug": "merchant-center-fiyat-stok-uyumsuzlugu-2027",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },
  {
    "slug": "turkiye-ecommerce-outlook-2027-channel-strategy",
    "title": "Türkiye ecommerce outlook 2027: a data-led sales plan",
    "description": "Use Türkiye’s official 2025 ecommerce figures to plan your 2027 channel budget, contribution margin, mobile checkout and campaign operations.",
    "intro": "A 2027 ecommerce plan should be a measurable budget and operational decision, not a generic growth slogan. Türkiye’s Ministry of Trade published its 2025 ecommerce report on 12 May 2026, providing a useful starting point for interpreting the market. These are 2025 figures, not actual 2026 results or a forecast for 2027.",
    "summary": [
      "Total 2025 ecommerce volume exceeded TRY 4.57 trillion; retail volume reached TRY 2.46 trillion.",
      "Ecommerce represented 19.3% of overall trade, with 634,611 businesses operating online.",
      "Nominal market growth does not automatically mean higher real profits for your store.",
      "Build the 2027 budget around contribution margin, conversion, returns and repeat purchases."
    ],
    "sections": [
      {
        "heading": "What does the market data show?",
        "paragraphs": [
          "The Ministry reported that total 2025 ecommerce volume rose 52.2% year on year in lira terms and 28.9% in dollar terms, reaching USD 115.43 billion. Retail ecommerce volume was TRY 2.46 trillion and ecommerce represented 19.3% of overall trade.",
          "These are nominal amounts and market-level figures. Evaluate your own growth through unit volume, contribution per order, repeat purchase and customer acquisition cost. Market growth does not establish equal demand growth across every category."
        ]
      },
      {
        "heading": "Separate marketplace and owned-store economics",
        "paragraphs": [
          "Marketplaces can provide customer reach and operational convenience, but commissions, campaign participation, shipping and returns affect profitability. An owned store provides more direct control over customer experience and pricing, with its own acquisition and infrastructure costs.",
          "Compare contribution margin by SKU and channel after deducting product cost, fees, payments, shipping, returns and allocated advertising. The highest revenue channel is not necessarily the most economical one to grow."
        ]
      },
      {
        "heading": "Measure mobile checkout and payments",
        "paragraphs": [
          "The 2025 report attributed 62.5% of payments to cards. This supports the importance of testing the mobile product page, cart and checkout, but does not predict any one store’s conversion rate.",
          "Track add-to-cart, checkout start, successful purchase and return rates separately. Use real customer journeys to identify error messages, unexpected shipping costs, unnecessary fields and slow pages that interrupt purchase decisions."
        ]
      },
      {
        "heading": "Plan campaigns alongside stock and margin",
        "paragraphs": [
          "According to the Ministry, ecommerce volume in November 2025 rose 41.5% year on year, while the number of products and services sold increased 11.6%. The difference illustrates why revenue growth alone is an incomplete measure of campaign success.",
          "Set minimum contribution margin, available stock, return capacity and delivery timelines before a promotion. Assess contribution per order, new customer acquisition and profitable subsequent purchases, not just daily revenue."
        ]
      },
      {
        "heading": "Your first 90 days of 2027",
        "paragraphs": [
          "In month one, build a cost and conversion view of existing channels. In month two, resolve the three largest barriers in product data, mobile checkout and search visibility. In month three, shift budget selectively toward demonstrably effective categories.",
          "QCT Commerce combines infrastructure, measurement and visibility around these priorities. The appropriate scope depends on market, products and available data. A measurable plan is more useful than an unsubstantiated forecast or a sales guarantee."
        ]
      }
    ],
    "relatedLabel": "Plan your ecommerce infrastructure and channel strategy",
    "relatedHref": "/en/ecommerce/",
    "sources": [
      {
        "label": "Republic of Türkiye Ministry of Trade — 2025 ecommerce report, 12 May 2026",
        "href": "https://ticaret.gov.tr/duyurular/turkiyede-e-ticaretin-gorunumu-raporu-yayinlandi-12-05-2026"
      }
    ],
    "trSlug": "turkiye-e-ticaret-2027-pazar-ve-kanal-stratejisi",
    "published": "2026-12-27",
    "modified": "2026-12-27"
  },


  {
    "slug":"dynamic-seo-2026-seo-geo-aeo-aio","trSlug":"dinamik-seo-2026-seo-geo-aeo-aio",
    "title":"Dynamic SEO 2026: why SEO, GEO, AEO and AIO now work together",
    "description":"Move beyond one-off SEO with a monthly system driven by Search Console queries, technical health, content gaps and AI-search visibility.",
    "published":"2026-09-28","modified":"2026-09-28",
    "intro":"Search visibility is no longer a one-time keyword exercise. Technical SEO, real query data, content architecture, structured data, GEO, AEO and AIO work better as one continuous system.",
    "summary":["Dynamic SEO is a monthly improvement cycle, not a one-off setup.","SEO supports crawlability and intent; GEO supports generative discovery; AEO supports direct answers; AIO strengthens entity and content context.","Search Console data helps prioritise the next page or query to improve.","Publishing new articles alone is not enough; existing commercial pages must also improve."],
    "sections":[
      {"heading":"What is dynamic SEO?","paragraphs":["Dynamic SEO continuously reviews technical health, indexing, query data, content gaps, internal links, schema and conversion signals, then turns those findings into site improvements."]},
      {"heading":"How do SEO, GEO, AEO and AIO connect?","paragraphs":["SEO helps search engines crawl and evaluate pages. GEO improves source clarity for generative systems, AEO structures direct answers, and AIO keeps the business, services, evidence and machine-readable context consistent."]},
      {"heading":"What should happen every month?","paragraphs":["A useful cycle combines technical checks, Search Console analysis, priority-page optimisation, new evidence-led content, internal linking and conversion measurement."]},
      {"heading":"QCT Commerce dynamic SEO model","paragraphs":["SEO Care focuses on technical maintenance, Dynamic SEO adds content and query-led optimisation, and SEO Growth adds a stronger publishing and landing-page layer."]}
    ],
    "relatedLabel":"Explore Dynamic SEO, GEO, AEO and AIO","relatedHref":"/en/search-visibility/"
  },
  {
    "slug":"chatgpt-ads-2026-advertising-guide","trSlug":"chatgpt-ads-2026-reklam-verme",
    "title":"ChatGPT Ads 2026: Ads Manager, CPC, conversational intent and Sponsored Agents",
    "description":"Understand ChatGPT Ads, CPC buying, conversational intent, Sponsored Agents and the landing-page strategy required for AI-native advertising.",
    "published":"2026-09-28","modified":"2026-09-28",
    "intro":"ChatGPT Ads creates a different advertising context from classic keyword search. Users may already be comparing options or making a decision, so the ad and landing page need to match conversational intent rather than only a keyword.",
    "summary":["ChatGPT Ads supports self-serve Ads Manager with CPM, CPC and, for eligible accounts, oCPC objectives in 2026.","Sponsored Agents are currently in a limited alpha with selected advertisers and can extend an ad interaction into a business-sponsored conversational experience.","Specific benefit-led creative is more useful than generic slogans.","The landing page should continue the conversation with evidence, scope, qualification logic and a direct next step."],
    "sections":[
      {"heading":"How is ChatGPT Ads different?","paragraphs":["The surrounding conversation can provide richer intent than a simple keyword. Advertisers should think in terms of customer problems, decision context, offer fit and practical value."]},
      {"heading":"Ads Manager and CPC","paragraphs":["Self-serve campaign management with CPM, CPC and eligible oCPC objectives makes the channel easier to operate, but qualified enquiries and downstream value matter more than raw clicks."]},
      {"heading":"What are Sponsored Agents?","paragraphs":["Sponsored Agents are in limited alpha with selected advertisers and allow a user to continue into a business-sponsored conversational experience after engaging with an ad, creating a new layer between discovery and conversion."]},
      {"heading":"How should landing pages adapt?","paragraphs":["The page should continue the user's decision process with proof, clear scope, pricing or qualification logic, fast mobile UX and a strong CTA. SEO, GEO, AEO and AIO clarity also supports paid acquisition."]},
      {"heading":"Availability note","paragraphs":["Advertiser access and formats can evolve by market, so current Ads Manager eligibility and policy requirements should be verified before planning spend."]}
    ],
    "relatedLabel":"Discuss AI-native advertising and landing pages","relatedHref":"/en/meta-ads/"
  },
  {
    "slug":"oai-searchbot-chatgpt-search-visibility-2026","trSlug":"oai-searchbot-chatgpt-search-gorunurlugu-2026",
    "title":"OAI-SearchBot and ChatGPT Search visibility 2026: a technical checklist",
    "description":"Review robots.txt, OAI-SearchBot access, canonicals, CDN/firewall rules, indexing and multilingual signals for AI-search visibility.",
    "published":"2026-09-28","modified":"2026-09-28",
    "intro":"A page cannot become a useful AI-search source if the relevant crawler cannot reliably fetch it. robots.txt, firewall rules, response codes and canonical structure are therefore foundational checks.",
    "summary":["Search crawling and model-training preferences are separate concepts.","robots.txt, CDN/firewall and response codes should not block important public pages.","Technical access creates eligibility, not a visibility guarantee.","Multilingual sites need consistent crawler access, hreflang and canonical rules."],
    "sections":[
      {"heading":"Can the crawler reach the page?","paragraphs":["Important URLs should return usable responses, avoid accidental robots blocks and remain accessible through CDN and security layers."]},
      {"heading":"Separate search access from training preferences","paragraphs":["Different AI crawlers may serve different purposes. Website owners should manage those purposes intentionally instead of treating every AI bot as the same system."]},
      {"heading":"Why technical access is not enough","paragraphs":["Clear service definitions, original evidence, entity consistency, useful answers, internal links and trustworthy source pages still determine whether content is useful enough to surface."]},
      {"heading":"Multilingual technical consistency","paragraphs":["Language folders, hreflang, canonicals, sitemaps and localised content should point in the same direction rather than send conflicting signals."]}
    ],
    "relatedLabel":"Explore AI-search technical visibility","relatedHref":"/en/search-visibility/"
  },
  {
    "slug":"multimodal-search-seo-2026-visual-ai","trSlug":"multimodal-arama-seo-2026-gorsel-ai",
    "title":"Multimodal search SEO 2026: images, product data and AI discovery",
    "description":"Learn how product imagery, alt text, surrounding copy, structured data and visual evidence work together in multimodal search.",
    "published":"2026-09-28","modified":"2026-09-28",
    "intro":"Search is increasingly visual. A customer can begin with a photo, screenshot or scene rather than a typed query, which makes image context and structured product data more important.",
    "summary":["Alt text alone is not a complete visual-search strategy.","The page around the image needs clear product, service or use-case context.","Original product imagery and accurate attributes matter more for e-commerce discovery.","SEO, GEO, AEO and AIO should connect visual evidence with the same business entity story."],
    "sections":[
      {"heading":"What changes with multimodal search?","paragraphs":["Search systems increasingly combine text, images and context, so they need both the visual asset and the semantic page around it to agree."]},
      {"heading":"What should e-commerce teams do?","paragraphs":["Use original product imagery, consistent variants, accurate product attributes, descriptive categories, Product schema and clean internal links."]},
      {"heading":"Visual search for service businesses","paragraphs":["Original project photography, genuine location context and case-study evidence can make services easier for both users and search systems to understand."]},
      {"heading":"Why this belongs inside dynamic SEO","paragraphs":["Technical access, structured data, direct answers and visual evidence reinforce the same brand and service context, so multimodal optimisation is better treated as part of the wider SEO/GEO/AEO/AIO system."]}
    ],
    "relatedLabel":"Explore Dynamic SEO and AI visibility","relatedHref":"/en/search-visibility/"
  },

  {
    "slug": "marketplace-commission-rates-turkiye-2026",
    "trSlug": "pazaryeri-komisyon-oranlari-2026",
    "title": "Marketplace commission rates in Türkiye 2026: Trendyol, Hepsiburada, Amazon, n11 and Pazarama",
    "description": "Compare marketplace commission, service, advertising, logistics and return costs in Türkiye and calculate the real contribution margin per order.",
    "published": "2026-09-22",
    "modified": "2026-09-22",
    "intro": "High marketplace sales do not automatically mean high profit. Commission, service fees, campaigns, advertising, shipping, returns and product cost can compress the contribution left from each order.",
    "summary": [
      "Compare total order cost, not commission alone.",
      "Verify current Trendyol, Hepsiburada, Pazarama and other rates in the seller panel because terms vary by category and campaign.",
      "Amazon Türkiye officially lists category commissions generally ranging from 6% to 20%.",
      "n11 can apply marketing and marketplace service fees in addition to category commission.",
      "An owned e-commerce store can complement marketplaces by improving margin and customer-relationship control."
    ],
    "sections": [
      {
        "heading": "Why marketplace margin matters in 2026",
        "paragraphs": [
          "Türkiye's Ministry of Trade reported 2025 e-commerce volume above 4.57 trillion TL and more than 634,000 businesses active in e-commerce. Growth creates opportunity, but it also increases price, campaign and advertising competition."
        ]
      },
      {
        "heading": "Trendyol and Hepsiburada: use the current seller terms",
        "paragraphs": [
          "Commission and commercial terms can change by category, campaign and seller agreement. Use the current seller panel as the source of truth and compare total deductions, logistics, advertising and payment timing for the same SKU."
        ]
      },
      {
        "heading": "Amazon Türkiye commission rates",
        "paragraphs": [
          "Amazon Türkiye's official pricing page states that sales commissions generally range from 6% to 20% depending on category. Logistics and programme-specific charges may be additional."
        ]
      },
      {
        "heading": "n11 commission and service fees",
        "paragraphs": [
          "n11 publishes category-level commission tables. Its official support documentation also describes marketing service and marketplace service fees that can apply in addition to commission, so the visible commission percentage may not equal the total deduction."
        ]
      },
      {
        "heading": "Pazarama and ÇiçekSepeti",
        "paragraphs": [
          "Current category rates and commercial terms should be verified directly in each seller panel. Do not use a static third-party rate list as a permanent pricing assumption."
        ]
      },
      {
        "heading": "How to calculate marketplace contribution margin",
        "paragraphs": [
          "A practical operating formula is order revenue minus product cost, marketplace commission and service fees, logistics, advertising allocation, expected return/cancellation cost and other order-linked expenses. The remainder is contribution before fixed overhead and taxes."
        ]
      },
      {
        "heading": "Should you leave marketplaces for your own store?",
        "paragraphs": [
          "Usually not completely. Marketplaces can provide ready demand and discovery; an owned store gives more control over brand experience, customer relationship, SEO and AI-search visibility. A hybrid channel model is often more resilient."
        ]
      },
      {
        "heading": "Where to verify current data",
        "paragraphs": [
          "This guide was reviewed on 22 September 2026 using official sources from Türkiye's Ministry of Trade, Amazon Türkiye and n11. Marketplace terms can change, so current seller panels remain the final source for commercial decisions."
        ]
      }
    ],
    "relatedLabel": "Explore e-commerce and marketplace strategy",
    "relatedHref": "/en/ecommerce/"
  },
  {
    "slug": "ikas-pricing-2026-setup-theme-seo-costs",
    "trSlug": "ikas-fiyatlari-2026-kurulum-tema-seo-maliyetleri",
    "title": "ikas pricing 2026: package, setup, theme, SEO and additional costs",
    "description": "Plan ikas costs in Türkiye by separating the platform package, professional setup, theme work, product entry, SEO, integrations and third-party expenses.",
    "intro": "There is no single answer to “How much does ikas cost?” Platform subscription, professional setup, theme work, product migration, SEO and third-party services are different cost categories.",
    "summary": [
      "Separate the ikas platform fee from implementation service fees.",
      "Define theme, product entry, migration and integration scope before starting.",
      "SEO fields in the admin panel do not mean professional SEO is completed automatically.",
      "Calculate at least a 12-month total cost."
    ],
    "sections": [
      {
        "heading": "Why is ikas pricing not one number?",
        "paragraphs": [
          "An ikas project normally has at least two budgets: the platform package/licence and the professional work required to prepare the store for sales."
        ]
      },
      {
        "heading": "Professional ikas store setup",
        "paragraphs": [
          "QCT Commerce standard ikas setup starts at 24,900 TL and covers core store configuration, mobile layout, launch preparation and basic technical SEO checks."
        ]
      },
      {
        "heading": "Theme, products and migration",
        "paragraphs": [
          "Custom theme work, product entry, CSV cleanup, category matching, image fixes and redirects may add scope."
        ]
      },
      {
        "heading": "SEO and total ownership cost",
        "paragraphs": [
          "Professional SEO includes indexing, architecture, search intent, schema, internal links, Search Console and AI visibility. Compare at least 12 months of total cost."
        ]
      }
    ],
    "relatedLabel": "View ikas store setup",
    "relatedHref": "/en/ikas-store-setup/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "why-is-my-website-not-showing-on-google",
    "trSlug": "web-sitem-google-da-neden-cikmiyor",
    "title": "Why is my website not showing on Google? 2026 checklist",
    "description": "Diagnose Google visibility problems across indexing, Search Console, robots, canonical, content quality, internal links and entity signals.",
    "intro": "A website can fail to appear on Google for many reasons: indexing, canonical/noindex errors, weak content, poor internal links or unclear business context.",
    "summary": [
      "Check whether the page is indexed.",
      "Rule out robots, noindex, canonical and sitemap problems.",
      "Review Search Console at page level.",
      "Make sure the page directly answers the search need."
    ],
    "sections": [
      {
        "heading": "Can Google see the page?",
        "paragraphs": [
          "Start with URL Inspection, sitemap, robots, status codes and internal links."
        ]
      },
      {
        "heading": "Are canonical and URL structure correct?",
        "paragraphs": [
          "Duplicate URLs, parameters and incorrect canonical tags can make it unclear which page should be indexed."
        ]
      },
      {
        "heading": "Does the page answer the query?",
        "paragraphs": [
          "Keywords in the title are not enough; the page should answer the actual commercial question directly."
        ]
      },
      {
        "heading": "Are brand and local signals consistent?",
        "paragraphs": [
          "Company name, services, contact data, service area and structured data should not contradict each other."
        ]
      },
      {
        "heading": "A practical indexing and ranking workflow",
        "paragraphs": [
          "Start with the exact URL rather than a broad site diagnosis. Confirm that the page returns 200, is not blocked by robots or a noindex directive, declares the intended canonical URL, appears in the XML sitemap, and is reachable through internal links. Then use Search Console URL inspection to separate discovery and indexing problems from ranking problems. A page that is indexed but rarely shown needs a different response from a page Google has not selected for indexing.",
          "After the technical checks, compare the page with the search intent it is supposed to satisfy. The title, H1, opening answer, supporting evidence, internal links and structured data should all reinforce one clear topic. Avoid creating several near-identical pages for the same query. If multiple URLs compete for the same intent, consolidate or differentiate them before publishing more content."
        ]
      }
    ],
    "relatedLabel": "Explore SEO, GEO, AEO and AI visibility",
    "relatedHref": "/en/search-visibility/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "how-can-my-company-appear-in-chatgpt",
    "trSlug": "chatgpt-de-firmam-nasil-gorunur",
    "title": "How can my company appear in ChatGPT? AI visibility guide",
    "description": "Improve how your business is understood across ChatGPT, Claude, Gemini, Perplexity and AI search through entity clarity, useful content and crawlable sources.",
    "intro": "There is no single registration form or meta tag that guarantees a business will appear in ChatGPT or another AI system.",
    "summary": [
      "Keep company and service information consistent.",
      "Publish direct answers to real customer questions.",
      "Make structured data match visible content.",
      "Monitor brand, service and source-citation queries."
    ],
    "sections": [
      {
        "heading": "How can an AI system understand a company?",
        "paragraphs": [
          "Publicly accessible web pages and search results can provide context. The site should clearly state the company, services, market and contact route."
        ]
      },
      {
        "heading": "What do GEO, AEO and AIO do?",
        "paragraphs": [
          "GEO structures content for generative systems, AEO focuses on direct answers and AIO covers wider AI-assisted discovery."
        ]
      },
      {
        "heading": "Which pages strengthen AI visibility?",
        "paragraphs": [
          "Detailed services, pricing, comparisons, FAQs, case studies and current guides provide more useful context than generic claims."
        ]
      },
      {
        "heading": "Is schema enough?",
        "paragraphs": [
          "No. Structured data describes visible information; it does not replace strong content or external trust signals."
        ]
      },
      {
        "heading": "Build verifiable company signals, not AI-specific tricks",
        "paragraphs": [
          "There is no single submission form that guarantees a company will be mentioned by ChatGPT or another generative system. The durable work is to make the company easy to verify across the open web: use a consistent legal or trading name, clear service descriptions, stable contact details, expert pages, real project evidence, structured data and third-party references that agree with one another.",
          "Measure progress with signals you can actually observe. Track branded searches, non-branded long-tail queries, referral traffic from AI interfaces when it is available, citations or mentions discovered manually, and the quality of enquiries generated by those visits. Treat AI visibility as an extension of search and entity quality, not as a channel where a ranking position can be promised."
        ]
      }
    ],
    "relatedLabel": "Explore AI visibility and GEO",
    "relatedHref": "/en/search-visibility/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "website-pricing-2026-what-changes-the-cost",
    "trSlug": "web-sitesi-yaptirma-fiyatlari-2026",
    "title": "Website pricing 2026: what changes the cost?",
    "description": "Understand the scope items that change website, e-commerce and redesign pricing in Türkiye, including pages, products, integrations and migration.",
    "intro": "Two website projects that look similar can have very different costs because the real work includes architecture, mobile UX, content, integrations, SEO migration and QA.",
    "summary": [
      "Functions and content scope matter as much as page count.",
      "Products and integrations change e-commerce cost.",
      "Redesign should protect useful SEO and URL history.",
      "Separate licences and third-party costs."
    ],
    "sections": [
      {
        "heading": "What determines corporate website pricing?",
        "paragraphs": [
          "Information architecture, templates, mobile interface, content, forms, measurement, technical SEO and launch QA are core cost drivers."
        ]
      },
      {
        "heading": "What adds cost to e-commerce?",
        "paragraphs": [
          "Platform choice, product/variant count, product entry, payment/shipping integrations, category structure and migration affect scope."
        ]
      },
      {
        "heading": "Why can redesign be harder than a new site?",
        "paragraphs": [
          "Existing URLs, indexed pages, analytics and integrations need to be protected."
        ]
      },
      {
        "heading": "What should transparent pricing show?",
        "paragraphs": [
          "A proposal should separate the base scope, starting price, extras, licences and excluded work."
        ]
      },
      {
        "heading": "Compare proposals by scope, not only by the headline price",
        "paragraphs": [
          "A useful proposal should state the number of page templates, content responsibilities, revision limits, migration work, analytics setup, technical SEO, integrations, testing and launch support. It should also separate recurring third-party costs such as hosting, platform subscriptions, premium apps, payment fees and paid media from the agency or implementation fee. Without those boundaries, two prices that look comparable may describe very different projects.",
          "For e-commerce, ask how many products and variants are included, whether product copy and image preparation are included, what payment and shipping connections are covered, and how redirects will be handled if an existing store is moved. For multilingual sites, clarify whether the price covers only technical locale infrastructure or also professional translation and local market adaptation."
        ]
      }
    ],
    "relatedLabel": "View transparent starting prices",
    "relatedHref": "/en/pricing/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "ikas-vs-shopify-2026-turkiye",
    "trSlug": "ikas-mi-shopify-mi-2026",
    "title": "ikas vs Shopify 2026: comparison for Türkiye",
    "description": "Compare ikas and Shopify for businesses in Türkiye across payments, integrations, operations, international expansion, SEO and total ownership cost.",
    "intro": "There is no universal winner between ikas and Shopify. The better fit depends on local operations, support, international growth and the app ecosystem required.",
    "summary": [
      "Define sales countries, payment and operational needs first.",
      "Compare local integration convenience with global app depth.",
      "SEO depends on implementation quality.",
      "Calculate total ownership cost."
    ],
    "sections": [
      {
        "heading": "What matters for a Türkiye-focused business?",
        "paragraphs": [
          "Payment providers, shipping, e-invoice workflows, marketplaces, support language and team capability matter."
        ]
      },
      {
        "heading": "When can Shopify make more sense?",
        "paragraphs": [
          "Shopify can suit multi-country selling and brands that need a broad global app and developer ecosystem."
        ]
      },
      {
        "heading": "When can ikas make more sense?",
        "paragraphs": [
          "ikas can suit businesses prioritising local support, Turkish-market integrations and lower technical overhead."
        ]
      },
      {
        "heading": "Which is better for SEO?",
        "paragraphs": [
          "Neither platform produces SEO results automatically; architecture, content, schema and performance matter more."
        ]
      },
      {
        "heading": "Use a 12-month operating model before choosing",
        "paragraphs": [
          "Do not compare ikas and Shopify only by the monthly subscription. Build a 12-month model that includes the base plan, theme work, apps, payment processing, local integrations, product operations, developer support, internationalisation and the staff time needed to run the store. A platform with a lower licence fee can still be more expensive if it requires manual work or custom integrations for everyday operations.",
          "Also test the business-critical flows before committing: payment providers, shipping, invoicing, returns, stock sync, product feeds, analytics, consent management and marketplace connections. If international expansion matters, check currencies, languages, tax handling and the availability of local payment methods in each target market rather than assuming the platform name alone solves cross-border commerce."
        ]
      }
    ],
    "relatedLabel": "Explore e-commerce setup options",
    "relatedHref": "/en/ecommerce/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "why-mobile-ecommerce-sites-do-not-convert",
    "trSlug": "mobil-e-ticaret-sitesi-neden-satis-yapmiyor",
    "title": "Why mobile e-commerce sites do not convert: 2026 guide",
    "description": "Diagnose mobile e-commerce friction across speed, navigation, filters, variants, cart and checkout and improve conversion with real-device QA.",
    "intro": "An e-commerce site can look good on desktop and lose sales on mobile because navigation, variants, delivery information and checkout friction combine.",
    "summary": [
      "Test navigation, search and filters on real phones.",
      "Keep price, variant, delivery and CTA near the decision area.",
      "Reduce cart and checkout friction.",
      "Read performance together with conversion data."
    ],
    "sections": [
      {
        "heading": "What does the user see in the first 10 seconds?",
        "paragraphs": [
          "The customer should quickly understand the product, price or primary value and next action."
        ]
      },
      {
        "heading": "Do menu, search and filters actually work?",
        "paragraphs": [
          "Touch targets, closing behaviour, background scroll and category access need real-device tests."
        ]
      },
      {
        "heading": "Critical product-page friction",
        "paragraphs": [
          "Variants, stock, delivery, returns and payment information should be understandable before add-to-cart."
        ]
      },
      {
        "heading": "Why is checkout abandoned?",
        "paragraphs": [
          "Unexpected shipping, forced accounts, long forms and unclear errors can increase abandonment."
        ]
      },
      {
        "heading": "Diagnose mobile conversion with the full funnel",
        "paragraphs": [
          "A slow page is only one possible cause of weak mobile sales. Review the entire funnel from landing page to successful payment: traffic source, search or category navigation, product discovery, variant selection, delivery information, add-to-cart, cart editing, checkout, payment errors and the confirmation step. One broken or confusing stage can erase the benefit of a fast visual design.",
          "Segment analytics by device and traffic source instead of reading a single site-wide conversion rate. Compare product-view to add-to-cart, add-to-cart to checkout, and checkout to purchase. Then reproduce the biggest drop on real phones and slower mobile networks. This turns redesign decisions into testable hypotheses instead of subjective visual changes."
        ]
      }
    ],
    "relatedLabel": "Explore e-commerce and mobile improvements",
    "relatedHref": "/en/ecommerce/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "shopify-store-setup-guide-turkiye",
    "trSlug": "shopify-magaza-kurma-rehberi",
    "title": "Shopify store setup in Türkiye: what to plan before launch",
    "description": "Plan Shopify in Türkiye across platform fit, products, categories, payments, shipping, mobile UX, analytics and launch QA.",
    "intro": "Setting up Shopify is more than choosing a theme and uploading products. Platform fit, payments, shipping, product structure, mobile UX and operations should be planned together.",
    "summary": [
      "Evaluate whether Shopify fits the business model.",
      "Define product, category, payment and delivery flows before design.",
      "Test mobile shopping with real order scenarios.",
      "Plan analytics with accurate events."
    ],
    "sections": [
      {
        "heading": "Who is Shopify suitable for?",
        "paragraphs": [
          "Shopify can suit businesses that want lower technical maintenance and central product/order management."
        ]
      },
      {
        "heading": "How should products and categories be prepared?",
        "paragraphs": [
          "Categories and filters should follow how customers search rather than internal stock logic."
        ]
      },
      {
        "heading": "Payment, shipping and launch tests",
        "paragraphs": [
          "Verify provider compatibility and test purchase, failed payment, notifications, redirects and indexing before launch."
        ]
      },
      {
        "heading": "Launch with an operational checklist, not only a design checklist",
        "paragraphs": [
          "Before launch, place real test orders through every important payment and delivery path. Verify taxes, shipping thresholds, discount rules, inventory changes, confirmation emails, failed-payment recovery, refund handling and the data sent to analytics. A visually finished store is not commercially ready if the team cannot reliably fulfil, cancel or refund an order.",
          "Protect search visibility during launch as well. Check indexability, canonical URLs, product and collection metadata, internal links, structured data, sitemap output and redirects from any previous platform. If the store replaces an existing site, preserving useful URLs and mapping retired pages is usually more important than launching every new design element on day one."
        ]
      }
    ],
    "relatedLabel": "View Shopify store setup",
    "relatedHref": "/en/shopify-store-setup/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "common-ecommerce-mistakes",
    "trSlug": "e-ticarette-yapilan-hatalar",
    "title": "Common e-commerce mistakes that weaken the sales journey",
    "description": "Review common e-commerce problems across audience fit, product information, mobile usability, checkout trust and measurement.",
    "intro": "E-commerce problems rarely come from one bad button. Unclear offers, weak product information, difficult mobile use and missing measurement often work together.",
    "summary": [
      "Make the offer relevant to a specific customer need.",
      "Answer decision questions on product pages.",
      "Test mobile flows on real devices.",
      "Measure conversion steps correctly."
    ],
    "sections": [
      {
        "heading": "Unclear audience and weak product explanation",
        "paragraphs": [
          "Homepage, category and ad messages should align around the same customer problem."
        ]
      },
      {
        "heading": "Mobile and checkout friction",
        "paragraphs": [
          "Responsive layout is not the same as mobile usability; filters, variants, cart and checkout need real-device tests."
        ]
      },
      {
        "heading": "Changing things without measurement",
        "paragraphs": [
          "Without product-view, add-to-cart, checkout and purchase data, changes create more uncertainty."
        ]
      },
      {
        "heading": "Turn the audit into a prioritised conversion plan",
        "paragraphs": [
          "Do not fix every e-commerce issue at the same time. Separate blockers from improvements. Payment failures, broken mobile navigation, missing delivery information, unavailable variants and incorrect tracking are blockers because they directly prevent a purchase or hide what is happening. Cosmetic changes and optional features should come later unless data shows that they address a major customer objection.",
          "For each change, define the metric that should move and the segment that should be affected. A better filter may improve category-to-product progression, clearer delivery information may improve add-to-cart, and a shorter checkout may improve checkout-to-purchase. This makes the improvement programme measurable and prevents endless redesign without commercial evidence."
        ]
      }
    ],
    "relatedLabel": "Explore our e-commerce approach",
    "relatedHref": "/en/ecommerce/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "move-from-marketplaces-to-your-own-store",
    "trSlug": "pazaryerinden-kendi-sitene-gecis",
    "title": "Move from marketplaces to your own e-commerce channel without unnecessary risk",
    "description": "Plan a controlled move from marketplaces to your own online store by comparing channel roles, costs, customer data and operations.",
    "intro": "Building your own e-commerce website does not mean immediately leaving marketplaces. A healthier approach builds direct sales gradually.",
    "summary": [
      "Give each channel a clear role.",
      "Compare total costs rather than commission alone.",
      "Handle customer data with appropriate permission.",
      "Plan product, stock and order operations first."
    ],
    "sections": [
      {
        "heading": "When does your own store make sense?",
        "paragraphs": [
          "A direct store becomes useful when the brand needs deeper product explanation, experience control, measurement or repeat-purchase management."
        ]
      },
      {
        "heading": "Cost and operational comparison",
        "paragraphs": [
          "Platform, payment, advertising, content, support, returns and team workload should be considered together."
        ]
      },
      {
        "heading": "Lower-risk transition plan",
        "paragraphs": [
          "Start with a limited product range and validate payment, shipping, stock and notifications before scaling traffic."
        ]
      },
      {
        "heading": "Run marketplaces and your own store as a portfolio",
        "paragraphs": [
          "The transition does not have to be a binary decision. Marketplaces can remain acquisition and demand-discovery channels while the owned store handles richer product education, bundles, repeat purchase, first-party measurement and brand experience. Assign each channel a role and compare contribution margin after all variable costs instead of judging channels only by gross revenue.",
          "Move operational complexity gradually. Start with a controlled product range, synchronise stock, validate payment and fulfilment, test customer service workflows and confirm that returns can be processed cleanly. Only then increase paid media and direct traffic. A phased migration protects cash flow and exposes operational gaps before they affect the full catalogue."
        ]
      }
    ],
    "relatedLabel": "Explore e-commerce platform options",
    "relatedHref": "/en/ecommerce/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "ai-overviews-geo-aeo-aio-seo-guide",
    "trSlug": "ai-overviews-geo-aio-seo-rehberi",
    "title": "Google AI Overviews, GEO, AEO and AIO: 2026 visibility guide",
    "description": "A practical framework for classic SEO and AI-assisted discovery covering technical SEO, answer-first content, structured data, entities and measurement.",
    "intro": "Search visibility is no longer only about ranking for one keyword. Pages need to answer clear questions and provide verifiable entity information.",
    "summary": [
      "Keep technical SEO ahead of GEO and AIO work.",
      "Give each page a clear search intent and answer.",
      "Use structured data only when it matches visible content.",
      "Keep brand and source signals consistent."
    ],
    "sections": [
      {
        "heading": "What is the difference between SEO, GEO, AEO and AIO?",
        "paragraphs": [
          "SEO provides crawlability and indexing, AEO structures direct answers, GEO helps generative systems understand context and AIO covers broader AI discovery."
        ]
      },
      {
        "heading": "How should content be prepared?",
        "paragraphs": [
          "Use question-led headings, a concise answer early, then conditions, exceptions and implementation detail."
        ]
      },
      {
        "heading": "Is structured data enough?",
        "paragraphs": [
          "No. Schema cannot compensate for weak visible content."
        ]
      },
      {
        "heading": "How should success be measured?",
        "paragraphs": [
          "Combine clicks and rankings with branded searches, long-tail visibility, qualified enquiries and AI referrals where measurable."
        ]
      },
      {
        "heading": "Create evidence that both search engines and people can verify",
        "paragraphs": [
          "Strong AI-search visibility depends on the same fundamentals that make a business understandable to a careful buyer. Keep company identity, services, locations, contact details and expertise consistent across the site. Support claims with case studies, named processes, pricing or scope where appropriate, author information and external references. Structured data should describe that visible evidence rather than invent information that users cannot see.",
          "For content, answer the primary question early and then add the conditions, exceptions, examples and decision criteria that make the answer useful. Internal links should connect related entities and services naturally. This gives crawlers a clearer model of the site and gives generative systems more context to decide when the page is relevant to a specific question."
        ]
      }
    ],
    "relatedLabel": "Explore SEO, GEO, AEO and AIO",
    "relatedHref": "/en/search-visibility/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "ai-product-descriptions-for-seo-and-sales",
    "trSlug": "yapay-zeka-ile-urun-aciklamasi-hazirlama",
    "title": "AI product descriptions for SEO and sales: a controlled method",
    "description": "Use AI for product descriptions without creating duplicate, inaccurate or weak content by combining structured product data, templates and human review.",
    "intro": "AI can speed up product descriptions, but raw output copied across many products can create inaccurate and repetitive pages.",
    "summary": [
      "Define the source of truth for product data first.",
      "Use separate templates by category.",
      "Require human and product-owner review.",
      "Optimise for search intent and decision information."
    ],
    "sections": [
      {
        "heading": "What product data should be provided to AI?",
        "paragraphs": [
          "Product name, model, material, dimensions, compatibility, use, care, delivery and warranty should be structured."
        ]
      },
      {
        "heading": "What should a strong product description contain?",
        "paragraphs": [
          "Use a concise value proposition, core features, use case, technical detail, delivery/returns and relevant FAQs."
        ]
      },
      {
        "heading": "How do you reduce duplicate-content risk?",
        "paragraphs": [
          "Use real variant differences from structured data instead of changing adjectives in one template."
        ]
      },
      {
        "heading": "Pre-publication checklist",
        "paragraphs": [
          "Verify technical accuracy, readability, internal links, mobile display and conversion elements before publishing."
        ]
      },
      {
        "heading": "Use a governed content workflow at catalogue scale",
        "paragraphs": [
          "For a large catalogue, separate product facts from generated marketing copy. Keep verified attributes such as material, dimensions, compatibility, ingredients, warranty and care instructions in structured fields. The generation step should read only approved facts and category-specific rules. This reduces hallucination risk and makes it possible to update one source field without manually rewriting hundreds of pages.",
          "Add human review where the cost of an error is high. Regulated claims, safety information, medical or nutritional language, technical compatibility and legal guarantees should never be published solely because a model generated them. Quality control should also check duplicate phrasing, internal links, title and meta consistency, readability and whether the final text actually helps the shopper choose."
        ]
      }
    ],
    "relatedLabel": "Explore e-commerce content and product architecture",
    "relatedHref": "/en/ecommerce/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "whatsapp-sales-automation-guide",
    "trSlug": "whatsapp-satis-otomasyonu-rehberi",
    "title": "How to build WhatsApp sales automation: B2B guide",
    "description": "Build a human-controlled WhatsApp sales system that captures context, routes qualified enquiries, supports follow-up and avoids uncontrolled bot behaviour.",
    "intro": "WhatsApp sales automation is not about endless bot replies. A useful system captures context, answers repeatable questions, routes opportunities and makes follow-up visible.",
    "summary": [
      "Define enquiry types and ownership before automating.",
      "Carry website and campaign context into WhatsApp.",
      "Set clear bot limits and human handoff rules.",
      "Plan permission and measurement from the start."
    ],
    "sections": [
      {
        "heading": "What problem does WhatsApp sales automation solve?",
        "paragraphs": [
          "Slow response, missing information, wrong routing and forgotten follow-up can turn demand into lost sales."
        ]
      },
      {
        "heading": "How should the core flow be designed?",
        "paragraphs": [
          "Collect only genuinely needed information and let the customer reach a person when appropriate."
        ]
      },
      {
        "heading": "How does it connect with websites and ads?",
        "paragraphs": [
          "Campaigns and service pages can use different starting messages or source labels."
        ]
      },
      {
        "heading": "Which metrics matter?",
        "paragraphs": [
          "Track first-response time, qualified enquiry rate, quotation, conversion and unanswered conversations."
        ]
      },
      {
        "heading": "Design the handoff and failure paths before automating",
        "paragraphs": [
          "A WhatsApp automation is only useful if the customer can reach a person when the situation no longer fits the scripted flow. Define clear handoff rules for qualified opportunities, complaints, payment questions, custom quotations and messages the system cannot classify. The sales team should receive the conversation context, source page and captured fields so the customer does not have to repeat everything.",
          "Plan failure handling as carefully as the happy path. Decide what happens when an API is unavailable, a CRM write fails, a message is duplicated or no sales representative responds within the target time. Logging, alerts and manual recovery steps turn an automation from a demo into an operational sales system."
        ]
      }
    ],
    "relatedLabel": "Explore WhatsApp sales systems",
    "relatedHref": "/en/whatsapp-sales/",
    "published": "2026-09-21",
    "modified": "2026-09-21"
  },
  {
    "slug": "shopify-turkey-payment-gateways-commissions-2026",
    "trSlug": "shopify-turkiye-sanal-pos-komisyonlari-2026",
    "title": "Shopify Türkiye Payment Gateways & Commissions 2026: iyzico, PayTR, Stripe",
    "description": "Compare Shopify transaction fees, iyzico and PayTR installment commissions, and international Stripe structures for selling from Türkiye in 2026.",
    "intro": "For brands launching a Shopify store in Türkiye, the real cost driver is rarely the monthly subscription—it is the combined impact of local virtual POS rates and Shopify’s third-party transaction fee on unit economics. Because Shopify Payments is not natively supported in Türkiye, every domestic card transaction must be modeled with both the local gateway commission and Shopify’s plan-based external gateway fee.",
    "summary": [
      "Because Shopify Payments is not locally active in Türkiye, domestic stores connect a BDDK-licensed third-party gateway such as iyzico, PayTR, or GarantiPay.",
      "Shopify’s plan-based third-party transaction fee (0.6% to 2% depending on plan tier) stacks on top of the payment provider’s processing and installment rate.",
      "Domestic TRY sales with local installments are typically handled via iyzico or PayTR, while cross-border brands operating through a US, UK, or EU entity can simplify multi-currency checkout with Stripe or Shopify Payments.",
      "Once monthly GMV crosses a predictable threshold, upgrading from Basic to Grow or Advanced can pay for itself purely through the reduction in external transaction fees."
    ],
    "sections": [
      {
        "heading": "How the Shopify Türkiye payment architecture works",
        "paragraphs": [
          "A Shopify store registered under a Turkish tax entity processes domestic cards through a BDDK-licensed payment institution such as iyzico or PayTR. At checkout, the buyer completes payment either via a hosted secure payment screen or a supported embedded flow configured for 3D Secure compliance.",
          "Total payment cost per order consists of two separate layers: the payment provider’s single-payment or installment commission and Shopify’s third-party transaction fee tied to your subscription tier. Modeling both layers alongside refund rates and settlement timing (valor) before launch prevents hidden margin erosion."
        ]
      },
      {
        "heading": "When to choose iyzico, PayTR, or Stripe",
        "paragraphs": [
          "The right payment stack depends on whether your primary revenue comes from domestic Turkish buyers, international customers, or a hybrid model. iyzico is widely chosen for fast onboarding, broad Turkish installment coverage, and mature Shopify compatibility when launching quickly.",
          "PayTR is often preferred by higher-volume TRY stores looking for competitive negotiated commission rates and next-day or weekly settlement options. Stripe—available when operating through a foreign legal entity in the US, UK, or EU—unlocks Apple Pay, local European payment methods, and cleaner USD/EUR/GBP settlement while reducing cross-border checkout friction."
        ]
      },
      {
        "heading": "Choosing the right Shopify plan by monthly GMV",
        "paragraphs": [
          "Many merchants stay on Shopify Basic too long without calculating the break-even point of external transaction fees. When monthly turnover passes the threshold where a 1% fee reduction exceeds the monthly subscription gap, moving to Grow or Advanced lowers net payment cost automatically.",
          "Before finalizing store architecture, map your average order value, share of installment orders, return percentage, and domestic versus export revenue split. Aligning the Shopify plan, gateway contract, and currency setup at launch avoids costly mid-scale replatforming."
        ]
      }
    ],
    "relatedLabel": "Explore Shopify store architecture",
    "relatedHref": "/en/shopify-store-setup/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  },
  {
    "slug": "micro-export-etgb-ecommerce-turkey-guide-2026",
    "trSlug": "mikro-ihracat-etgb-e-ihracat-rehberi-2026",
    "title": "Micro-Export (ETGB) E-Commerce Guide from Türkiye 2026: VAT Refund & Shipping",
    "description": "How Turkish manufacturers and brands export online via ETGB up to 300 kg and €15,000 with 0% VAT invoicing, express couriers, and localized storefronts.",
    "intro": "For Turkish manufacturers and D2C brands, the fastest path to earning foreign currency online is micro-export under the Electronic Commerce Customs Declaration (ETGB). By dispatching eligible orders through authorized express couriers without traditional customs broker overhead, companies can issue zero-rated export invoices and benefit from VAT refund and export tax incentives.",
    "summary": [
      "Shipments up to 300 kg in gross weight and €15,000 in invoice value can be exported under ETGB via authorized express carriers.",
      "Micro-export invoices are issued at 0% VAT, allowing eligible producers and merchants to pursue input VAT recovery on production and procurement costs.",
      "Localized product pages, native currency display, and upfront customs duty clarity (DDP or transparent DAP) significantly reduce international checkout abandonment.",
      "Cross-border shipping rates and return logistics must be priced into unit margins from day one so gross foreign-currency revenue translates into real net profit."
    ],
    "sections": [
      {
        "heading": "ETGB micro-export limits and invoicing workflow",
        "paragraphs": [
          "To qualify for micro-export under ETGB, each shipment must remain within the 300 kg weight cap and €15,000 invoice ceiling and represent a final commercial sale. E-invoice taxpayers issue an e-archive or e-export invoice at 0% VAT with accurate HS (GTIP) codes and transmit it to authorized express operators such as DHL, FedEx, UPS, or PTS.",
          "The authorized carrier files the electronic customs declaration on behalf of the exporter and delivers the confirmed ETGB record needed by your accountant for VAT refund reconciliation and export incentive reporting. Clean SKU-to-HS code mapping in your store backend keeps fulfillment fast and audit-ready."
        ]
      },
      {
        "heading": "Four technical details that drive cross-border conversion",
        "paragraphs": [
          "Simply translating a Turkish storefront into English rarely produces consistent international sales. Cross-border buyers evaluate trust through four operational signals: local currency pricing paired with realistic country-specific delivery windows (for example, 3–5 business days to Germany), transparent customs duty handling (DDP or clear pre-checkout tax disclosure), and familiar international payment methods such as global cards, Apple Pay, or local wallets.",
          "On the organic discovery side, each target market needs clean URL separation, reciprocal hreflang tags, localized search terminology, and structured product schema (price, availability, shipping details). Without this technical foundation, search engines struggle to serve the right currency and language version to international buyers."
        ]
      },
      {
        "heading": "Marketplaces versus your own e-export storefront",
        "paragraphs": [
          "International marketplaces such as Amazon or Etsy can help validate early demand in new geographies, yet relying solely on marketplace traffic limits brand equity, customer data ownership, and repeat-purchase margins due to recurring referral and fulfillment fees.",
          "The most resilient export strategy builds a dedicated multilingual e-commerce storefront alongside marketplace channels. Owning your direct channel lets you capture B2C and wholesale inquiries, build retention flows, and protect unit economics as international volume scales."
        ]
      }
    ],
    "relatedLabel": "Explore multilingual e-commerce for exporters",
    "relatedHref": "/en/exporters/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  },
  {
    "slug": "b2b-wholesale-ecommerce-portal-setup-2026",
    "trSlug": "b2b-toptan-satis-e-ticaret-sitesi-nasil-kurulur",
    "title": "How to Build a B2B Wholesale & Dealer E-Commerce Portal (2026 Guide)",
    "description": "B2B portal architecture for manufacturers and distributors: dealer-only pricing, MOQ rules, quick SKU order tables, credit limits, and ERP sync.",
    "intro": "Many manufacturers and wholesale distributors still collect dealer orders through WhatsApp threads, static PDF catalogs, and manual Excel sheets. As SKU count and dealer volume grow, that workflow creates pricing discrepancies, stock conflicts, and repetitive order entry that traps sales teams in clerical work instead of account growth. A purpose-built B2B dealer portal eliminates manual bottlenecks.",
    "summary": [
      "A B2B portal does not have to expose wholesale prices publicly; approved dealers log in to view contract-specific price lists.",
      "Minimum order quantities (MOQ), case-pack multiples, and tiered volume discounts should be enforced automatically at cart level.",
      "Open-account credit limits, deferred payment terms, bank transfer notifications, and proforma RFQ workflows differ fundamentally from retail checkout.",
      "Without reliable ERP or accounting synchronization for live stock and balances, dealers lose trust in the portal and revert to phone and WhatsApp ordering."
    ],
    "sections": [
      {
        "heading": "How B2B wholesale architecture differs from retail B2C",
        "paragraphs": [
          "A retail B2C storefront is optimized to guide an individual shopper toward a fast one- or two-item checkout. In B2B wholesale, the same repeat buyer orders 20 to 50 SKUs every week using product codes, case quantities, and contracted discount tiers.",
          "Because repeat ordering speed determines adoption, a B2B portal prioritizes SKU search, bulk quantity entry tables, and one-click reordering from past invoices over decorative retail merchandising. Reducing order placement from 30 minutes of phone calls to 3 minutes self-service directly increases order frequency."
        ]
      },
      {
        "heading": "Five core modules every operational B2B portal needs",
        "paragraphs": [
          "A dealer portal that teams actually adopt in daily operations combines five connected layers: gated dealer registration with admin approval so wholesale pricing stays private; customer-group discount matrices with automatic carton or pallet MOQ rules; and a quick-order SKU grid paired with one-click reorder from order history.",
          "On the financial and operational side, the checkout must support corporate cards, wire/EFT confirmation, open-account credit limits, and proforma or RFQ quote requests—backed by real-time inventory and current-account synchronization with ERP systems such as Logo, Mikro, Netsis, or your existing accounting stack."
        ]
      },
      {
        "heading": "Winning new distributors on Google while serving existing dealers",
        "paragraphs": [
          "Keeping wholesale prices behind a dealer login does not mean hiding your entire catalog from search engines. Category hubs, technical specifications, product data sheets, and dealership application pages should remain cleanly crawlable and indexable on Google.",
          "When structured with clear technical intent and internal links, your B2B portal operates simultaneously as a self-service ordering engine for current dealers and a continuous organic acquisition channel that attracts new domestic and international distributors."
        ]
      }
    ],
    "relatedLabel": "Explore B2B distributor web systems",
    "relatedHref": "/en/distributors-b2b/",
    "published": "2026-11-15",
    "modified": "2026-11-19"
  }
];
export function getArticleEn(slug:string){const a=articlesEn.find(x=>x.slug===slug);if(!a)throw new Error('English article not found: '+slug);return a}