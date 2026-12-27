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

/**
 * Keyword landing pages ("motorhome rental software" and so on). Each language has its own address,
 * in the words people search for in that language. A page missing from a language (RV is English
 * only) is simply left out: no link, no sitemap entry, no hreflang.
 */
export const LANDING_PAGES = {
  campervan: {
    en: 'campervan-rental-software',
    de: 'software-campervermietung',
    sk: 'softver-pre-pozicovne-obytnych-dodavok',
    pl: 'oprogramowanie-dla-wypozyczalni-campervanow',
    cs: 'software-pro-pujcovny-obytnych-dodavek',
  },
  motorhome: {
    en: 'motorhome-rental-software',
    de: 'software-wohnmobilvermietung',
    sk: 'softver-pre-pozicovne-obytnych-aut',
    pl: 'oprogramowanie-dla-wypozyczalni-kamperow',
    cs: 'software-pro-pujcovny-obytnych-vozu',
  },
  caravan: {
    en: 'caravan-rental-software',
    de: 'software-wohnwagenvermietung',
    sk: 'softver-pre-pozicovne-obytnych-privesov',
    pl: 'oprogramowanie-dla-wypozyczalni-przyczep-kempingowych',
    cs: 'software-pro-pujcovny-obytnych-privesu',
  },
  rv: {
    en: 'rv-rental-software',
  },
  // Comparison pages. Womoplus sells mainly in Germany: English and German.
  womoplus: {
    en: 'womoplus-alternative',
    de: 'womoplus-alternative',
  },
  // Rentsoft is German: English and German. Wheelbase is US-focused: English only.
  rentsoft: {
    en: 'rentsoft-alternative',
    de: 'rentsoft-alternative',
  },
  wheelbase: {
    en: 'wheelbase-alternative',
  },
} as const satisfies Record<string, Partial<Record<string, string>>>;

export type LandingKey = keyof typeof LANDING_PAGES;

export const LANDING_KEYS = Object.keys(LANDING_PAGES) as LandingKey[];

/** The vehicle-type pages, shown in the footer's "Software for" column and linked from each other. */
export const VEHICLE_KEYS: LandingKey[] = ['campervan', 'motorhome', 'caravan', 'rv'];

/** Comparison pages ("Womoplus alternative"). */
export const COMPARE_KEYS: LandingKey[] = ['womoplus', 'rentsoft', 'wheelbase'];

/** Where the language switcher sends a page that has no version in the chosen language. */
export const LANDING_FALLBACK: Partial<Record<LandingKey, LandingKey>> = {rv: 'motorhome'};

export function landingSlug(key: LandingKey, locale: string): string | undefined {
  return (LANDING_PAGES[key] as Partial<Record<string, string>>)[locale];
}

/** The landing pages that exist in a language, in display order. */
export function landingKeysFor(locale: string): LandingKey[] {
  return LANDING_KEYS.filter((key) => landingSlug(key, locale));
}

/** The vehicle-type pages that exist in a language. */
export function vehicleKeysFor(locale: string): LandingKey[] {
  return VEHICLE_KEYS.filter((key) => landingSlug(key, locale));
}

/** The comparison pages that exist in a language. */
export function compareKeysFor(locale: string): LandingKey[] {
  return COMPARE_KEYS.filter((key) => landingSlug(key, locale));
}

export function findLanding(locale: string, slug: string): LandingKey | undefined {
  return LANDING_KEYS.find((key) => landingSlug(key, locale) === slug);
}

export function landingUrl(locale: string, key: LandingKey): string {
  return `${SITE_URL}/${locale}/${landingSlug(key, locale)}`;
}

/** hreflang links for a landing page: only the languages it exists in; x-default is English. */
export function landingAlternates(key: LandingKey): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const locale of routing.locales) {
    if (landingSlug(key, locale)) languages[locale] = landingUrl(locale, key);
  }
  if (landingSlug(key, routing.defaultLocale)) languages['x-default'] = landingUrl(routing.defaultLocale, key);
  return languages;
}

/** The same landing page in another language (or its fallback), as a path without the language. */
export function landingPathIn(pathname: string, from: string, to: string): string | undefined {
  const key = findLanding(from, pathname.replace(/^\//, ''));
  if (!key) return undefined;
  const target = landingSlug(key, to) ? key : LANDING_FALLBACK[key];
  const slug = target && landingSlug(target, to);
  return slug ? `/${slug}` : '/';
}
