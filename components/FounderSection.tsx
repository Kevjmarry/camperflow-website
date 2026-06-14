import { useTranslations } from 'next-intl';

export default function FounderSection() {
  const t = useTranslations('founder');
  return (
    <section
      id="founder"
      className="py-14 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          data-reveal=""
          className="max-w-3xl rounded-3xl border p-8 lg:p-12"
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
            style={{ backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)' }}
          >
            {t('homeBadge')}
          </div>

          <div
            className="mb-8 px-4 py-3 rounded-xl border"
            style={{ backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)' }}
          >
            <p className="text-[14px] font-semibold" style={{ color: 'var(--on-light-primary)' }}>
              {t('proof')}
            </p>
            <p className="text-[13px] mt-1 leading-relaxed" style={{ color: 'var(--on-light-secondary)' }}>
              {t('proofSupporting')}
            </p>
          </div>

          <h2
            className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight mb-10"
            style={{ color: 'var(--on-light-primary)' }}
          >
            {t('homeHeadline')}
          </h2>

          <div
            className="border-l-2 pl-6 mb-10 space-y-4"
            style={{ borderColor: 'var(--blue-brand)' }}
          >
            <p className="text-[17px] leading-relaxed" style={{ color: 'var(--on-light-secondary)' }}>
              {t('homeBody1')}
            </p>
            <p className="text-[17px] leading-relaxed" style={{ color: 'var(--on-light-secondary)' }}>
              {t('homeBody2')}
            </p>
            <p className="text-[17px] leading-relaxed" style={{ color: 'var(--on-light-secondary)' }}>
              {t('homeBody3')}
            </p>
          </div>

          {/* Aviation influence tags */}
          <div className="flex flex-wrap gap-2 mb-10">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-[12px] font-medium border"
                style={{ backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)' }}
              >
                {t(`tag${i}`)}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-[14px] font-bold flex-shrink-0 border-2"
              style={{ backgroundColor: '#1e3a5f', borderColor: 'var(--border-blue-light)', color: '#f1f5f9' }}
            >
              KM
            </div>
            <div>
              <div className="text-[15px] font-semibold" style={{ color: 'var(--on-light-primary)' }}>
                {t('name')}
              </div>
              <div className="text-[13px]" style={{ color: 'var(--on-light-muted)' }}>
                {t('homeRole')}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
