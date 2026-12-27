import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import PageHero from '@/components/PageHero';
import CapabilityGroups, {type CapabilityGroup} from '@/components/CapabilityGroups';
import {LandingFaq, LandingPricing} from '@/components/LandingSections';
import PageFinalCta from '@/components/PageFinalCta';
import {TRIAL_DAYS, fillLandingTokens as fill} from '@/lib/pricing';
import {vehicleKeysFor, landingSlug, type LandingKey} from '@/lib/seo';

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
  const others = vehicleKeysFor(locale).filter((key) => key !== pageKey);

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

        <LandingPricing trialHref={trialHref} trialLabel={trialLabel} />

        <LandingFaq headline={t('faqHeadline')} items={faq} />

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
