export type PortfolioLocale = 'tr' | 'en' | 'az';

type PortfolioProject = {
  id: string;
  name: string;
  sector: Record<PortfolioLocale, string>;
  label: Record<PortfolioLocale, string>;
  url?: string;
};

export const addedProjects: PortfolioProject[] = [
  { id: 'yzb-global-foods', name: 'YZB Global Foods', sector: { tr: "Çok dilli B2B gıda sitesi", en: "Multilingual B2B food website", az: "Çoxdilli B2B qida saytı" }, label: { tr: "Tarım ve gıda ürünlerini altı dilde sunan B2B dijital katalog ve kurumsal web sitesi.", en: "A six-language corporate website and B2B digital catalogue for agricultural and food products.", az: "Kənd təsərrüfatı və qida məhsullarını altı dildə təqdim edən korporativ sayt və B2B rəqəmsal kataloq." }, url: 'https://yzbglobalfoods.com/' },
  { id: 'ctseg', name: 'CTSEG', sector: { tr: "Kurumsal B2B web sitesi", en: "Corporate B2B website", az: "Korporativ B2B saytı" }, label: { tr: "Uluslararası tedarik ve ticaret hizmetlerini sektörlere ve dillere göre düzenleyen kurumsal web çalışması.", en: "A multilingual corporate website that organises sourcing and trade services by sector.", az: "Təchizat və ticarət xidmətlərini sektorlar və dillər üzrə təqdim edən korporativ sayt." }, url: 'https://ctseg.com.tr/' },
  { id: 'qctstudio', name: 'QCT Studio', sector: { tr: "Çok dilli stüdyo sitesi", en: "Multilingual studio website", az: "Çoxdilli studiya saytı" }, label: { tr: "Stüdyo hizmetlerini ve bölgesel başvuru yollarını çok dilli bir web sitesinde bir araya getiren çalışma.", en: "A multilingual website bringing the studio’s services and regional enquiry paths together.", az: "Studiyanın xidmətlərini və regional müraciət yollarını birləşdirən çoxdilli sayt." }, url: 'https://qctstudio.com/' },
  { id: 'olivon', name: 'Olivon', sector: { tr: "Dijital ajans sitesi", en: "Digital agency website", az: "Rəqəmsal agentlik saytı" }, label: { tr: "Web, e-ticaret ve dijital büyüme hizmetlerini bir araya getiren ajans sitesi.", en: "An agency website presenting web, e-commerce and digital growth services.", az: "Veb, e-ticarət və rəqəmsal inkişaf xidmətlərini təqdim edən agentlik saytı." }, url: 'https://olivon.com.tr/' },
  { id: 'mythborn', name: 'Mythborn', sector: { tr: "Kültür ve içerik platformu", en: "Culture and content platform", az: "Mədəniyyət və məzmun platforması" }, label: { tr: "Mitoloji, astroloji ve Jung psikolojisi üzerine içerikleri bir araya getiren çok dilli platform.", en: "A multilingual platform for content on mythology, astrology and Jungian psychology.", az: "Mifologiya, astrologiya və Yunq psixologiyası mövzularında çoxdilli platforma." }, url: 'https://mythborn.co/' },
  { id: 'qctone', name: 'QCTONE', sector: { tr: "Kurumsal ürün ve çözüm vitrini", en: "Corporate product and solutions showcase", az: "Korporativ məhsul və həllər vitrini" }, label: { tr: "QCTONE’un ürün ve çözüm sayfalarını, çevrim içi tasarım aracını ve proje teklifi adımlarını bir araya getiren web sitesi.", en: "The QCTONE website brings together product and solution pages, an online design tool and project enquiry options.", az: "QCTONE-un məhsul və həll səhifələrini, onlayn dizayn alətini və layihə üçün təklif alma yollarını birləşdirən veb-sayt." }, url: 'https://qctone.com/' },
  { id: 'ramazan-bozkurt', name: 'Ramazan Bozkurt', sector: { tr: "WordPress tema geliştirme", en: "WordPress theme development", az: "WordPress mövzusunun hazırlanması" }, label: { tr: "Ramazan Bozkurt markasının ürünlerini ve kurumsal içeriğini sunan WordPress tema çalışması.", en: "A WordPress theme for the Ramazan Bozkurt brand’s products and company content.", az: "Ramazan Bozkurt brendinin məhsullarını və şirkət məlumatlarını təqdim edən WordPress mövzusu." }, url: 'https://ramazanbozkurt.com/' },
  { id: 'bubivela', name: 'Bubivela', sector: { tr: "E-ticaret tema geliştirme", en: "E-commerce theme development", az: "E-ticarət mövzusunun hazırlanması" }, label: { tr: "Bubivela bebek giyim mağazası için WordPress ve WooCommerce tema geliştirme çalışması.", en: "A WordPress and WooCommerce theme development project for the Bubivela babywear store.", az: "Bubivela körpə geyimi mağazası üçün WordPress və WooCommerce mövzusunun hazırlanması." }, url: 'https://bubivela.com/' },
  { id: 'teyfikgokdemir', name: 'Teyfik Gökdemir', sector: { tr: "Çok dilli kişisel web sitesi", en: "Multilingual personal website", az: "Çoxdilli şəxsi veb-sayt" }, label: { tr: "Teyfik Gökdemir’in teknoloji, dijital ticaret ve stratejik tedarik çalışmalarını bir araya getiren kişisel sitesi.", en: "Teyfik Gökdemir’s personal site bringing together work in technology, digital commerce and strategic sourcing.", az: "Teyfik Gökdemirin texnologiya, rəqəmsal ticarət və strateji təchizat sahəsindəki işlərini birləşdirən şəxsi saytı." }, url: 'https://teyfikgokdemir.com/' },
];

export const featuredProjects = [
  { id: 'adakci', name: 'Adakçı' },
  { id: 'artman', name: 'Artman' },
  ...addedProjects.map(({ id, name }) => ({ id, name })),
];

type PortfolioPreview = { src: string; width: number; height: number };
const qctonePreviewAsset = 'qctone-home';
const screenshot = (id: string, width: number, height: number): PortfolioPreview => ({
  src: `/images/work/portfolio-previews/${id}.webp`, width, height,
});

// Static captures of the public homepages. No remote embeds or private dashboards.
export const portfolioPreview: Readonly<Record<string, PortfolioPreview | undefined>> = {
  'yzb-global-foods': screenshot('yzb-global-foods', 960, 600),
  adakci: screenshot('adakci', 960, 600),
  artman: screenshot('artman', 960, 600),
  ctseg: screenshot('ctseg', 960, 537),
  qctstudio: screenshot('qctstudio', 960, 570),
  olivon: screenshot('olivon', 960, 442),
  mythborn: screenshot('mythborn', 960, 535),
  qctone: screenshot(qctonePreviewAsset, 960, 533),
  teyfikgokdemir: screenshot('teyfikgokdemir', 960, 537),
  bubivela: screenshot('bubivela', 960, 600),
  'ramazan-bozkurt': screenshot('ramazan-bozkurt', 960, 516),
};

const phoneScreenshot = (id: string): PortfolioPreview => ({
  src: `/images/work/portfolio-mobile/${id}.webp`, width: 390, height: 720,
});

// True narrow-viewport captures belong to the ribbon; work cards keep desktop captures.
export const portfolioPhonePreview: Readonly<Record<string, PortfolioPreview | undefined>> =
  Object.fromEntries(featuredProjects.map(({ id }) => [id, phoneScreenshot(id === 'qctone' ? qctonePreviewAsset : id)]));
