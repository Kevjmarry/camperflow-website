'use client';

import {useEffect, useState, useSyncExternalStore} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/navigation';
import {CONSENT_EVENT, CONSENT_OPEN_EVENT, getConsent, setConsent} from '@/lib/consent';

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/**
 * The cookie banner: Accept and Reject look the same, nothing is pre-accepted, and the page stays
 * usable. Shown while there is no choice (or it is older than 6 months) and when the footer's
 * "Cookie settings" link is clicked. Only rendered on the live site, where Analytics runs.
 */
export default function CookieConsent() {
  const t = useTranslations('consent');
  const locale = useLocale();
  // Server and first paint: 'pending', so the banner never flashes for visitors who already chose.
  const choice = useSyncExternalStore(subscribe, () => getConsent() ?? 'none', () => 'pending');
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const onOpen = () => setReopened(true);
    window.addEventListener(CONSENT_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, onOpen);
  }, []);

  if (choice === 'pending' || (choice !== 'none' && !reopened)) return null;

  const decide = (value: 'granted' | 'denied') => {
    setConsent(value);
    setReopened(false);
  };
  const button =
    'flex-1 sm:flex-none min-w-[120px] px-5 py-2.5 rounded-xl text-[14px] font-semibold border transition-colors hover:bg-[#f1f5f9]';

  return (
    <div role="region" aria-label={t('label')} className="fixed inset-x-0 bottom-0 z-[60] p-3 sm:p-4" data-cookie-banner="">
      <div
        className="mx-auto max-w-3xl rounded-2xl border p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4"
        style={{backgroundColor: '#ffffff', borderColor: 'var(--border-light)', boxShadow: '0 8px 40px rgba(15,23,42,0.16)'}}
      >
        <p className="text-[14px] leading-relaxed flex-1" style={{color: 'var(--on-light-secondary)'}}>
          {t('text')}{' '}
          <Link href="/privacy" className="underline font-medium" style={{color: 'var(--blue-brand)'}}>
            {t('privacy')}
          </Link>
        </p>
        <div className="flex gap-3 shrink-0" lang={locale}>
          <button type="button" onClick={() => decide('denied')} className={button} style={{borderColor: '#0f172a', color: '#0f172a'}}>
            {t('reject')}
          </button>
          <button type="button" onClick={() => decide('granted')} className={button} style={{borderColor: '#0f172a', color: '#0f172a'}}>
            {t('accept')}
          </button>
        </div>
      </div>
    </div>
  );
}
