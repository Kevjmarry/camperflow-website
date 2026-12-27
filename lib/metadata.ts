import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';
import {OG_LOCALES, languageAlternates, pageUrl} from '@/lib/seo';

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
