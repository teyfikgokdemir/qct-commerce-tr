// Editorial overrides for priority landing pages. Unlisted routes keep the shared copy.
const ankara = {
  'seo-geo': {
    tr: {
      lead: 'Ankara’daki B2B sitelerde SEO’ya tarama ve indeks kontrolüyle başlıyoruz. Ardından hizmet sayfalarını ve ziyaretçilerin teklif alma yolunu inceliyoruz.',
      next: { href: '/audit/', label: 'Tek seferlik SEO denetiminin kapsamını inceleyin' },
    },
    en: {
      lead: 'For B2B sites in Ankara, we start with crawlability and indexing. Then we review your service pages and how visitors can request a quote.',
      next: { href: '/en/audit/', label: 'See what the one-off SEO audit covers' },
    },
  },
  'web-tasarim': {
    tr: {
      lead: 'Ankara’daki B2B işletmeler için mobil uyumlu kurumsal siteler tasarlıyoruz. Hizmetlerinizi, referanslarınızı ve teklif formunu ziyaretçinin kolayca bulacağı bir yapıda topluyoruz.',
      next: { href: '/tr/araclar/web-sitesi-fiyat-hesaplama/', label: 'Web sitesi için başlangıç maliyetini hesaplayın' },
    },
    en: {
      lead: 'We build mobile-friendly corporate websites for B2B businesses in Ankara. We make your services, case studies and enquiry form easy to find.',
      next: { href: '/en/pricing/', label: 'Compare published corporate website prices' },
    },
  },
};

export function getLocationServiceIntro(market: string, service: string, lang: 'tr' | 'en') {
  if (market !== 'ankara' || (service !== 'seo-geo' && service !== 'web-tasarim')) return undefined;
  return ankara[service][lang];
}
