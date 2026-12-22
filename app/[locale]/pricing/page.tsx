import {getTranslations} from 'next-intl/server';
import Image from 'next/image';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import PricingFAQAccordion from '@/components/PricingFAQAccordion';
import AddOnPricing, {type AddOnPricingLabels} from '@/components/AddOnPricing';
import CapIcon from '@/components/CapIcon';
import CommissionCalculator from '@/components/CommissionCalculator';
import {TRIAL_DAYS, COMPLETE_SAVING_PERCENT, fillFaq} from '@/lib/pricing';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'pricing');
}

function TickIcon() {
  return (
    <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3 shrink-0" style={{color: 'var(--blue-brand)'}}>
      <path d="M2 6l2.5 2.5L10 3" />
    </svg>
  );
}

export default async function PricingPage() {
  const t = await getTranslations('pricingPage');
  const tc = await getTranslations('calculator');

  const labels: AddOnPricingLabels = {
    toggleLabel: t('toggleLabel'),
    billing: {
      label: t('billingLabel'),
      monthly: t('billingMonthly'),
      yearly: t('billingYearly'),
      badge: t.raw('yearlyBadge') as string,
      note: t.raw('yearlyNote') as string,
    },
    packages: {
      standard: t('pkgStandard'),
      booking: t('pkgBooking'),
      contracts: t('pkgContracts'),
      complete: t('pkgComplete'),
    },
    bestValue: t('bestValue'),
    mostPopular: t('mostPopular'),
    perMonth: t('perMonth'),
    perYear: t('perYear'),
    plusVat: t('plusVat'),
    vehiclesIncluded: t('vehiclesIncluded'),
    staffIncluded: t('staffIncluded'),
    startTrial: t('startTrial', {days: TRIAL_DAYS}),
    trialNote: t('trialNote'),
    plans: {
      starter: {name: t('starterName'), desc: t('starterDesc')},
      core:    {name: t('coreName'),    desc: t('coreDesc')},
      growth:  {name: t('growthName'),  desc: t('growthDesc')},
      pro:     {name: t('proName'),     desc: t('proDesc')},
    },
    standardIncluded: t.raw('cardIncluded') as string[],
    addOnIncluded: {booking: t('cardAddOnBooking'), contracts: t('cardAddOnContracts')},
    planPriceNote: t.raw('planPriceNote') as string,
    addOnNote: t('addOnNote'),
    table: {
      badge: t('tableBadge'),
      headline: t('tableHeadline'),
      body: t('tableBody', {percent: COMPLETE_SAVING_PERCENT}),
      plan: t('tablePlan'),
      booking: t('tableBooking'),
      contracts: t('tableContracts'),
      complete: t('tableComplete'),
      completeTotal: t.raw('tableCompleteTotal') as string,
      save: t.raw('tableSave') as string,
    },
  };

  const setupItems = [
    {
      title: t('setup0Title'),
      desc:  t('setup0Desc'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <circle cx="9" cy="6" r="3" stroke="#2563eb" strokeWidth="1.5" />
          <path d="M4 14v-1a5 5 0 0 1 10 0v1" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13.5 11l1.3 1.3 2.7-2.7" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      title: t('setup1Title'),
      desc:  t('setup1Desc'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="1.5" y="5" width="15" height="9" rx="2" stroke="#2563eb" strokeWidth="1.5" />
          <path d="M5 9h3M10 9h3" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" opacity=".55" />
          <path d="M6 4V2.5M12 4V2.5" stroke="#2563eb" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: t('setup2Title'),
      desc:  t('setup2Desc'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <rect x="2" y="1.5" width="8.5" height="13" rx="1.5" stroke="#2563eb" strokeWidth="1.4" />
          <rect x="7.5" y="4.5" width="8.5" height="11" rx="1.5" stroke="#2563eb" strokeWidth="1.4" opacity=".4" />
          <path d="M4.5 6.5h4M4.5 9h3M4.5 11.5h2" stroke="#2563eb" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: t('setup3Title'),
      desc:  t('setup3Desc'),
      icon: (
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path d="M9 2L3.5 4.5v5.5c0 3.5 2.5 5.5 5.5 6 3-.5 5.5-2.5 5.5-6V4.5L9 2z" stroke="#2563eb" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M6.5 9l2 2 4-4" stroke="#2563eb" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  const faqItems = fillFaq(t.raw('faq') as {q: string; a: string}[]);

  const fullFeatures = t.raw('standardFeatures') as {icon: string; title: string; desc: string}[];

  const screenshotItems = [
    {
      src: '/screenshots/operations.png',
      label: t('shot0Label'),
      desc: t('shot0Desc'),
      url: 'operations',
      w: 2561,
      h: 5507,
    },
    {
      src: '/screenshots/digital-checklists.png',
      label: t('shot1Label'),
      desc: t('shot1Desc'),
      url: 'checklists',
      w: 2561,
      h: 1600,
    },
    {
      src: '/screenshots/vehicle-readiness.png',
      label: t('shot2Label'),
      desc: t('shot2Desc'),
      url: 'vehicles',
      w: 2561,
      h: 1600,
    },
    {
      src: '/screenshots/guest-portal.png',
      label: t('shot3Label'),
      desc: t('shot3Desc'),
      url: 'guest-portal',
      w: 2561,
      h: 1600,
    },
  ];

  return (
    <div className="pricing-page relative overflow-hidden" style={{background: '#eef4ff'}}>
      <style>{`
        .pricing-page .ribbon-root { mix-blend-mode: multiply; }
        .pricing-page main, .pricing-page footer { position: relative; z-index: 25; }
      `}</style>
      <AnimatedRibbon />
      <Navbar />
      <main>

        {/* ── 1. Hero ──────────────────────────────────────────────── */}
        <section className="pt-20 pb-0 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl pt-6 pb-12 lg:pt-8">

              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold mb-6 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: 'var(--blue-brand)'}} />
                {t('heroBadge')}
              </div>

              <h1
                className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.08] tracking-tight mb-5"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('heroHeadline')}
              </h1>

              <p
                className="text-[18px] leading-relaxed mb-7 max-w-xl"
                style={{color: 'var(--on-light-secondary)'}}
              >
                {t('heroSubheadline')}
              </p>

              {/* Outcome framing pills */}
              <div className="flex flex-wrap gap-2 mb-8">
                {([t('outcome0'), t('outcome1', {days: TRIAL_DAYS}), t('outcome2')] as string[]).map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[12px] font-medium border"
                    style={{
                      backgroundColor: 'var(--surface-white)',
                      borderColor: 'var(--border-light)',
                      color: 'var(--on-light-secondary)',
                    }}
                  >
                    <TickIcon />
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 mb-5">
                <a
                  href="#plans"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
                >
                  {t('heroCta')}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M8 3l5 5-5 5M3 8h10" />
                  </svg>
                </a>
                <a
                  href="#faq"
                  className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold border transition-colors"
                  style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
                >
                  {t('heroSecondary')}
                </a>
              </div>

              <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                {t('heroTrust')}
              </p>

              <a
                href="#calculator"
                className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold hover:underline"
                style={{color: 'var(--blue-brand)'}}
              >
                {t('calcLink')}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5" aria-hidden="true">
                  <path d="M8 3v10M3 8l5 5 5-5" />
                </svg>
              </a>

            </div>
          </div>
        </section>

        {/* ── 2. Plans Grid ────────────────────────────────────────── */}
        <section id="plans" className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-10">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('plansBadge')}
              </div>
              <h2
                className="text-[26px] sm:text-[32px] font-bold tracking-tight leading-tight mb-3"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('plansHeadline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {t('plansSubheadline')}
              </p>
            </div>

            {/* Trial banner */}
            <div
              data-reveal=""
              className="mb-10 rounded-2xl border px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6"
              style={{backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-blue-light)', boxShadow: '0 2px 12px rgba(37,99,235,0.06)'}}
            >
              <div
                className="shrink-0 inline-flex items-center justify-center px-3 py-1.5 rounded-xl text-[13px] font-bold"
                style={{backgroundColor: 'var(--blue-brand)', color: '#fff'}}
              >
                {t('trialBadge', {days: TRIAL_DAYS})}
              </div>
              <p className="text-[14px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {t('trialBody', {days: TRIAL_DAYS})}
              </p>
            </div>

            <AddOnPricing labels={labels} />

            <p className="mt-6 text-[13px] text-center" style={{color: 'var(--on-light-muted)'}}>
              {t('plansFootnote')}
            </p>

          </div>
        </section>

        {/* ── 2b. Commission calculator ────────────────────────────── */}
        <section id="calculator" className="py-16 lg:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-10">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {tc('badge')}
              </div>
              <h2
                className="text-[26px] sm:text-[32px] font-bold tracking-tight leading-tight mb-3"
                style={{color: 'var(--on-light-primary)'}}
              >
                {tc('headline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {tc('intro')}
              </p>
            </div>

            <CommissionCalculator />

          </div>
        </section>

        {/* ── 3. What's Included in Every Plan ─────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-10">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('includedBadge')}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('includedHeadline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {t('includedSubheadline')}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {fullFeatures.map((feat, i) => (
                <div
                  key={i}
                  data-reveal=""
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--border-light)',
                    backgroundColor: 'var(--surface-white)',
                    boxShadow: '0 2px 12px rgba(15,23,42,0.04)',
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{backgroundColor: 'rgba(37,99,235,0.08)'}}
                  >
                    <CapIcon name={feat.icon} />
                  </div>
                  <div className="text-[14px] font-semibold mb-1.5" style={{color: 'var(--on-light-primary)'}}>
                    {feat.title}
                  </div>
                  <div className="text-[13px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
                    {feat.desc}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── 4. Platform Screenshots Strip ─────────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-10">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('screenshotsBadge')}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('screenshotsHeadline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {t('screenshotsSubheadline')}
              </p>
            </div>

            <div data-reveal="" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {screenshotItems.map((shot) => (
                <div key={shot.src} className="flex flex-col gap-3">
                  <div
                    className="rounded-xl overflow-hidden border"
                    style={{
                      borderColor: 'var(--border-light)',
                      boxShadow: '0 4px 24px rgba(15,23,42,0.08)',
                    }}
                  >
                    {/* Browser chrome */}
                    <div
                      className="flex items-center gap-2 px-3 py-2 border-b"
                      style={{backgroundColor: 'var(--surface-light)', borderColor: 'var(--border-light)'}}
                    >
                      <div className="flex gap-1">
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#fca5a5'}} />
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#fcd34d'}} />
                        <div className="w-2 h-2 rounded-full" style={{backgroundColor: '#86efac'}} />
                      </div>
                      <div
                        className="flex-1 text-center text-[10px] font-mono truncate"
                        style={{color: 'var(--on-light-muted)'}}
                      >
                        camperflow.io/{shot.url}
                      </div>
                    </div>
                    {/* Screenshot clipped to fixed height */}
                    <div style={{height: '160px', overflow: 'hidden'}}>
                      <Image
                        src={shot.src}
                        alt={shot.label}
                        width={shot.w}
                        height={shot.h}
                        style={{width: '100%', height: 'auto', display: 'block'}}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold mb-0.5" style={{color: 'var(--on-light-primary)'}}>
                      {shot.label}
                    </div>
                    <div className="text-[12px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
                      {shot.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── 5. Setup / Onboarding ─────────────────────────────────── */}
        <section className="py-16 lg:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-8">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('setupBadge')}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight mb-3"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('setupHeadline')}
              </h2>
              <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                {t('setupSubheadline')}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {setupItems.map((item, i) => (
                <div
                  key={i}
                  data-reveal=""
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: 'var(--border-light)',
                    backgroundColor: 'var(--surface-white)',
                    boxShadow: '0 2px 12px rgba(15,23,42,0.04)',
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{backgroundColor: 'rgba(37,99,235,0.08)'}}
                  >
                    {item.icon}
                  </div>
                  <div className="text-[14px] font-semibold mb-1.5" style={{color: 'var(--on-light-primary)'}}>
                    {item.title}
                  </div>
                  <div className="text-[13px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── 6. FAQ ───────────────────────────────────────────────── */}
        <section id="faq" className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div data-reveal="" className="max-w-2xl mb-8">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('faqBadge')}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('faqHeadline')}
              </h2>
            </div>

            <div
              data-reveal=""
              className="max-w-3xl rounded-2xl border overflow-hidden"
              style={{
                borderColor: 'var(--border-light)',
                backgroundColor: 'var(--surface-white)',
                boxShadow: '0 2px 12px rgba(15,23,42,0.04)',
              }}
            >
              <div className="px-6 lg:px-8">
                <PricingFAQAccordion items={faqItems} />
              </div>
            </div>

          </div>
        </section>

        {/* ── 7. Final CTA ─────────────────────────────────────────── */}
        <section className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              data-reveal=""
              className="rounded-3xl border p-10 lg:p-16 text-center"
              style={{
                backgroundColor: 'rgba(255,255,255,0.82)',
                backdropFilter: 'blur(20px) saturate(160%)',
                WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                borderColor: 'rgba(14,30,54,0.07)',
                boxShadow: '0 4px 32px rgba(15,23,42,0.06)',
              }}
            >
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-6 border"
                style={{
                  backgroundColor: 'var(--surface-blue-pale)',
                  borderColor: 'var(--border-blue-light)',
                  color: 'var(--blue-brand)',
                }}
              >
                {t('finalCtaBadge')}
              </div>

              <h2
                className="text-[28px] sm:text-[40px] font-bold tracking-tight leading-tight mb-4 max-w-2xl mx-auto"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('finalCtaHeadline')}
              </h2>

              <p
                className="text-[17px] leading-relaxed mb-10 max-w-xl mx-auto"
                style={{color: 'var(--on-light-secondary)'}}
              >
                {t('finalCtaBody')}
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
                >
                  {t('bookDemo')}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M3 8h10M8 3l5 5-5 5" />
                  </svg>
                </Link>
                <a
                  href="#plans"
                  className="inline-flex items-center px-8 py-4 rounded-xl text-[15px] font-semibold border transition-colors"
                  style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
                >
                  {t('heroCta')}
                </a>
              </div>

              <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                {t('finalCtaNote')}
              </p>
            </div>
          </div>
        </section>

      </main>
      <ScrollObserver />
      <Footer />
    </div>
  );
}
