import type {MetadataRoute} from 'next';
import {routing} from '@/i18n/routing';
import {
  PAGES,
  LANDING_KEYS,
  GUIDE_KEYS,
  GUIDE_LOCALES,
  guideAlternates,
  guideUrl,
  guidesIndexUrl,
  landingAlternates,
  landingSlug,
  landingUrl,
  languageAlternates,
  pageUrl,
  type PageKey,
} from '@/lib/seo';

// Every page in every language, each linked to its other language versions (hreflang).
export default function sitemap(): MetadataRoute.Sitemap {
  const keys = Object.keys(PAGES) as PageKey[];
  const pages = keys.flatMap((key) =>
    routing.locales.map((locale) => ({
      url: pageUrl(locale, key),
      changeFrequency: key === 'terms' || key === 'privacy' ? ('yearly' as const) : ('monthly' as const),
      priority: key === 'home' ? 1 : key === 'terms' || key === 'privacy' ? 0.3 : 0.8,
      alternates: {languages: languageAlternates(key)},
    })),
  );
  // Keyword landing pages, only in the languages each one exists in.
  const landing = LANDING_KEYS.flatMap((key) =>
    routing.locales
      .filter((locale) => landingSlug(key, locale))
      .map((locale) => ({
        url: landingUrl(locale, key),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
        alternates: {languages: landingAlternates(key)},
      })),
  );
  // Guides: the overview and each guide, English and German only.
  const guides = GUIDE_LOCALES.flatMap((locale) => [
    {url: guidesIndexUrl(locale), changeFrequency: 'weekly' as const, priority: 0.6, alternates: {languages: guideAlternates()}},
    ...GUIDE_KEYS.map((key) => ({
      url: guideUrl(locale, key),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
      alternates: {languages: guideAlternates(key)},
    })),
  ]);
  return [...pages, ...landing, ...guides];
}
