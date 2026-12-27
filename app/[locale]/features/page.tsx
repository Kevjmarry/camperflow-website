import Image from 'next/image';
import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import FleetLinks from '@/components/FleetLinks';
import CapabilityGroups, {type CapabilityGroup} from '@/components/CapabilityGroups';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'features');
}

export default async function FeaturesPage() {
  const t = await getTranslations('featuresPage');

  const groups = t.raw('groups') as CapabilityGroup[];

  const evidenceItems = [
    {
      src: '/screenshots/operations.png',
      width: 2561,
      height: 5507,
      label: t('evidence0Label'),
      desc: t('evidence0Desc'),
    },
    {
      src: '/screenshots/digital-checklists.png',
      width: 2561,
      height: 1600,
      label: t('evidence1Label'),
      desc: t('evidence1Desc'),
    },
    {
      src: '/screenshots/compliance-monitoring.png',
      width: 2561,
      height: 1600,
      label: t('evidence2Label'),
      desc: t('evidence2Desc'),
    },
  ];

  return (
    <div
      className="features-page relative overflow-hidden"
      style={{background: '#eef4ff'}}
    >
      <style>{`
        .features-page .ribbon-root { mix-blend-mode: multiply; }
        .features-page main, .features-page footer { position: relative; z-index: 25; }
      `}</style>
      <AnimatedRibbon />
      <Navbar />
      <main>

        {/* ── 1. Hero ────────────────────────────────────────────────── */}
        <section className="pt-20 pb-0 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl pt-6 pb-16 lg:pt-8">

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
                className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.08] tracking-tight mb-6"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('heroHeadline')}
              </h1>

              <p
                className="text-[18px] leading-relaxed mb-8 max-w-2xl"
                style={{color: 'var(--on-light-secondary)'}}
              >
                {t('heroSubheadline')}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
                >
                  {t('heroCta')}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                    <path d="M3 8h10M8 3l5 5-5 5" />
                  </svg>
                </Link>
                <a
                  href="#capabilities"
                  className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold border transition-colors"
                  style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
                >
                  {t('heroSecondary')}
                </a>
              </div>

              <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                {t('heroTrust')}
              </p>
            </div>
          </div>
        </section>

        {/* ── 2–4. Capability groups: Standard, Online booking, Digital contracts ── */}
        <CapabilityGroups groups={groups} firstId="capabilities" />

        {/* ── 6. In practice — screenshot crops ───────────────────────── */}
        <section className="py-14 lg:py-20">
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
                {t('evidenceBadge')}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight"
                style={{color: 'var(--on-light-primary)'}}
              >
                {t('evidenceHeadline')}
              </h2>
            </div>

            <div className="grid sm:grid-cols-3 gap-5">
              {evidenceItems.map((item, i) => (
                <div
                  key={item.src}
                  data-reveal=""
                  data-reveal-delay={String(i + 1) as '1' | '2' | '3'}
                  className="rounded-2xl overflow-hidden border"
                  style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-light)'}}
                >
                  <div style={{height: '200px', overflow: 'hidden'}}>
                    <Image
                      src={item.src}
                      alt={item.label}
                      width={item.width}
                      height={item.height}
                      style={{width: '100%', height: 'auto', display: 'block'}}
                    />
                  </div>
                  <div className="px-4 py-3.5 border-t" style={{borderColor: 'var(--border-light)'}}>
                    <div className="text-[13px] font-semibold mb-1" style={{color: 'var(--on-light-primary)'}}>
                      {item.label}
                    </div>
                    <div className="text-[12px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


        {/* ── 7. Links to the landing page for each kind of fleet ────── */}
        <FleetLinks className="pt-0 pb-16" />

      </main>
      <ScrollObserver />
      <Footer />
    </div>
  );
}
