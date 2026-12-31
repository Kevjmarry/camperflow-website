import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'de', 'sk', 'pl', 'cs'],
  defaultLocale: 'en',
  // No hreflang Link header from the middleware: it swaps only the locale prefix
  // (so localized slugs like /en/guides/<slovak-slug> 404) and points x-default at
  // unprefixed URLs. Each page's <head> already has the correct hreflang links
  // (lib/metadata.ts), and the sitemap lists them too.
  alternateLinks: false,
});
