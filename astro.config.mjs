// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { enMarkets, trMarkets, programmaticServices, trServicePath, enServicePath } from './src/data/programmatic-markets.ts';
import { portfolioRoutes } from './src/data/portfolio-discovery.ts';
import { isProgrammaticLocationServiceIndexable } from './src/data/location-indexation.mjs';

const discoveryOnlyUrls = new Set(
  trMarkets.flatMap((market) => programmaticServices.flatMap((service) =>
    isProgrammaticLocationServiceIndexable(market.id, service.trSlug)
      ? []
      : [trServicePath(market.id, service), enServicePath(market.alternateId, service)],
  )),
);

// Record significant content changes by route; do not use the deploy time for unchanged URLs.
const lastModified = new Map([
  ...Object.values(portfolioRoutes).flatMap(({ work }) =>
    ['ctseg', 'bubivela'].map((id) => [`${work}${id}/`, '2026-12-17'])),
  ...[
    '/', '/en/', '/az/', '/fiyatlar/', '/en/pricing/', '/az/qiymetler/',
    '/iletisim/', '/en/contact/', '/az/elaqe/',
    '/seo-geo/', '/en/search-visibility/', '/az/seo-geo/',
    '/e-ticaret/', '/en/ecommerce/', '/az/e-ticaret/',
  ].map((path) => [path, '2026-12-17']),
  ...['/', '/en/', '/az/', '/en/how-we-work/', '/en/exporters/', '/en/ecommerce-brands/', '/en/distributors-b2b/', '/en/manufacturers/',
    ...enMarkets.flatMap(({id})=>[`/en/location/${id}/`, ...programmaticServices.map(s=>enServicePath(id,s))])
  ].map(path=>[path, '2026-12-21']),
  ...Object.values(portfolioRoutes).flatMap(({ home, work }) => [home, work].map(path => [path, '2026-12-28'])),
]);

// deployment sync 2026-09-28
// https://astro.build/config
export default defineConfig({
  site: 'https://qctcommerce.com',
  integrations: [sitemap({
    filter: (page) => !discoveryOnlyUrls.has(new URL(page).pathname),
    serialize: (item) => {
      const lastmod = lastModified.get(new URL(item.url).pathname);
      return lastmod ? { ...item, lastmod } : item;
    },
  })],
});
