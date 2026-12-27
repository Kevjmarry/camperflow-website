import {Link} from '@/navigation';
import CtaLink from '@/components/CtaLink';

type Props = {
  badge: string;
  headline: string;
  body: string;
  primary: {href: string; label: string};
  secondary?: {href: string; label: string};
  note?: string;
};

/** Closing call-to-action card, same look as the homepage final CTA. */
export default function PageFinalCta({badge, headline, body, primary, secondary, note}: Props) {
  return (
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
            style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)'}}
          >
            {badge}
          </div>
          <h2
            className="text-[28px] sm:text-[40px] font-bold tracking-tight leading-tight mb-4 max-w-2xl mx-auto"
            style={{color: 'var(--on-light-primary)'}}
          >
            {headline}
          </h2>
          <p className="text-[17px] leading-relaxed mb-10 max-w-xl mx-auto" style={{color: 'var(--on-light-secondary)'}}>
            {body}
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <CtaLink
              href={primary.href}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
            >
              {primary.label}
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M3 8h10M8 3l5 5-5 5" />
              </svg>
            </CtaLink>
            {secondary && (
              <Link
                href={secondary.href}
                className="inline-flex items-center px-8 py-4 rounded-xl text-[15px] font-semibold border transition-colors"
                style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}
              >
                {secondary.label}
              </Link>
            )}
          </div>
          {note && (
            <p className="text-[13px]" style={{color: 'var(--on-light-muted)'}}>
              {note}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
