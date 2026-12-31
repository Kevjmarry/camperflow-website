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

/**
 * Guides (long-form articles), in all 5 languages. Each language has its own address under
 * /guides; the text lives in lib/guides/ (English and German) and lib/guides/translations/.
 */
export const GUIDE_LOCALES = ['en', 'de', 'sk', 'pl', 'cs'] as const;

export type GuideLocale = (typeof GUIDE_LOCALES)[number];

export const GUIDE_PAGES = {
  handoverChecklist: {
    en: 'campervan-handover-checklist',
    de: 'wohnmobil-uebergabe-checkliste',
    sk: 'kontrolny-zoznam-odovzdania-obytnej-dodavky',
    pl: 'lista-kontrolna-wydania-kampera',
    cs: 'kontrolni-seznam-predani-obytne-dodavky',
  },
  damageEvidence: {
    en: 'documenting-damage-on-rental-campervans',
    de: 'schaeden-am-wohnmobil-dokumentieren',
    sk: 'dokumentovanie-skod-na-obytnej-dodavke',
    pl: 'dokumentowanie-uszkodzen-kampera',
    cs: 'dokumentace-poskozeni-obytne-dodavky',
  },
  guestPreparation: {
    en: 'what-to-send-campervan-guests-before-pickup',
    de: 'was-mietgaeste-vor-der-abholung-brauchen',
    sk: 'co-poslat-hostom-pred-vyzdvihnutim-obytnej-dodavky',
    pl: 'co-wyslac-gosciom-przed-odbiorem-kampera',
    cs: 'co-poslat-hostum-pred-vyzvednutim-obytne-dodavky',
  },
  turnaround: {
    en: 'campervan-turnaround-between-rentals',
    de: 'wohnmobil-aufbereitung-zwischen-vermietungen',
    sk: 'priprava-obytnej-dodavky-medzi-prenajmami',
    pl: 'przygotowanie-kampera-miedzy-wynajmami',
    cs: 'priprava-obytne-dodavky-mezi-pronajmy',
  },
  seasonStart: {
    en: 'campervan-rental-season-start-checklist',
    de: 'saisonstart-checkliste-wohnmobilvermietung',
    sk: 'kontrolny-zoznam-pred-sezonou-pozicovne-obytnych-aut',
    pl: 'lista-kontrolna-przed-sezonem-wypozyczalni-kamperow',
    cs: 'kontrolni-seznam-pred-sezonou-pujcovny-obytnych-vozu',
  },
  directBookings: {
    en: 'direct-bookings-campervan-rental',
    de: 'direktbuchungen-wohnmobilvermietung',
    sk: 'priame-rezervacie-pozicovna-obytnych-dodavok',
    pl: 'rezerwacje-bezposrednie-wypozyczalnia-kamperow',
    cs: 'prime-rezervace-pujcovna-obytnych-dodavek',
  },
  doubleBookings: {
    en: 'avoid-double-bookings-campervan-rental',
    de: 'doppelbuchungen-vermeiden-wohnmobilvermietung',
    sk: 'dvojite-rezervacie-pozicovna-obytnych-dodavok',
    pl: 'podwojne-rezerwacje-wypozyczalnia-kamperow',
    cs: 'dvojite-rezervace-pujcovna-obytnych-dodavek',
  },
  pricing: {
    en: 'how-to-price-campervan-rental',
    de: 'preise-wohnmobilvermietung-festlegen',
    sk: 'ceny-prenajmu-obytnej-dodavky',
    pl: 'jak-ustalic-cene-wynajmu-kampera',
    cs: 'jak-nastavit-ceny-pronajmu-obytne-dodavky',
  },
  depositMileage: {
    en: 'campervan-rental-deposit-and-mileage-rules',
    de: 'kaution-freikilometer-wohnmobilvermietung',
    sk: 'kaucia-a-kilometre-prenajom-obytnej-dodavky',
    pl: 'kaucja-i-limit-kilometrow-wynajem-kampera',
    cs: 'kauce-a-kilometry-pronajem-obytne-dodavky',
  },
} as const satisfies Record<string, Record<(typeof GUIDE_LOCALES)[number], string>>;

export type GuideKey = keyof typeof GUIDE_PAGES;

export const GUIDE_KEYS = Object.keys(GUIDE_PAGES) as GuideKey[];

export function hasGuides(locale: string): locale is (typeof GUIDE_LOCALES)[number] {
  return (GUIDE_LOCALES as readonly string[]).includes(locale);
}

export function guideSlug(key: GuideKey, locale: string): string | undefined {
  return hasGuides(locale) ? GUIDE_PAGES[key][locale] : undefined;
}

export function findGuide(locale: string, slug: string): GuideKey | undefined {
  return GUIDE_KEYS.find((key) => guideSlug(key, locale) === slug);
}

export function guidesIndexUrl(locale: string): string {
  return `${SITE_URL}/${locale}/guides`;
}

export function guideUrl(locale: string, key: GuideKey): string {
  return `${SITE_URL}/${locale}/guides/${guideSlug(key, locale)}`;
}

/** hreflang links for the guides overview or one guide: every guide language; x-default is English. */
export function guideAlternates(key?: GuideKey): Record<string, string> {
  const url = (locale: string) => (key ? guideUrl(locale, key) : guidesIndexUrl(locale));
  const languages: Record<string, string> = {};
  for (const locale of GUIDE_LOCALES) languages[locale] = url(locale);
  languages['x-default'] = url('en');
  return languages;
}

/**
 * For the language switcher: the same page in another language when its address differs by
 * language (landing, comparison and guide pages), as a path without the language. A page with no
 * version in that language goes to its fallback or to the home page. Undefined = same path.
 */
export function pathInLocale(pathname: string, from: string, to: string): string | undefined {
  if (pathname === '/guides') return hasGuides(to) ? '/guides' : '/';
  const guide = pathname.match(/^\/guides\/([^/]+)$/);
  if (guide) {
    const key = findGuide(from, guide[1]);
    const slug = key && guideSlug(key, to);
    return slug ? `/guides/${slug}` : hasGuides(to) ? '/guides' : '/';
  }
  const key = findLanding(from, pathname.replace(/^\//, ''));
  if (!key) return undefined;
  const target = landingSlug(key, to) ? key : LANDING_FALLBACK[key];
  const slug = target && landingSlug(target, to);
  return slug ? `/${slug}` : '/';
}
