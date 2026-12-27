import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import PricingFAQAccordion from '@/components/PricingFAQAccordion';
import {fillLandingTokens as fill} from '@/lib/pricing';

// Sections shared by the keyword landing pages and the comparison pages.

export const badgeStyle = {
  backgroundColor: 'var(--surface-blue-pale)',
  borderColor: 'var(--border-blue-light)',
  color: 'var(--blue-brand)',
};

export function SectionBadge({children}: {children: React.ReactNode}) {
  return (
    <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
      {children}
    </div>
  );
}

/** Pricing in one line: the numbers come from lib/pricing.ts. */
export async function LandingPricing({trialHref, trialLabel}: {trialHref: string; trialLabel: string}) {
  const t = await getTranslations('landing.shared');
  return (
    <section className="py-14 lg:py-20" data-cta-location="pricing_box">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal=""
          className="rounded-2xl border p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12"
          style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}
        >
          <div className="flex-1">
            <SectionBadge>{t('pricingBadge')}</SectionBadge>
            <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3" style={{color: 'var(--on-light-primary)'}}>
              {fill(t.raw('pricingHeadline'))}
            </h2>
            <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
              {fill(t.raw('pricingBody'))}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={trialHref}
              className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
            >
              {trialLabel}
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold border transition-colors"
              style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
            >
              {t('pricingLink')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Questions and answers; items are already filled with fillLandingTokens. */
export async function LandingFaq({headline, items}: {headline: string; items: {q: string; a: string}[]}) {
  const t = await getTranslations('landing.shared');
  return (
    <section className="py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="" className="mb-6">
          <SectionBadge>{t('faqBadge')}</SectionBadge>
          <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight" style={{color: 'var(--on-light-primary)'}}>
            {headline}
          </h2>
        </div>
        <PricingFAQAccordion items={items} />
      </div>
    </section>
  );
}
