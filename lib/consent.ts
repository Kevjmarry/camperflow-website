// The visitor's cookie choice, kept in the browser's localStorage (not a cookie) for 6 months.
// Nothing here talks to Google: components/Analytics.tsx reacts to the choice.

export type Consent = 'granted' | 'denied';

const KEY = 'cf-consent';
/** Ask again after about 6 months. */
export const CONSENT_MAX_AGE_MS = 183 * 24 * 60 * 60 * 1000;
/** Fired on window when the choice changes. */
export const CONSENT_EVENT = 'cf-consent-change';
/** Fired on window when the visitor asks to see the banner again (footer "Cookie settings"). */
export const CONSENT_OPEN_EVENT = 'cf-consent-open';

export function getConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const {choice, at} = JSON.parse(raw) as {choice?: string; at?: number};
    if ((choice !== 'granted' && choice !== 'denied') || typeof at !== 'number') return null;
    if (Date.now() - at > CONSENT_MAX_AGE_MS) {
      window.localStorage.removeItem(KEY);
      return null;
    }
    return choice;
  } catch {
    return null;
  }
}

export function setConsent(choice: Consent): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({choice, at: Date.now()}));
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  window.dispatchEvent(new CustomEvent<Consent>(CONSENT_EVENT, {detail: choice}));
}

export function openConsentSettings(): void {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}

/** Deletes Google Analytics cookies (_ga and _ga_*) on this host and its parent domains. */
export function deleteAnalyticsCookies(): void {
  const names = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((name) => name === '_ga' || name.startsWith('_ga_'));
  const parts = window.location.hostname.split('.');
  const domains = [''];
  for (let i = 0; i < parts.length - 1; i++) domains.push(`domain=.${parts.slice(i).join('.')};`, `domain=${parts.slice(i).join('.')};`);
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; ${domain}`;
    }
  }
}

type Gtag = (...args: unknown[]) => void;

/** Sends an event, but only when Analytics is loaded and the visitor accepted. */
export function trackEvent(name: string, params: Record<string, string>): void {
  const w = window as unknown as {gtag?: Gtag};
  if (getConsent() !== 'granted' || typeof w.gtag !== 'function') return;
  w.gtag('event', name, params);
}
