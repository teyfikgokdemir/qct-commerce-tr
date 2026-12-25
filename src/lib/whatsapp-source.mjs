export const whatsappBase = 'https://wa.me/908502410889';

const sourceLabels = {
  tr: 'Kaynak: qctcommerce.com',
  en: 'Source: qctcommerce.com',
  az: 'Mənbə: qctcommerce.com',
};

export function whatsappSource(lang) {
  return Object.hasOwn(sourceLabels, lang) ? sourceLabels[lang] : sourceLabels.tr;
}

export function whatsappHref(lang, message = '') {
  const draft = message ? message + '\n\n' + whatsappSource(lang) : whatsappSource(lang);
  return whatsappBase + '?text=' + encodeURIComponent(draft);
}
