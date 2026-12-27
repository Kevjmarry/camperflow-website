// Google Analytics runs only on the live site (Vercel production) and only when the
// measurement ID is set: never on preview deployments or localhost. Server-only.

/** The GA4 measurement ID to use on this request, or undefined when Analytics is off. */
export function analyticsId(): string | undefined {
  if (process.env.VERCEL_ENV !== 'production') return undefined;
  const id = process.env.NEXT_PUBLIC_GA_ID?.trim();
  return id && /^G-[A-Z0-9]+$/.test(id) ? id : undefined;
}
