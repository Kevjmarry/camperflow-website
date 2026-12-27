// All guides. Add a guide: write its file here, add its addresses to GUIDE_PAGES in lib/seo.ts,
// and list it below. Server-only: the text is not sent to the browser with every page.

import type {GuideKey} from '@/lib/seo';
import type {GuideEntry} from './types';
import {handoverChecklist} from './handover-checklist';
import {damageEvidence} from './damage-evidence';
import {guestPreparation} from './guest-preparation';
import {turnaround} from './turnaround';
import {seasonStart} from './season-start';
import {directBookings} from './direct-bookings';

export const GUIDES: Record<GuideKey, GuideEntry> = {
  handoverChecklist,
  damageEvidence,
  guestPreparation,
  turnaround,
  seasonStart,
  directBookings,
};

/** Reading time from the word count, at about 200 words a minute. */
export function readMinutes(key: GuideKey, locale: 'en' | 'de'): number {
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
