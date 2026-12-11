// Company details and open decisions for the Terms and Privacy pages, in one place.
// Every '[TODO: …]' value and every entry in LEGAL_TODOS still needs a real answer before
// these pages go live. Have the finished pages reviewed by a lawyer.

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
  updated: '[TODO: date these pages take effect]',
};

/** Paragraphs written as {todo:key} in the messages render as a TODO box with this text. */
export const LEGAL_TODOS: Record<string, string> = {
  dpa: 'Data processing agreement: describe or link the DPA customers get for the guest and driver data CamperFlow processes for them.',
  liability: 'Limitation of liability: wording from your lawyer.',
  deletion: "What happens to a company's data after it cancels or its account is closed: how long it is kept, and whether it can be exported first.",
  law: 'Governing law and courts. Likely Slovak law and Slovak courts, as Epic Travel s. r. o. is registered in Slovakia: confirm with your lawyer.',
  transfers: 'International transfers: which region Supabase stores data in, and the safeguards used for providers outside the EU/EEA.',
  retention: 'Retention periods: contact form emails, account data after cancellation, invoices (legal minimum).',
};

export type LegalSection = {h: string; p?: string[]; items?: string[]; after?: string[]};

/** Fills {key} tokens from vars, then {days} and {graceDays}. */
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
