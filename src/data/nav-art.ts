// Existing, locally-owned Commerce renders. Route families share the relevant artwork.
export function navArtwork(href: string): string {
  const name = href.replace(/^\/(en|az)\//, '/');
  const art = name.includes('web-tasarim') || name.includes('web-design') || name.includes('veb-dizayn') ? 'drop-web'
    : name.includes('amazon') ? 'marketplace-luxury'
    : name.includes('pazaryeri') || name.includes('marketplace') ? 'drop-marketplace'
    : name.includes('shopify') ? 'commerce-luxury'
    : name.includes('ikas') ? 'web-luxury'
    : name.includes('e-ticaret') || name.includes('ecommerce') ? 'drop-commerce'
    : name.includes('whatsapp') ? 'web-luxury'
    : name.includes('seo-geo') || name.includes('search-visibility') ? 'drop-search'
    : name.includes('meta-') ? 'search-luxury'
    : name.includes('automat') || name.includes('otomas') || name.includes('avtomat') ? 'drop-edge'
    : 'hero-luxury';
  return '/images/ultra3d/' + art + '.webp';
}
