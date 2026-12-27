import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import {GUIDES, readMinutes} from '@/lib/guides';
import {GUIDES_UI} from '@/lib/guides/ui';
import {GUIDE_KEYS, guideSlug, type GuideLocale} from '@/lib/seo';

/** The guides overview: one card per guide. */
export default function GuidesIndex({locale}: {locale: GuideLocale}) {
  const ui = GUIDES_UI[locale];
  return (
    <div className="relative" style={{background: '#f8fafc'}}>
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-[32px] sm:text-[44px] font-bold leading-[1.1] tracking-tight mb-4 max-w-3xl hyphens-auto sm:hyphens-manual break-words" style={{color: 'var(--on-light-primary)'}}>
            {ui.indexTitle}
          </h1>
          <p className="text-[18px] leading-relaxed mb-10 max-w-2xl" style={{color: 'var(--on-light-secondary)'}}>{ui.indexIntro}</p>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GUIDE_KEYS.map((key) => {
              const g = GUIDES[key][locale];
              return (
                <li key={key}>
                  <Link
                    href={`/guides/${guideSlug(key, locale)}`}
                    className="spot-card flex flex-col h-full rounded-2xl border p-6 hover:border-[#2563eb] transition-colors"
                    style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', boxShadow: '0 2px 12px rgba(15,23,42,0.04)'}}
                  >
                    <span className="text-[18px] font-bold leading-snug mb-3" style={{color: 'var(--on-light-primary)'}}>{g.title}</span>
                    <span className="text-[14px] leading-relaxed mb-4 flex-1" style={{color: 'var(--on-light-muted)'}}>{g.description}</span>
                    <span className="text-[13px] font-semibold" style={{color: 'var(--blue-brand)'}}>
                      {ui.read} · {ui.minRead.replace('{n}', String(readMinutes(key, locale)))}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </main>
      <Footer />
      <ScrollObserver />
    </div>
  );
}
