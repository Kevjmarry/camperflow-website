import {useTranslations} from 'next-intl';
import {Link} from '@/navigation';
import CapIcon from '@/components/CapIcon';

type OutcomeCard = {
  icon: string;
  tag: string;
  title: string;
  desc: string;
  bullets: string[];
  href: string;
  link: string;
  addOn: boolean;
};

/** Homepage: the three outcomes — run the fleet, get bookings, go paperless. */
export default function OutcomesSection() {
  const t = useTranslations('outcomes');
  const cards = t.raw('cards') as OutcomeCard[];

  return (
    <section id="outcomes" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="" className="max-w-2xl mb-10">
          <div
            className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
            style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)'}}
          >
            {t('badge')}
          </div>
          <h2 className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight mb-4" style={{color: 'var(--on-light-primary)'}}>
            {t('headline')}
          </h2>
          <p className="text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
            {t('body')}
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {cards.map((card, i) => (
            <div
              key={card.title}
              data-reveal=""
              data-reveal-delay={String(i + 1)}
              className="spot-card flex flex-col rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--surface-white)',
                borderColor: 'var(--border-light)',
                boxShadow: '0 2px 12px rgba(15,23,42,0.04)',
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{backgroundColor: 'rgba(37,99,235,0.08)'}}>
                  <CapIcon name={card.icon} />
                </div>
                <span
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold"
                  style={
                    card.addOn
                      ? {backgroundColor: 'var(--navy-800)', color: '#fff'}
                      : {backgroundColor: 'var(--surface-blue-pale)', color: 'var(--blue-brand)', border: '1px solid var(--border-blue-light)'}
                  }
                >
                  {card.tag}
                </span>
              </div>
              <h3 className="text-[20px] font-bold tracking-tight mb-2" style={{color: 'var(--on-light-primary)'}}>
                {card.title}
              </h3>
              <p className="text-[14px] leading-relaxed mb-4" style={{color: 'var(--on-light-secondary)'}}>
                {card.desc}
              </p>
              <ul className="flex-1 space-y-2 mb-6">
                {card.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                    <svg viewBox="0 0 10 10" fill="none" stroke="#2563eb" strokeWidth={2} strokeLinecap="round" className="w-2.5 h-2.5 mt-[5px] shrink-0">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" />
                    </svg>
                    {b}
                  </li>
                ))}
              </ul>
              <Link href={card.href} className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{color: 'var(--blue-brand)'}}>
                {card.link}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
