import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import PageHero from '@/components/PageHero';
import CapabilityGroups, {type CapabilityGroup} from '@/components/CapabilityGroups';
import ScreenshotCard from '@/components/ScreenshotCard';
import PageFinalCta from '@/components/PageFinalCta';
import PricingFAQAccordion from '@/components/PricingFAQAccordion';
import {PLANS, CURRENCY_SYMBOL, COMPLETE_SAVING_PERCENT, TRIAL_DAYS, fillFaq, type AddOnKey} from '@/lib/pricing';

export type AddOnScreenshot = {
  url: string;
  /** Leave out until the real screenshot exists. */
  src?: string;
  width?: number;
  height?: number;
};

type Props = {
  namespace: 'onlineBookingPage' | 'contractsPage';
  addOn: AddOnKey;
  className: string;
  /** One entry per item in the namespace's `screenshots` array, same order. */
  screenshots: AddOnScreenshot[];
};

const badgeStyle = {
  backgroundColor: 'var(--surface-blue-pale)',
  borderColor: 'var(--border-blue-light)',
  color: 'var(--blue-brand)',
};

/** Shared layout for the add-on product pages (/online-booking, /contracts). */
export default async function AddOnProductPage({namespace, addOn, className, screenshots}: Props) {
  const t = await getTranslations(namespace);
  const tShared = await getTranslations('addOnPages');
  const tCommon = await getTranslations('common');
  const tPricing = await getTranslations('pricingPage');

  const groups = t.raw('groups') as CapabilityGroup[];
  const shots = t.raw('screenshots') as {label: string; desc: string; placeholder: string}[];
  const faq = fillFaq(t.raw('faq') as {q: string; a: string}[]);
  const planNames = {
    starter: tPricing('starterName'),
    core: tPricing('coreName'),
    growth: tPricing('growthName'),
    pro: tPricing('proName'),
  };

  return (
    <div className={`${className} relative overflow-hidden`} style={{background: '#eef4ff'}}>
      <style>{`
        .${className} .ribbon-root { mix-blend-mode: multiply; }
        .${className} main, .${className} footer { position: relative; z-index: 25; }
      `}</style>
      <AnimatedRibbon />
      <Navbar />
      <main>
        <PageHero
          badge={t('heroBadge')}
          tag={tShared('addOnTag')}
          headline={t('heroHeadline')}
          subheadline={t('heroSubheadline')}
          primary={{href: '/pricing', label: tShared('heroCta')}}
          secondary={{href: '#capabilities', label: tShared('heroSecondary')}}
          trust={tShared('heroTrust', {days: TRIAL_DAYS})}
        />

        <CapabilityGroups groups={groups} firstId="capabilities" />

        {/* Screenshots — placeholders until real ones are supplied */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl mb-8">
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
                {tShared('screenshotsBadge')}
              </div>
              <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight" style={{color: 'var(--on-light-primary)'}}>
                {t('screenshotsHeadline')}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {shots.map((shot, i) => (
                <ScreenshotCard
                  key={shot.label}
                  src={screenshots[i]?.src}
                  width={screenshots[i]?.width}
                  height={screenshots[i]?.height}
                  url={screenshots[i]?.url ?? ''}
                  label={shot.label}
                  desc={shot.desc}
                  placeholderLabel={shot.placeholder}
                  viewLabel={tCommon('viewFullScreenshot')}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Price by plan size */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl mb-8">
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
                {tShared('priceBadge')}
              </div>
              <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3" style={{color: 'var(--on-light-primary)'}}>
                {t('priceHeadline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {tShared('priceBody')}
              </p>
            </div>
            <div data-reveal="" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {PLANS.map((plan) => (
                <div
                  key={plan.key}
                  className="spot-card rounded-2xl border p-5"
                  style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', boxShadow: '0 2px 12px rgba(15,23,42,0.04)'}}
                >
                  <div className="text-[11px] font-semibold uppercase tracking-widest mb-2" style={{color: 'var(--blue-brand)'}}>
                    {planNames[plan.key]}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[26px] font-bold tracking-tight" style={{color: 'var(--on-light-primary)'}}>
                      +{CURRENCY_SYMBOL}{plan.addOns[addOn]}
                    </span>
                    <span className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>{tPricing('perMonth')} {tPricing('plusVat')}</span>
                  </div>
                  <div className="text-[12px] mt-1" style={{color: 'var(--on-light-muted)'}}>
                    {tShared('planUpTo', {vehicles: plan.vehicles})}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-[14px]" style={{color: 'var(--on-light-secondary)'}}>
              {tShared('completeHint', {percent: COMPLETE_SAVING_PERCENT})}{' '}
              <Link href="/pricing" className="font-semibold" style={{color: 'var(--blue-brand)'}}>
                {tShared('seeAllPrices')}
              </Link>
            </p>
            <p className="mt-2 text-[13px]" style={{color: 'var(--on-light-muted)'}}>
              {tPricing('plansFootnote')}
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl mb-6">
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
                {tShared('faqBadge')}
              </div>
            </div>
            <div
              data-reveal=""
              className="max-w-3xl rounded-2xl border px-6"
              style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}
            >
              <PricingFAQAccordion items={faq} />
            </div>
          </div>
        </section>

        <PageFinalCta
          badge={tShared('ctaBadge')}
          headline={t('ctaHeadline')}
          body={tShared('ctaBody', {days: TRIAL_DAYS})}
          primary={{href: '/pricing', label: tShared('ctaPrimary')}}
          secondary={{href: '/contact', label: tShared('ctaSecondary')}}
          note={tPricing('plansFootnote')}
        />
      </main>
      <ScrollObserver />
      <Footer />
    </div>
  );
}
