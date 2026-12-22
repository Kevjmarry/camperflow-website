// Company details and open decisions for the Terms and Privacy pages, in one place.
// Any '[TODO: …]' value or LEGAL_TODOS entry still needs a real answer before
// these pages go live.

import {fillPricingTokens} from '@/lib/pricing';

// From the Slovak Commercial Register (orsr.sk) and EU VIES, checked 2026-12-11.
// The sentences around them (legal.address, legal.registration) are translated in messages/*.json.
export const LEGAL_DETAILS = {
  company: 'Epic Travel s. r. o.',
  street: 'Sokolská 62/15, 020 61 Lednické Rovne',
  ico: '47 173 564',
  vatId: 'SK2023781617',
  fileNo: '28265/R',
  email: 'info@camperflow.io',
  // Required on the site by the Slovak e-commerce act (zákon č. 22/2004 Z. z., § 4 ods. 1 písm. c).
  phone: '+421 903 663 136',
};

/** The date these pages take effect (shown as "Last updated"), formatted per language on the page. */
export const LEGAL_EFFECTIVE_DATE = '2026-12-22';

/** Paragraphs written as {todo:key} in the messages render as a TODO box with this text. */
export const LEGAL_TODOS: Record<string, string> = {};

export type LegalSection = {h: string; p?: string[]; items?: string[]; after?: string[]};

/** Fills {key} tokens from vars, then the pricing tokens ({days}, {graceDays}, {paidMonths}…). */
export function fillLegal(text: string, vars: Record<string, string>): string {
  let out = fillPricingTokens(text);
  for (const [key, value] of Object.entries(vars)) out = out.replaceAll(`{${key}}`, value);
  return out;
}

/** The TODO text when a paragraph is a {todo:key} marker, otherwise null. */
export function legalTodo(text: string): string | null {
  const m = /^\{todo:([a-z]+)\}$/.exec(text.trim());
  return m ? (LEGAL_TODOS[m[1]] ?? `Missing TODO text for "${m[1]}"`) : null;
}
