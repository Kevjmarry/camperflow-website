import {notFound} from 'next/navigation';
import GuidesIndex from '@/components/GuidesIndex';
import {guidesIndexMetadata} from '@/lib/metadata';
import {hasGuides} from '@/lib/seo';

// The guides overview. Guides exist in English and German only; other languages get a 404.
type Params = Promise<{locale: string}>;

export async function generateMetadata({params}: {params: Params}) {
  const {locale} = await params;
  if (!hasGuides(locale)) notFound();
  return guidesIndexMetadata(locale);
}

export default async function Page({params}: {params: Params}) {
  const {locale} = await params;
  if (!hasGuides(locale)) notFound();
  return <GuidesIndex locale={locale} />;
}
