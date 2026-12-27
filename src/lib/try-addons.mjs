// Türkiye project add-ons, one-time starting fees with VAT included.
export const tryAddons = Object.freeze({
  technicalSeo: 3900,
  visibility: 5900,
  merchant: 3900,
  analytics: 1490,
  language: 4900,
  performance: 2990,
});
export const analyticsStandalone = 2490;
export const tryPrice = amount => new Intl.NumberFormat('tr-TR').format(amount) + ' TL';
