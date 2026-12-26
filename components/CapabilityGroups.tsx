import {Link} from '@/navigation';
import CapIcon from '@/components/CapIcon';

export type Capability = {icon: string; title: string; desc: string};
export type CapabilityGroup = {
  badge: string;
  headline: string;
  body?: string;
  /** Optional small pill next to the badge, e.g. "Add-on". */
  tag?: string;
  link?: {href: string; label: string};
  items: Capability[];
};

const badgeStyle = {
  backgroundColor: 'var(--surface-blue-pale)',
  borderColor: 'var(--border-blue-light)',
  color: 'var(--blue-brand)',
};

export default function CapabilityGroups({
  groups,
  firstId,
}: {
  groups: CapabilityGroup[];
  firstId?: string;
}) {
  return (
    <>
      {groups.map((group, gi) => (
        <section key={gi} id={gi === 0 ? firstId : undefined} className="py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div data-reveal="" className="max-w-2xl mb-8">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <div
                  className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest border"
                  style={badgeStyle}
                >
                  {group.badge}
                </div>
                {group.tag && (
                  <div
                    className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold"
                    style={{backgroundColor: 'var(--navy-800)', color: '#fff'}}
                  >
                    {group.tag}
                  </div>
                )}
              </div>
              <h2
                className="text-[24px] sm:text-[30px] font-bold tracking-tight leading-tight"
                style={{color: 'var(--on-light-primary)'}}
              >
                {group.headline}
              </h2>
              {group.body && (
                <p className="mt-3 text-[16px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
                  {group.body}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((cap, ci) => (
                <div
                  key={ci}
                  data-reveal=""
                  data-reveal-delay={String((ci % 3) + 1)}
                  className="spot-card rounded-2xl border p-5"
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
                    <CapIcon name={cap.icon} />
                  </div>
                  <div className="text-[14px] font-semibold mb-1.5" style={{color: 'var(--on-light-primary)'}}>
                    {cap.title}
                  </div>
                  <div className="text-[13px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
                    {cap.desc}
                  </div>
                </div>
              ))}
            </div>

            {group.link && (
              <div className="mt-6">
                <Link
                  href={group.link.href}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold"
                  style={{color: 'var(--blue-brand)'}}
                >
                  {group.link.label}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                    <path d="M3 8h10M8 3l5 5-5 5" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      ))}
    </>
  );
}
