// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { trMarkets, programmaticServices, trServicePath, enServicePath } from './src/data/programmatic-markets.ts';
import { portfolioRoutes } from './src/data/portfolio-discovery.ts';
import { isProgrammaticLocationServiceIndexable } from './src/data/location-indexation.mjs';

const discoveryOnlyUrls = new Set(
  trMarkets.flatMap((market) => programmaticServices.flatMap((service) =>
    isProgrammaticLocationServiceIndexable(market.id, service.trSlug)
      ? []
      : [trServicePath(market.id, service), enServicePath(market.alternateId, service)],
  )),
);

// Only pages with a substantive portfolio update get this release date.
const portfolioLastModified = '2026-12-16';
const portfolioUpdatedPaths = new Set(Object.values(portfolioRoutes).flatMap(({ home, work }) => [home, work]));

// deployment sync 2026-09-28
// https://astro.build/config
export default defineConfig({
  site: 'https://qctcommerce.com',
  integrations: [sitemap({
    filter: (page) => !discoveryOnlyUrls.has(new URL(page).pathname),
    serialize: (item) => portfolioUpdatedPaths.has(new URL(item.url).pathname)
      ? { ...item, lastmod: portfolioLastModified }
      : item,
  })],
});
