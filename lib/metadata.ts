import type {Metadata} from 'next';
import {getTranslations} from 'next-intl/server';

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

/** Translated <title> and meta description for a page, from the `meta` namespace. */
export async function pageMetadata(params: Promise<{locale: string}>, key: MetaKey): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'meta'});
  return {
    title: t(`${key}Title`),
    description: t(`${key}Description`),
  };
}
