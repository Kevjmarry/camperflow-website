// Company details and open decisions for the Terms and Privacy pages, in one place.
// Every '[TODO: …]' value and every entry in LEGAL_TODOS still needs a real answer before
// these pages go live. Have the finished pages reviewed by a lawyer.

import {fillPricingTokens} from '@/lib/pricing';

export const LEGAL_DETAILS = {
  company: '[TODO: legal company name]',
  address: '[TODO: registered address]',
  registration: '[TODO: company registration number, and VAT ID if any]',
  email: 'info@camperflow.io',
  updated: '[TODO: date these pages take effect]',
};

/** Paragraphs written as {todo:key} in the messages render as a TODO box with this text. */
export const LEGAL_TODOS: Record<string, string> = {
  dpa: 'Data processing agreement: describe or link the DPA customers get for the guest and driver data CamperFlow processes for them.',
  liability: 'Limitation of liability: wording from your lawyer.',
  deletion: "What happens to a company's data after it cancels or its account is closed: how long it is kept, and whether it can be exported first.",
  law: 'Governing law and courts, for example the country where your company is registered.',
  transfers: 'International transfers: which region Supabase stores data in, and the safeguards used for providers outside the EU/EEA.',
  retention: 'Retention periods: contact form emails, account data after cancellation, invoices (legal minimum).',
  authority: 'Name the data protection authority for the country where your company is registered.',
};

export type LegalSection = {h: string; p?: string[]; items?: string[]; after?: string[]};

/** Fills {company}, {address}, {registration}, {email}, {updated}, {days} and {graceDays}. */
export function fillLegal(text: string): string {
  let out = fillPricingTokens(text);
  for (const [key, value] of Object.entries(LEGAL_DETAILS)) out = out.replaceAll(`{${key}}`, value);
  return out;
}

/** The TODO text when a paragraph is a {todo:key} marker, otherwise null. */
export function legalTodo(text: string): string | null {
  const m = /^\{todo:([a-z]+)\}$/.exec(text.trim());
  return m ? (LEGAL_TODOS[m[1]] ?? `Missing TODO text for "${m[1]}"`) : null;
}
