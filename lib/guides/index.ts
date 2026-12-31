// All guides. Add a guide: write its file here, add its addresses to GUIDE_PAGES in lib/seo.ts,
// and list it below. Server-only: the text is not sent to the browser with every page.

import type {GuideKey, GuideLocale} from '@/lib/seo';
import type {Guide, GuideEntry} from './types';
import {sk} from './translations/sk';
import {pl} from './translations/pl';
import {cs} from './translations/cs';
import {handoverChecklist} from './handover-checklist';
import {damageEvidence} from './damage-evidence';
import {guestPreparation} from './guest-preparation';
import {turnaround} from './turnaround';
import {seasonStart} from './season-start';
import {directBookings} from './direct-bookings';
import {doubleBookings} from './double-bookings';
import {pricing} from './pricing';
import {depositMileage} from './deposit-mileage';

const SOURCES: Record<GuideKey, GuideEntry> = {
  handoverChecklist,
  damageEvidence,
  guestPreparation,
  turnaround,
  seasonStart,
  directBookings,
  doubleBookings,
  pricing,
  depositMileage,
};

/** Slovak, Polish and Czech text, one file per language, translated from the English. */
const TRANSLATIONS: Record<'sk' | 'pl' | 'cs', Record<GuideKey, Guide>> = {sk, pl, cs};

/** Every guide with its dates, landing page and text in every guide language. */
export const GUIDES = Object.fromEntries(
  (Object.keys(SOURCES) as GuideKey[]).map((key) => [
    key,
    {...SOURCES[key], sk: TRANSLATIONS.sk[key], pl: TRANSLATIONS.pl[key], cs: TRANSLATIONS.cs[key]},
  ]),
) as Record<GuideKey, GuideEntry & Record<'sk' | 'pl' | 'cs', Guide>>;

/** Reading time from the word count, at about 200 words a minute. */
export function readMinutes(key: GuideKey, locale: GuideLocale): number {
  const g = GUIDES[key][locale];
  const text = [g.intro, ...g.blocks.flatMap((b) => ('items' in b ? b.items : [b.text]))].join(' ');
  return Math.max(1, Math.round(text.split(/\s+/).length / 200));
}

/** A heading's anchor id, for the table of contents. */
export function headingId(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/ß/g, 'ss')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
