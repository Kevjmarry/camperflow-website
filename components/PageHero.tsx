import CtaLink from '@/components/CtaLink';

type Props = {
  badge: string;
  headline: string;
  subheadline: string;
  primary: {href: string; label: string};
  secondary?: {href: string; label: string};
  trust?: string;
  /** Optional small pill shown next to the badge, e.g. "Add-on". */
  tag?: string;
};

export default function PageHero({badge, headline, subheadline, primary, secondary, trust, tag}: Props) {
  return (
    <section className="pt-20 pb-0 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl pt-6 pb-12 lg:pt-8">
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] font-semibold border"
              style={{
                backgroundColor: 'var(--surface-blue-pale)',
                borderColor: 'var(--border-blue-light)',
                color: 'var(--blue-brand)',
              }}
            >
              <div className="w-1.5 h-1.5 rounded-full" style={{backgroundColor: 'var(--blue-brand)'}} />
              {badge}
            </div>
            {tag && (
              <div
                className="inline-block px-2.5 py-1.5 rounded-full text-[12px] font-semibold"
                style={{backgroundColor: 'var(--navy-800)', color: '#fff'}}
              >
                {tag}
              </div>
            )}
          </div>

          <h1
            className="text-[36px] sm:text-[48px] lg:text-[56px] font-bold leading-[1.08] tracking-tight mb-5"
            style={{color: 'var(--on-light-primary)'}}
          >
            {headline}
          </h1>

          <p className="text-[18px] leading-relaxed mb-8 max-w-2xl" style={{color: 'var(--on-light-secondary)'}}>
            {subheadline}
          </p>

          <div className="flex flex-wrap gap-3 mb-5">
            <CtaLink
              href={primary.href}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
            >
              {primary.label}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </CtaLink>
            {secondary && (
              <a
                href={secondary.href}
                className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold border transition-colors"
                style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
              >
                {secondary.label}
              </a>
            )}
          </div>

          {trust && (
            <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
              {trust}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
