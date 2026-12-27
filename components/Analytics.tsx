'use client';

import {useEffect} from 'react';
import {CONSENT_EVENT, deleteAnalyticsCookies, getConsent, type Consent} from '@/lib/consent';

type Props = {
  /** GA4 measurement ID; this component is only rendered on the live site (lib/analytics.ts). */
  gaId: string;
  locale: string;
  /** The menu's plain "Contact" label: those links are not demo clicks. */
  contactLabel: string;
};

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  __cfGaLoaded?: boolean;
  [key: `ga-disable-${string}`]: boolean | undefined;
};

/** Loads Google's tag, only after the visitor accepted. Advertising stays denied. */
function loadGoogle(id: string) {
  const w = window as unknown as GtagWindow;
  w[`ga-disable-${id}`] = false;
  if (w.__cfGaLoaded && w.gtag) {
    w.gtag('consent', 'update', {analytics_storage: 'granted'});
    return;
  }
  w.__cfGaLoaded = true;
  w.dataLayer = w.dataLayer || [];
  // gtag.js expects the arguments object itself on the data layer.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
    analytics_storage: 'denied',
  });
  w.gtag('consent', 'update', {analytics_storage: 'granted'});
  w.gtag('js', new Date());
  // Sends the page_view for this page. Later page changes are counted by GA4's enhanced
  // measurement (browser history), so no page_view is sent by hand.
  w.gtag('config', id);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Stops Analytics and removes its cookies. */
function stopGoogle(id: string) {
  const w = window as unknown as GtagWindow;
  w[`ga-disable-${id}`] = true;
  w.gtag?.('consent', 'update', {analytics_storage: 'denied'});
  deleteAnalyticsCookies();
}

/** Where on the page a button sits: its nearest data-cta-location, else navbar, footer, hero or final_cta. */
function ctaLocation(el: Element): string {
  const tagged = el.closest('[data-cta-location]');
  if (tagged) return tagged.getAttribute('data-cta-location') || 'page';
  if (el.closest('header')) return 'navbar';
  if (el.closest('footer')) return 'footer';
  const main = el.closest('main');
  if (!main) return 'page';
  let top: Element | null = el;
  while (top && top.parentElement !== main) top = top.parentElement;
  if (!top) return 'page';
  const blocks = Array.from(main.children);
  const i = blocks.indexOf(top);
  if (i === 0) return 'hero';
  if (i === blocks.length - 1) return 'final_cta';
  return top.id || `section_${i + 1}`;
}

export default function Analytics({gaId, locale, contactLabel}: Props) {
  // Follow the visitor's choice: load after Accept, stop and clean up after Reject.
  useEffect(() => {
    if (getConsent() === 'granted') loadGoogle(gaId);
    const onChange = (e: Event) => {
      const choice = (e as CustomEvent<Consent>).detail;
      if (choice === 'granted') loadGoogle(gaId);
      else stopGoogle(gaId);
    };
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, [gaId]);

  // trial_click and demo_click, from one listener for the whole page. No personal data.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const w = window as unknown as GtagWindow;
      if (getConsent() !== 'granted' || !w.gtag) return;
      const a = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!a) return;
      let url: URL;
      try {
        url = new URL(a.href, window.location.href);
      } catch {
        return;
      }
      if (url.hostname === 'app.camperflow.io' && /^\/[a-z]{2}\/signup\/?$/.test(url.pathname)) {
        w.gtag('event', 'trial_click', {plan: url.searchParams.get('plan') || 'none', location: ctaLocation(a), site_language: locale});
        return;
      }
      const isContactPage = url.origin === window.location.origin && /^(\/[a-z]{2})?\/contact\/?$/.test(url.pathname);
      if (isContactPage && !a.closest('footer') && a.textContent?.trim() !== contactLabel) {
        w.gtag('event', 'demo_click', {location: ctaLocation(a), site_language: locale});
      }
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [locale, contactLabel]);

  return null;
}
