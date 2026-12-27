import {notFound} from 'next/navigation';
import GuideArticle from '@/components/GuideArticle';
import {guideMetadata} from '@/lib/metadata';
import {findGuide, hasGuides} from '@/lib/seo';

// One guide. Addresses per language are in GUIDE_PAGES (lib/seo.ts); any other address is a 404.
// Rendered on request like the rest of the site (no generateStaticParams: with next-intl reading
// the language from the request, a pre-built list stays empty and every guide would be a 404).
type Params = Promise<{locale: string; slug: string}>;

export async function generateMetadata({params}: {params: Params}) {
  const {locale, slug} = await params;
  const key = findGuide(locale, slug);
  if (!key || !hasGuides(locale)) notFound();
  return guideMetadata(locale, key);
}

export default async function Page({params}: {params: Params}) {
  const {locale, slug} = await params;
  const key = findGuide(locale, slug);
  if (!key || !hasGuides(locale)) notFound();
  return <GuideArticle guideKey={key} locale={locale} />;
}
