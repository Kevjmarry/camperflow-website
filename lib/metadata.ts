import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {fillLandingTokens} from '@/lib/pricing';
import {
  OG_LOCALES,
  guideAlternates,
  guideUrl,
  guidesIndexUrl,
  landingAlternates,
  landingUrl,
  languageAlternates,
  pageUrl,
  type GuideKey,
  type GuideLocale,
  type LandingKey,
} from '@/lib/seo';
import {GUIDES} from '@/lib/guides';
import {GUIDES_UI} from '@/lib/guides/ui';

export type MetaKey =
  | 'features'
  | 'operations'
  | 'checklists'
  | 'guestExperience'
  | 'onlineBooking'
  | 'contracts'
  | 'pricing'
  | 'faq'
  | 'about'
  | 'contact'
  | 'terms'
  | 'privacy';

/**
 * A page's <head>: translated title and description from the `meta` namespace, the canonical
 * link, hreflang links to the other languages, and the social-preview (Open Graph) tags.
 * The preview image comes from app/[locale]/opengraph-image.tsx.
 */
export async function pageMetadata(params: Promise<{locale: string}>, key: MetaKey | 'home'): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'meta'});
  // The home page title is complete on its own; other pages get " | CamperFlow" from the layout.
  const title = t(`${key}Title`);
  const description = t(`${key}Description`);
  const url = pageUrl(locale, key);
  // Set here because a page's own openGraph replaces the inherited one (shallow merge).
  const image = {url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: 'CamperFlow'};
  return {
    title: key === 'home' ? {absolute: title} : title,
    description,
    alternates: {canonical: url, languages: languageAlternates(key)},
    openGraph: {
      type: 'website',
      siteName: 'CamperFlow',
      url,
      title: key === 'home' ? title : `${title} | CamperFlow`,
      description,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {card: 'summary_large_image', images: [image]},
  };
}

/** The <head> of a keyword landing page (app/[locale]/[slug]): same tags as pageMetadata. */
export async function landingMetadata(locale: string, key: LandingKey): Promise<Metadata> {
  const t = await getTranslations({locale, namespace: `landing.pages.${key}`});
  const title = t('metaTitle');
  const description = fillLandingTokens(t.raw('metaDescription') as string);
  const url = landingUrl(locale, key);
  const image = {url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: 'CamperFlow'};
  return {
    title,
    description,
    alternates: {canonical: url, languages: landingAlternates(key)},
    openGraph: {
      type: 'website',
      siteName: 'CamperFlow',
      url,
      title: `${title} | CamperFlow`,
      description,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {card: 'summary_large_image', images: [image]},
  };
}

/** The guides overview page (/en/guides, /de/guides, ...). */
export function guidesIndexMetadata(locale: GuideLocale): Metadata {
  const ui = GUIDES_UI[locale];
  const url = guidesIndexUrl(locale);
  const image = {url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: 'CamperFlow'};
  return {
    title: ui.indexMetaTitle,
    description: ui.indexDescription,
    alternates: {canonical: url, languages: guideAlternates()},
    openGraph: {
      type: 'website',
      siteName: 'CamperFlow',
      url,
      title: `${ui.indexMetaTitle} | CamperFlow`,
      description: ui.indexDescription,
      locale: OG_LOCALES[locale],
      images: [image],
    },
    twitter: {card: 'summary_large_image', images: [image]},
  };
}

/** One guide: an article, with its published and updated dates. */
export function guideMetadata(locale: GuideLocale, key: GuideKey): Metadata {
  const entry = GUIDES[key];
  const g = entry[locale];
  const url = guideUrl(locale, key);
  const image = {url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: 'CamperFlow'};
  return {
    title: g.metaTitle,
    description: g.description,
    alternates: {canonical: url, languages: guideAlternates(key)},
    openGraph: {
      type: 'article',
      siteName: 'CamperFlow',
      url,
      title: `${g.metaTitle} | CamperFlow`,
      description: g.description,
      locale: OG_LOCALES[locale],
      publishedTime: entry.published,
      modifiedTime: entry.updated,
      images: [image],
    },
    twitter: {card: 'summary_large_image', images: [image]},
  };
}
