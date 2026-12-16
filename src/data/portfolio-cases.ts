import { addedProjects, portfolioPreview, type PortfolioLocale } from './portfolio-projects';
import type { WorkCase } from './work';

export type PortfolioCaseId = 'ctseg' | 'bubivela';
type LocalizedCopy = Pick<WorkCase, 'title' | 'summary' | 'need' | 'approach' | 'work' | 'outputs' | 'outcome'>;

const copy: Record<PortfolioCaseId, Record<PortfolioLocale, LocalizedCopy>> = {
  ctseg: {
    tr: {
      title: 'CTSEG için çok dilli B2B tedarik sitesi',
      summary: 'Alıcı taleplerini ve tedarikçi başvurularını, sektörlere göre düzenlenen bir kurumsal web sitesinde ayrı yollara bağladık.',
      need: { title: 'Alıcı ve tedarikçi aynı siteye farklı amaçlarla geliyor', text: 'Alıcı için ilk adım ilgili sektörü bulmak ve ihtiyacını anlatmak. Üretici veya tedarikçi içinse kendi ürününü ve kapasitesini tanıtmak.' },
      approach: { title: 'Sektör keşfini doğru başvuruya bağlamak', text: 'Dil seçimi, sektör sayfaları ve hizmetler aynı menü yapısında yer alıyor. Tedarik talebi ve üretici başvurusu ana sayfada ayrı seçenekler olarak sunuluyor.' },
      work: [
        { title: 'Çok dilli gezinme', text: 'Türkçe ve İngilizce dahil dil sürümlerine ana menüden erişiliyor.' },
        { title: 'Sektör sayfaları', text: 'Gıda, tekstil ve kozmetik ham maddeleri gibi alanlar ayrı girişlerden incelenebiliyor.' },
        { title: 'Ayrı talep yolları', text: 'Alıcı formunda ürün grubu, hedef ülke ve miktar gibi bilgiler için alanlar var. Üretici ve tedarikçi başvurusu ayrı bir girişten açılıyor.' },
      ],
      outputs: ['Çok dilli kurumsal site', 'Sektör ve hizmet sayfaları', 'Alıcı talebi ve tedarikçi başvurusu için ayrı girişler'],
      outcome: { title: 'Ziyaretçi, niyetine göre ilerleyebiliyor', text: 'Alıcı sektör sayfasından talep formuna, üretici veya tedarikçi ise başvuru yoluna geçebiliyor.' },
    },
    en: {
      title: 'A multilingual B2B sourcing website for CTSEG',
      summary: 'The site gives buyers and suppliers separate enquiry paths and makes CTSEG’s services discoverable by sector.',
      need: { title: 'Buyers and suppliers arrive with different goals', text: 'Buyers need to find their sector and describe what they want to source. Manufacturers and suppliers need a place to introduce their products and capabilities.' },
      approach: { title: 'Connect sector discovery to the relevant enquiry', text: 'Language options, sector pages and services share a single navigation structure. Sourcing requests and supplier applications start from separate links on the homepage.' },
      work: [
        { title: 'Multilingual navigation', text: 'Site versions, including Turkish and English, are reachable from the main navigation.' },
        { title: 'Sector pages', text: 'Areas such as food, textiles and cosmetic ingredients have distinct entry points.' },
        { title: 'Separate enquiry paths', text: 'Buyer enquiries can include product group, destination and quantity. Suppliers and manufacturers have a separate application entry point.' },
      ],
      outputs: ['Multilingual corporate website', 'Sector and service pages', 'Separate buyer and supplier enquiry entry points'],
      outcome: { title: 'Visitors can follow the path suited to their goal', text: 'Buyers can move from the relevant sector page to the enquiry form. Manufacturers and suppliers can open a separate application.' },
    },
    az: {
      title: 'CTSEG üçün çoxdilli B2B təchizat saytı',
      summary: 'Sektorlar üzrə qurulan korporativ sayt alıcı sorğularını və təchizatçı müraciətlərini ayrı istiqamətlərə yönəldir.',
      need: { title: 'Alıcı və təchizatçının məqsədləri fərqlidir', text: 'Alıcı uyğun sektoru tapıb ehtiyacını təsvir etməlidir. İstehsalçı və ya təchizatçı isə məhsullarını və imkanlarını təqdim etmək istəyir.' },
      approach: { title: 'Sektor səhifələrini uyğun müraciətlə əlaqələndirmək', text: 'Dil seçimi, sektorlar və xidmətlər eyni menyu sistemindədir. Təchizat sorğusu və istehsalçı müraciəti ana səhifədə ayrı seçimlərdir.' },
      work: [
        { title: 'Çoxdilli menyu', text: 'Türk və ingilis dilləri də daxil olmaqla saytın dil versiyalarına əsas menyudan keçmək mümkündür.' },
        { title: 'Sektor səhifələri', text: 'Qida, tekstil və kosmetik xammal kimi sahələr üçün ayrı girişlər var.' },
        { title: 'Ayrı müraciət yolları', text: 'Alıcı məhsul qrupu, hədəf ölkə və miqdar kimi məlumatları göstərə bilər. Təchizatçı və istehsalçı üçün ayrı müraciət girişi var.' },
      ],
      outputs: ['Çoxdilli korporativ sayt', 'Sektor və xidmət səhifələri', 'Alıcı və təchizatçı üçün ayrı müraciət girişləri'],
      outcome: { title: 'Ziyarətçi məqsədinə uyğun addımı seçə bilir', text: 'Alıcı sektor səhifəsindən sorğu formasına, istehsalçı və ya təchizatçı ayrıca müraciət bölməsinə keçə bilir.' },
    },
  },
  bubivela: {
    tr: {
      title: 'Bubivela için WooCommerce mağaza tasarımı',
      summary: 'Bebek giyim mağazası için geliştirilen WordPress teması; kategori, ürün ve alışveriş rehberini mobilde de erişilebilir bir vitrinde birleştiriyor.',
      need: { title: 'Ailelerin doğru ürün grubunu bulmasını kolaylaştırmak', text: 'Yenidoğan ürünleri, günlük giyim ve hediye setleri farklı ihtiyaçlara hitap ediyor. Mağazanın bu ayrımı ana sayfadan itibaren anlaşılır kılması gerekiyordu.' },
      approach: { title: 'Ürün vitrini ve alışveriş rehberini aynı yapıda kurmak', text: 'Ana sayfada kategorilere ayrı vitrinler açıldı. Menü, arama, hesap ve sepet girişleri mağaza temasının parçası olarak düzenlendi.' },
      work: [
        { title: 'WordPress ve WooCommerce teması', text: 'Bubivela’ya özel tema, marka vitrini ile WooCommerce mağaza sayfalarını bir araya getiriyor.' },
        { title: 'Kategori ve ürün keşfi', text: 'Yenidoğan, bebek giyim, müslin ve hediye setleri gibi kategoriler ana sayfada ayrı vitrinlerden açılıyor.' },
        { title: 'Alışveriş ve rehber bağlantıları', text: 'Kategori seçimleri görselli vitrin kartlarına götürüyor. Menüde hesap ve sepet bağlantıları; rehberde beden seçimi ve bakım yazıları var.' },
      ],
      outputs: ['Markaya özel WooCommerce teması', 'Kategori vitrinleri ve ürün kartları', 'Mobil menü, ürün araması ve alışveriş rehberi'],
      outcome: { title: 'Kategori vitrinleri ve rehber aynı mağaza deneyiminde', text: 'Ziyaretçi ana sayfadaki koleksiyon vitrinlerini inceleyebiliyor ve beden rehberine ulaşabiliyor. Vaka, ürün stoğu veya ödeme işleyişi değil, tasarım ve tema kapsamını ele alıyor.' },
    },
    en: {
      title: 'A WooCommerce store design for Bubivela',
      summary: 'A WordPress theme for a babywear store, bringing product categories and shopping guides into one responsive storefront.',
      need: { title: 'Make the right product group easy to find', text: 'Newborn essentials, everyday babywear and gift sets meet different needs. The storefront needed to make that distinction clear from the homepage.' },
      approach: { title: 'Connect the storefront with practical shopping guidance', text: 'The homepage gives key categories their own sections. Navigation, search, account and basket links are built into the store theme.' },
      work: [
        { title: 'WordPress and WooCommerce theme', text: 'A brand-specific theme connects Bubivela’s storefront with WooCommerce’s store pages.' },
        { title: 'Category and product discovery', text: 'Newborn, baby clothing, muslin and gift sets have separate entry points on the homepage.' },
        { title: 'Shopping and guide links', text: 'Category links lead to visual showcase cards. The menu links to account and basket pages; the guide covers sizing and care.' },
      ],
      outputs: ['Bubivela-branded WooCommerce theme', 'Category showcases and product cards', 'Mobile navigation, product search and shopping guides'],
      outcome: { title: 'Category showcases and a shopping guide in one storefront', text: 'Visitors can explore the homepage showcases and read the sizing guide. This case covers storefront and theme design, not product availability or payment processing.' },
    },
    az: {
      title: 'Bubivela üçün WooCommerce mağaza dizaynı',
      summary: 'Körpə geyimi mağazası üçün WordPress mövzusu kateqoriyaları, məhsulları və alış-veriş bələdçisini mobilə uyğun vitrində birləşdirir.',
      need: { title: 'Ailələrə uyğun məhsul qrupunu tapmağa kömək etmək', text: 'Yenidoğan məhsulları, gündəlik geyim və hədiyyə dəstləri fərqli ehtiyaclara cavab verir. Bu fərq ana səhifədən aydın görünməli idi.' },
      approach: { title: 'Məhsul vitrini ilə alış-veriş bələdçisini birləşdirmək', text: 'Əsas kateqoriyalar ana səhifədə ayrıca göstərilir. Menyu, axtarış, hesab və səbət girişləri mağaza mövzusuna daxildir.' },
      work: [
        { title: 'WordPress və WooCommerce mövzusu', text: 'Bubivela üçün xüsusi mövzu brend vitrini ilə WooCommerce mağaza səhifələrini birləşdirir.' },
        { title: 'Kateqoriya və məhsul seçimi', text: 'Yenidoğan, körpə geyimi, müslin və hədiyyə dəstləri ana səhifədə ayrı bölmələrdən açılır.' },
        { title: 'Alış-veriş və bələdçi keçidləri', text: 'Kateqoriya keçidləri şəkilli vitrin kartlarına aparır. Menyuda hesab və səbət keçidləri, bələdçidə isə ölçü seçimi və qulluq mövzuları var.' },
      ],
      outputs: ['Brendə uyğun WooCommerce mövzusu', 'Kateqoriya vitrinləri və məhsul kartları', 'Mobil menyu, məhsul axtarışı və alış-veriş bələdçisi'],
      outcome: { title: 'Kateqoriya vitrinləri və alış-veriş bələdçisi eyni saytda', text: 'Ziyarətçi ana səhifədə vitrinlərə baxa və ölçü bələdçisini oxuya bilir. Nümunə stok və ödəniş prosesini deyil, vitrin və mövzu dizaynını əhatə edir.' },
    },
  },
};

const labels = {
  tr: { visit: 'Siteyi ziyaret edin', screenshot: 'sitesinin masaüstü görünümü', type: 'Proje türü', scope: 'Kapsam', status: 'Durum', live: 'Canlı site', web: { label: 'Web tasarım', href: '/web-tasarim/' }, store: { label: 'E-ticaret altyapısı', href: '/e-ticaret/' } },
  en: { visit: 'Visit website', screenshot: 'desktop website screenshot', type: 'Project type', scope: 'Scope', status: 'Status', live: 'Live website', web: { label: 'Web design', href: '/en/web-design/' }, store: { label: 'E-commerce systems', href: '/en/ecommerce/' } },
  az: { visit: 'Sayta keçin', screenshot: 'saytının masaüstü görünüşü', type: 'Layihə növü', scope: 'Əhatə dairəsi', status: 'Vəziyyət', live: 'Canlı sayt', web: { label: 'Veb dizayn', href: '/az/veb-dizayn/' }, store: { label: 'E-ticarət sistemləri', href: '/az/e-ticaret/' } },
};

export function getPortfolioCase(id: PortfolioCaseId, lang: PortfolioLocale) {
  const project = addedProjects.find(item => item.id === id);
  const image = portfolioPreview[id];
  if (!project?.url || !image) throw new Error(`Missing case assets for ${id}`);
  const label = labels[lang];
  const details = copy[id][lang];
  const work: WorkCase = {
    ...details,
    slug: id,
    name: project.name,
    eyebrow: project.sector[lang],
    sector: project.sector[lang],
    liveUrl: project.url,
    liveLabel: label.visit,
    image: { ...image, alt: `${project.name} ${label.screenshot}` },
    facts: [
      { label: label.type, value: project.sector[lang] },
      { label: label.scope, value: details.outputs[1] },
      { label: label.status, value: label.live },
    ],
    services: id === 'bubivela' ? [label.store, label.web] : [label.web],
  };
  return { work, heading: project.name, seoEntry: { title: `${details.title} | QCT Commerce`, description: details.summary }, lang };
}
