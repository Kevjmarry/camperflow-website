import {notFound} from 'next/navigation';
import LandingPage from '@/components/LandingPage';
import {landingMetadata} from '@/lib/metadata';
import {findLanding, landingKeysFor, landingSlug} from '@/lib/seo';

// Keyword landing pages ("motorhome rental software" and so on). Each language has its own
// addresses, listed in LANDING_PAGES in lib/seo.ts; any other address here is a 404.
export const dynamicParams = false;

export function generateStaticParams({params: {locale}}: {params: {locale: string}}) {
  return landingKeysFor(locale).map((key) => ({slug: landingSlug(key, locale)!}));
}

type Params = Promise<{locale: string; slug: string}>;

export async function generateMetadata({params}: {params: Params}) {
  const {locale, slug} = await params;
  const key = findLanding(locale, slug);
  if (!key) notFound();
  return landingMetadata(locale, key);
}

export default async function Page({params}: {params: Params}) {
  const {locale, slug} = await params;
  const key = findLanding(locale, slug);
  if (!key) notFound();
  return <LandingPage pageKey={key} locale={locale} />;
}
