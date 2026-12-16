export type PortfolioLocale = 'tr' | 'en' | 'az';

type PortfolioProject = {
  id: string;
  name: string;
  label: Record<PortfolioLocale, string>;
  url?: string;
};

export const addedProjects: PortfolioProject[] = [
  { id: 'ctseg', name: 'CTSEG', label: { tr: 'Çok dilli kurumsal ticaret sitesi', en: 'Multilingual trade and sourcing website', az: 'Çoxdilli ticarət və təchizat saytı' }, url: 'https://ctseg.com.tr/' },
  { id: 'qctstudio', name: 'QCT Studio', label: { tr: 'Çok dilli stüdyo sitesi', en: 'Multilingual studio website', az: 'Çoxdilli studiya saytı' }, url: 'https://qctstudio.com/' },
  { id: 'olivon', name: 'Olivon', label: { tr: 'Ajans sitesi çalışması', en: 'Agency website project', az: 'Agentlik veb-saytı layihəsi' } },
  { id: 'mythborn', name: 'Mythborn', label: { tr: 'Çok dilli kültür ve içerik platformu', en: 'Multilingual culture and content platform', az: 'Çoxdilli mədəniyyət və məzmun platforması' }, url: 'https://mythborn.co/' },
  { id: 'qctone', name: 'QCTONE', label: { tr: 'Kurum içi dijital sistem çalışması', en: 'Internal digital systems project', az: 'Daxili rəqəmsal sistem layihəsi' } },
  { id: 'ramazan-bozkurt', name: 'Ramazan Bozkurt', label: { tr: 'WordPress tema geliştirme çalışması', en: 'WordPress theme development project', az: 'WordPress mövzusunun hazırlanması' } },
  { id: 'babyloviess', name: 'Babyloviess', label: { tr: 'Dijital marka projesi', en: 'Digital brand project', az: 'Rəqəmsal brend layihəsi' } },
];

export const featuredProjects = [
  { id: 'adakci', name: 'Adakçı' },
  { id: 'artman', name: 'Artman' },
  ...addedProjects.map(({ id, name }) => ({ id, name })),
];
