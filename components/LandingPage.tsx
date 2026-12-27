import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import PageHero from '@/components/PageHero';
import CapabilityGroups, {type CapabilityGroup} from '@/components/CapabilityGroups';
import PricingFAQAccordion from '@/components/PricingFAQAccordion';
import PageFinalCta from '@/components/PageFinalCta';
import {PLANS, CURRENCY_SYMBOL, TRIAL_DAYS, fillPricingTokens} from '@/lib/pricing';
import {landingKeysFor, landingSlug, type LandingKey} from '@/lib/seo';

const badgeStyle = {
  backgroundColor: 'var(--surface-blue-pale)',
  borderColor: 'var(--border-blue-light)',
  color: 'var(--blue-brand)',
};

const MIN_VEHICLES = Math.min(...PLANS.map((p) => p.vehicles));
const MAX_VEHICLES = Math.max(...PLANS.map((p) => p.vehicles));
const FROM_PRICE = `${CURRENCY_SYMBOL}${Math.min(...PLANS.map((p) => p.price))}`;

/** Numbers in landing copy always come from lib/pricing.ts. */
function fill(text: string): string {
  // Copy is read with t.raw, so these tokens are replaced here rather than by next-intl.
  return fillPricingTokens(text)
    .replaceAll('{minVehicles}', String(MIN_VEHICLES))
    .replaceAll('{maxVehicles}', String(MAX_VEHICLES))
    .replaceAll('{price}', FROM_PRICE);
}

/** One keyword landing page: shared layout, copy from messages `landing.pages.<key>`. */
export default async function LandingPage({pageKey, locale}: {pageKey: LandingKey; locale: string}) {
  const t = await getTranslations(`landing.pages.${pageKey}`);
  const tShared = await getTranslations('landing.shared');
  const tPricing = await getTranslations('pricingPage');
  const tNav = await getTranslations('nav');
  const tVehicles = await getTranslations('landing.vehicles');

  const trialHref = `https://app.camperflow.io/${locale}/signup?plan=core`;
  const trialLabel = tPricing('startTrial', {days: TRIAL_DAYS});

  const problems = t.raw('problems') as CapabilityGroup;
  const core = tShared.raw('core') as CapabilityGroup;
  const addOns = tShared.raw('addOns') as CapabilityGroup;
  const groups: CapabilityGroup[] = [
    problems,
    {...core, link: {href: '/features', label: tShared('coreLink')}},
    {...addOns, link: {href: '/pricing', label: tShared('addOnsLink')}},
  ].map((g) => ({
    ...g,
    headline: fill(g.headline),
    body: g.body && fill(g.body),
    items: g.items.map((item) => ({...item, desc: fill(item.desc)})),
  }));

  const faq = (t.raw('faq') as {q: string; a: string}[]).map((item) => ({q: fill(item.q), a: fill(item.a)}));
  const others = landingKeysFor(locale).filter((key) => key !== pageKey);

  return (
    <div className="landing-page relative overflow-hidden" style={{background: '#eef4ff'}}>
      <style>{`
        .landing-page .ribbon-root { mix-blend-mode: multiply; }
        .landing-page main, .landing-page footer { position: relative; z-index: 25; }
      `}</style>
      <AnimatedRibbon />
      <Navbar />
      <main>
        <PageHero
          badge={t('heroBadge')}
          headline={t('heroHeadline')}
          subheadline={fill(t.raw('heroBody'))}
          primary={{href: trialHref, label: trialLabel}}
          secondary={{href: `/${locale}/contact`, label: tNav('bookDemo')}}
          trust={fill(tShared.raw('heroTrust'))}
        />

        <CapabilityGroups groups={groups} firstId="features" />

        {/* Pricing in one line: the numbers come from lib/pricing.ts */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal=""
              className="rounded-2xl border p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-12"
              style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}
            >
              <div className="flex-1">
                <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
                  {tShared('pricingBadge')}
                </div>
                <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3" style={{color: 'var(--on-light-primary)'}}>
                  {fill(tShared.raw('pricingHeadline'))}
                </h2>
                <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                  {fill(tShared.raw('pricingBody'))}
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
                  {tShared('pricingLink')}
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Questions */}
        <section className="py-14 lg:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="mb-6">
              <div className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border" style={badgeStyle}>
                {tShared('faqBadge')}
              </div>
              <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight" style={{color: 'var(--on-light-primary)'}}>
                {t('faqHeadline')}
              </h2>
            </div>
            <PricingFAQAccordion items={faq} />
          </div>
        </section>

        {/* The other landing pages in this language */}
        {others.length > 0 && (
          <section className="pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-[14px] font-semibold mb-3" style={{color: 'var(--on-light-primary)'}}>
                {tShared('othersHeading')}
              </p>
              <div className="flex flex-wrap gap-3">
                {others.map((key) => (
                  <Link
                    key={key}
                    href={`/${landingSlug(key, locale)}`}
                    className="inline-flex items-center px-4 py-2 rounded-full text-[14px] font-medium border transition-colors hover:border-[#2563eb]"
                    style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)', backgroundColor: 'var(--surface-white)'}}
                  >
                    {tVehicles(key)}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <PageFinalCta
          badge={t('heroBadge')}
          headline={t('ctaHeadline')}
          body={fill(t.raw('ctaBody'))}
          primary={{href: trialHref, label: trialLabel}}
          secondary={{href: '/contact', label: tNav('bookDemo')}}
        />
      </main>
      <Footer />
      <ScrollObserver />
    </div>
  );
}
