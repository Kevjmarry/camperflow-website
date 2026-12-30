import type {ReactNode} from 'react';
import {useTranslations} from 'next-intl';
import {Link} from '@/navigation';

type Props = {
  /** Tags the demo button for analytics (data-cta-location). */
  location: string;
  className?: string;
  /** Extra content under the card, e.g. the pricing page's setup tiles. */
  children?: ReactNode;
};

/** The free setup service offer: we set up the account for the customer. Used on the home and pricing pages. */
export default function FreeSetupSection({location, className = 'py-14 lg:py-20', children}: Props) {
  const t = useTranslations('freeSetup');
  const tCta = useTranslations('cta');
  const items = t.raw('items') as string[];

  return (
    <section id="free-setup" className={className} data-cta-location={location}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal=""
          className="rounded-3xl border p-7 sm:p-10 lg:p-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:items-center"
          style={{
            backgroundColor: 'rgba(255,255,255,0.86)',
            borderColor: 'var(--border-light)',
            boxShadow: '0 4px 32px rgba(15,23,42,0.06)',
          }}
        >
          <div>
            <div
              className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
              style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)'}}
            >
              {t('badge')}
            </div>
            <h2
              className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3 break-words"
              style={{color: 'var(--on-light-primary)'}}
            >
              {t('headline')}
            </h2>
            <p className="text-[16px] leading-relaxed mb-3" style={{color: 'var(--on-light-secondary)'}}>
              {t('body')}
            </p>
            <p className="flex items-start gap-2 text-[14px] leading-relaxed mb-6" style={{color: 'var(--on-light-secondary)'}}>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 mt-[3px] shrink-0" style={{color: 'var(--blue-brand)'}} aria-hidden="true">
                <path d="M8 1.5 3 3.5v4c0 3.2 2.1 5.4 5 6.5 2.9-1.1 5-3.3 5-6.5v-4L8 1.5z" />
                <path d="m5.8 8 1.6 1.6L10.4 6.5" />
              </svg>
              <span>{t('access')}</span>
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
              >
                {tCta('button')}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </Link>
              <span className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                {t('note')}
              </span>
            </div>
          </div>

          <ul className="grid grid-cols-2 gap-3">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-center gap-2.5 rounded-xl border px-4 py-3 text-[14px] font-semibold"
                style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--on-light-primary)'}}
              >
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5 shrink-0" style={{color: 'var(--blue-brand)'}}>
                  <path d="M2 6l2.5 2.5L10 3" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {children}
      </div>
    </section>
  );
}
