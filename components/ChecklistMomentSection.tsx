import Image from 'next/image';
import { Link } from '@/navigation';
import { useTranslations } from 'next-intl';

export default function ChecklistMomentSection() {
  const t = useTranslations('homeMid');
  const features = [
    { label: t('checkFeature0Label'), desc: t('checkFeature0Desc') },
    { label: t('checkFeature1Label'), desc: t('checkFeature1Desc') },
    { label: t('checkFeature2Label'), desc: t('checkFeature2Desc') },
    { label: t('checkFeature3Label'), desc: t('checkFeature3Desc') },
  ];

  return (
    <section id="checklist-moment" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* Screenshot — left on desktop, below on mobile */}
          <div data-reveal="" className="flex justify-center order-last lg:order-first">
            <div style={{ width: '260px', position: 'relative' }}>
              <div
                className="rounded-[2rem] overflow-hidden border-2"
                style={{
                  borderColor: 'var(--border-light)',
                  boxShadow: '0 16px 48px rgba(15,23,42,0.12), 0 2px 8px rgba(15,23,42,0.06)',
                  aspectRatio: '9/16',
                  backgroundColor: 'var(--surface-slate)',
                  position: 'relative',
                }}
              >
                <Image
                  src="/screenshots/digital-checklists.png"
                  alt="CamperFlow digital checklist — guided pickup and return steps with photo evidence"
                  width={2561}
                  height={1600}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Copy */}
          <div data-reveal="" data-reveal-delay="1">
            <div
              className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
              style={{ backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)' }}
            >
              {t('checkBadge')}
            </div>
            <h2
              className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight mb-4"
              style={{ color: 'var(--on-light-primary)' }}
            >
              {t('checkHeadline')}
            </h2>
            <p
              className="text-[16px] leading-relaxed mb-8"
              style={{ color: 'var(--on-light-secondary)' }}
            >
              {t('checkBody')}
            </p>
            <div className="space-y-5">
              {features.map((f) => (
                <div key={f.label} className="flex gap-3">
                  <div
                    className="mt-0.5 w-5 h-5 rounded flex-shrink-0 flex items-center justify-center"
                    style={{ backgroundColor: 'var(--surface-blue-pale)', border: '1px solid var(--border-blue-light)' }}
                  >
                    <svg viewBox="0 0 10 10" fill="none" stroke="#2563eb" strokeWidth={2} strokeLinecap="round" className="w-2.5 h-2.5">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold mb-0.5" style={{ color: 'var(--on-light-primary)' }}>{f.label}</div>
                    <div className="text-[13px] leading-relaxed" style={{ color: 'var(--on-light-muted)' }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                href="/checklists"
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold"
                style={{ color: 'var(--blue-brand)' }}
              >
                {t('checkLink')}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
