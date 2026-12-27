import type {LandingKey} from '@/lib/seo';

/**
 * One block of a guide's body. Text may contain {days} and the other tokens of
 * fillLandingTokens (lib/pricing.ts); they are filled when the guide is rendered.
 */
export type GuideBlock =
  | {type: 'h2'; text: string}
  | {type: 'p'; text: string}
  | {type: 'list'; items: string[]}
  | {type: 'checklist'; items: string[]}
  | {type: 'tip'; text: string}
  /** A link to another page of the site, shown as an arrow link. `href` without the language, e.g. '/online-booking'. */
  | {type: 'link'; href: string; text: string};

export type Guide = {
  /** The page's <h1>. */
  title: string;
  /** The browser tab title and search result title (" | CamperFlow" is added). */
  metaTitle: string;
  /** Search result snippet, about 150 characters. */
  description: string;
  /** The opening paragraph, shown larger under the title. */
  intro: string;
  blocks: GuideBlock[];
  ctaTitle: string;
  ctaBody: string;
};

export type GuideEntry = {
  /** ISO dates: first published and last changed. Change `updated` whenever the text changes. */
  published: string;
  updated: string;
  /** The landing page the guide's closing box links to. */
  landing: LandingKey;
  en: Guide;
  de: Guide;
};
