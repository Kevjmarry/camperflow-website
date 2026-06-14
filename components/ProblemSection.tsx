import { useTranslations } from 'next-intl';

const BEFORE_ICONS = ['📋', '💬', '📸', '📅', '🚐'];

export default function ProblemSection() {
  const t = useTranslations('problem');
  const BEFORE = BEFORE_ICONS.map((icon, i) => ({ icon, label: t(`before${i}`) }));
  const AFTER = [0, 1, 2, 3, 4].map((i) => ({ label: t(`after${i}`) }));
  return (
    <section
      id="problem"
      className="py-14 lg:py-20"
    >
      <div data-reveal="" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="max-w-2xl mb-14">
          <div
            className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
            style={{ backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-light)', color: 'var(--on-light-muted)' }}
          >
            {t('homeBadge')}
          </div>
          <h2
            className="text-[30px] sm:text-[38px] font-bold tracking-tight leading-tight mb-4"
            style={{ color: 'var(--on-light-primary)' }}
          >
            {t('homeHeadline')}
          </h2>
          <p className="text-[17px] leading-relaxed" style={{ color: 'var(--on-light-secondary)' }}>
            {t('homeIntro')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">

          {/* Before column */}
          <div
            className="rounded-2xl border p-6 lg:p-8"
            style={{ backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-light)', boxShadow: '0 2px 16px rgba(15,23,42,0.05)' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#fee2e2' }}
              >
                <svg viewBox="0 0 12 12" fill="none" stroke="#ef4444" strokeWidth={2} strokeLinecap="round" className="w-3 h-3">
                  <path d="M2 2l8 8M10 2l-8 8" />
                </svg>
              </div>
              <span className="text-[14px] font-bold uppercase tracking-widest" style={{ color: '#ef4444' }}>
                {t('withoutLabel')}
              </span>
            </div>
            <div className="space-y-3">
              {BEFORE.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                  style={{ backgroundColor: '#fff7f7', borderColor: '#fee2e2' }}
                >
                  <span className="text-[18px] flex-shrink-0">{item.icon}</span>
                  <span className="text-[14px] leading-snug" style={{ color: '#7f1d1d' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* After column */}
          <div
            className="rounded-2xl border p-6 lg:p-8"
            style={{ backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-light)', boxShadow: '0 2px 16px rgba(15,23,42,0.05)' }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: '#dcfce7' }}
              >
                <svg viewBox="0 0 12 12" fill="none" stroke="#16a34a" strokeWidth={2} strokeLinecap="round" className="w-3 h-3">
                  <path d="M2 6l3 3 5-5" />
                </svg>
              </div>
              <span className="text-[14px] font-bold uppercase tracking-widest" style={{ color: '#16a34a' }}>
                {t('withLabel')}
              </span>
            </div>
            <div className="space-y-3">
              {AFTER.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl border"
                  style={{ backgroundColor: '#f0fdf4', borderColor: '#bbf7d0' }}
                >
                  <div className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#86efac' }}>
                    <svg viewBox="0 0 10 10" fill="none" stroke="#15803d" strokeWidth={2} strokeLinecap="round" className="w-2.5 h-2.5">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" />
                    </svg>
                  </div>
                  <span className="text-[14px] leading-snug" style={{ color: '#14532d' }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
