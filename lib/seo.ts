// Search-engine basics in one place: the site's address, every page's path, and the
// canonical / hreflang links that tell Google which language versions belong together.
// Used by lib/metadata.ts (each page's <head>), app/sitemap.ts and app/robots.ts.

import {routing} from '@/i18n/routing';

/** The address Google should index. camperflow.io redirects here. */
export const SITE_URL = 'https://www.camperflow.io';

/** Every public page and its path after the language prefix ('' = the home page). */
export const PAGES = {
  home: '',
  features: '/features',
  operations: '/operations',
  checklists: '/checklists',
  guestExperience: '/guest-experience',
  onlineBooking: '/online-booking',
  contracts: '/contracts',
  pricing: '/pricing',
  faq: '/faq',
  about: '/about',
  contact: '/contact',
  terms: '/terms',
  privacy: '/privacy',
} as const;

export type PageKey = keyof typeof PAGES;

/** Open Graph locale codes for the site's languages. */
export const OG_LOCALES: Record<string, string> = {
  en: 'en_GB',
  de: 'de_DE',
  sk: 'sk_SK',
  pl: 'pl_PL',
  cs: 'cs_CZ',
};

export function pageUrl(locale: string, key: PageKey): string {
  return `${SITE_URL}/${locale}${PAGES[key]}`;
}

/** hreflang links: every language version of the page, plus x-default (English). */
export function languageAlternates(key: PageKey): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) languages[locale] = pageUrl(locale, key);
  languages['x-default'] = pageUrl(routing.defaultLocale, key);
  return languages;
}
