import { addedProjects, type PortfolioLocale } from './portfolio-projects';
import { workCases } from './work';

export const portfolioRoutes = {
  tr: { home: '/', work: '/calismalar/', title: 'QCT Commerce seçili çalışmalar' },
  en: { home: '/en/', work: '/en/work/', title: 'QCT Commerce selected work' },
  az: { home: '/az/', work: '/az/isler/', title: 'QCT Commerce seçilmiş layihələr' },
} as const;

export function getAddedCasePath(id: string, lang: PortfolioLocale) {
  return id === 'ctseg' || id === 'bubivela' ? `${portfolioRoutes[lang].work}${id}/` : undefined;
}

export function getPortfolioItemList(lang: PortfolioLocale) {
  const { work, title } = portfolioRoutes[lang];
  const url = new URL(work, 'https://qctcommerce.com').href;
  const items = [
    ...workCases.map(item => ({ name: item.name, url: `${url}${item.slug}/` })),
    ...addedProjects.map(item => ({ name: item.name, url: new URL(getAddedCasePath(item.id, lang) || `#portfolio-${item.id}`, url).href })),
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#item-list`,
    name: title,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, ...item })),
  };
}
