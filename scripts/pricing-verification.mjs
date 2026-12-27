export function hasServicePrice(html, service, price) {
  return [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)].some(([, card]) =>
    [...card.matchAll(/<span\b[^>]*>([^<]*)<\/span>/g)].some(([, text]) => text === service) &&
    [...card.matchAll(/<strong\b[^>]*>([^<]*)<\/strong>/g)].some(([, text]) => text === price));
}
