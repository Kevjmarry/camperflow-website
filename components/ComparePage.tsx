import {getTranslations} from 'next-intl/server';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import PageHero from '@/components/PageHero';
import CapabilityGroups, {type CapabilityGroup} from '@/components/CapabilityGroups';
import PageFinalCta from '@/components/PageFinalCta';
import {LandingFaq, LandingPricing, SectionBadge} from '@/components/LandingSections';
import {TRIAL_DAYS, fillLandingTokens as fill} from '@/lib/pricing';
import type {LandingKey} from '@/lib/seo';

type Row = {label: string; them: string; us: string};

const fillGroup = (g: CapabilityGroup): CapabilityGroup => ({
  ...g,
  headline: fill(g.headline),
  body: g.body && fill(g.body),
  items: g.items.map((item) => ({...item, desc: fill(item.desc)})),
});

/**
 * "<Competitor> alternative" page. Every statement about the other product must come from its own
 * website, with the date it was checked shown under the table (messages `landing.pages.<key>.tableNote`).
 */
export default async function ComparePage({pageKey, locale}: {pageKey: LandingKey; locale: string}) {
  const t = await getTranslations(`landing.pages.${pageKey}`);
  const tShared = await getTranslations('landing.shared');
  const tPricing = await getTranslations('pricingPage');
  const tNav = await getTranslations('nav');

  const trialHref = `https://app.camperflow.io/${locale}/signup?plan=core`;
  const trialLabel = tPricing('startTrial', {days: TRIAL_DAYS});

  const rows = (t.raw('rows') as Row[]).map((r) => ({label: r.label, them: fill(r.them), us: fill(r.us)}));
  const features = [
    tShared.raw('core') as CapabilityGroup,
    tShared.raw('addOns') as CapabilityGroup,
  ].map(fillGroup);
  features[0] = {...features[0], link: {href: '/features', label: tShared('coreLink')}};
  features[1] = {...features[1], link: {href: '/pricing', label: tShared('addOnsLink')}};
  const suitsThem = fillGroup(t.raw('suitsThem') as CapabilityGroup);
  const faq = (t.raw('faq') as {q: string; a: string}[]).map((item) => ({q: fill(item.q), a: fill(item.a)}));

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

        {/* Side by side: only facts the other company publishes */}
        <section id="comparison" className="py-14 lg:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl mb-8">
              <SectionBadge>{t('tableBadge')}</SectionBadge>
              <h2 className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight" style={{color: 'var(--on-light-primary)'}}>
                {t('tableHeadline')}
              </h2>
            </div>
            {/* Phones: one card per row, so neither product's column gets cut off */}
            <div className="sm:hidden space-y-3">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="rounded-2xl border p-4 text-[14px] leading-relaxed"
                  style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}
                >
                  <div className="font-semibold mb-2" style={{color: 'var(--on-light-primary)'}}>{r.label}</div>
                  <dl className="space-y-2">
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wide" style={{color: 'var(--on-light-muted)'}}>{t('themName')}</dt>
                      <dd style={{color: 'var(--on-light-secondary)'}}>{r.them}</dd>
                    </div>
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-wide" style={{color: 'var(--blue-brand)'}}>CamperFlow</dt>
                      <dd style={{color: 'var(--on-light-secondary)'}}>{r.us}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
            <div
              data-reveal=""
              className="hidden sm:block rounded-2xl border overflow-hidden"
              style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}
            >
              <table className="w-full text-left text-[14px] leading-relaxed">
                <thead>
                  <tr style={{backgroundColor: 'var(--surface-blue-pale)'}}>
                    <th scope="col" className="p-4 w-[26%] font-semibold" style={{color: 'var(--on-light-muted)'}}>
                      <span className="sr-only">{t('tableBadge')}</span>
                    </th>
                    <th scope="col" className="p-4 font-semibold" style={{color: 'var(--on-light-primary)'}}>
                      {t('themName')}
                    </th>
                    <th scope="col" className="p-4 font-semibold" style={{color: 'var(--blue-brand)'}}>
                      CamperFlow
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.label} className="align-top" style={{borderTop: '1px solid var(--border-light)'}}>
                      <th scope="row" className="p-4 font-semibold" style={{color: 'var(--on-light-primary)'}}>
                        {r.label}
                      </th>
                      <td className="p-4" style={{color: 'var(--on-light-secondary)'}}>{r.them}</td>
                      <td className="p-4" style={{color: 'var(--on-light-secondary)'}}>{r.us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
              {t('tableNote')}
            </p>
          </div>
        </section>

        <CapabilityGroups groups={features} />

        {/* Where the other product may fit better: honest, from its own website */}
        <CapabilityGroups groups={[suitsThem]} />

        <LandingPricing trialHref={trialHref} trialLabel={trialLabel} />

        <LandingFaq headline={t('faqHeadline')} items={faq} />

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
