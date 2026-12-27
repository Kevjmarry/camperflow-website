import {getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import {GUIDES, headingId, readMinutes} from '@/lib/guides';
import {GUIDES_UI} from '@/lib/guides/ui';
import type {GuideBlock} from '@/lib/guides/types';
import {TRIAL_DAYS, fillLandingTokens as fill} from '@/lib/pricing';
import {GUIDE_KEYS, SITE_URL, guideSlug, guideUrl, guidesIndexUrl, landingSlug, type GuideKey, type GuideLocale} from '@/lib/seo';

const textColor = {color: 'var(--on-light-secondary)'};

const DATE_LOCALES: Record<GuideLocale, string> = {en: 'en-GB', de: 'de-DE', sk: 'sk-SK', pl: 'pl-PL', cs: 'cs-CZ'};

function formatDate(iso: string, locale: GuideLocale): string {
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {day: 'numeric', month: 'long', year: 'numeric'}).format(new Date(iso));
}

function Block({block, tipLabel}: {block: GuideBlock; tipLabel: string}) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 id={headingId(block.text)} className="scroll-mt-24 text-[24px] sm:text-[28px] font-bold tracking-tight leading-tight mt-12 mb-4" style={{color: 'var(--on-light-primary)'}}>
          {block.text}
        </h2>
      );
    case 'p':
      return <p className="text-[17px] leading-[1.75] mb-5" style={textColor}>{fill(block.text)}</p>;
    case 'list':
      return (
        <ul className="list-disc pl-6 mb-5 space-y-2 text-[17px] leading-[1.7]" style={textColor}>
          {block.items.map((item) => <li key={item}>{fill(item)}</li>)}
        </ul>
      );
    case 'checklist':
      return (
        <ul className="mb-6 space-y-2.5 text-[17px] leading-[1.6]" style={textColor}>
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[3px] shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center" style={{borderColor: 'var(--blue-brand)'}}>
                <svg viewBox="0 0 12 12" className="w-3 h-3" fill="none" stroke="#2563eb" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 6.2l2.2 2.2 4.8-5" />
                </svg>
              </span>
              <span>{fill(item)}</span>
            </li>
          ))}
        </ul>
      );
    case 'tip':
      return (
        <aside className="my-7 rounded-2xl border-l-4 p-5 text-[16px] leading-relaxed" style={{borderColor: 'var(--blue-brand)', backgroundColor: 'var(--surface-blue-pale)', color: 'var(--on-light-secondary)'}}>
          <strong style={{color: 'var(--blue-brand)'}}>{tipLabel}: </strong>
          {fill(block.text)}
        </aside>
      );
    case 'link':
      return (
        <p className="mb-6">
          <Link href={block.href} className="inline-flex items-center gap-1.5 text-[16px] font-semibold hover:underline" style={{color: 'var(--blue-brand)'}}>
            {fill(block.text)}
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
              <path d="M3 8h10M8 3l5 5-5 5" />
            </svg>
          </Link>
        </p>
      );
  }
}

/** One guide: breadcrumbs, title, contents, body, closing box, more guides, article structured data. */
export default async function GuideArticle({guideKey, locale}: {guideKey: GuideKey; locale: GuideLocale}) {
  const entry = GUIDES[guideKey];
  const g = entry[locale];
  const ui = GUIDES_UI[locale];
  const tPricing = await getTranslations('pricingPage');
  const headings = g.blocks.filter((b): b is {type: 'h2'; text: string} => b.type === 'h2');
  // Up to four other guides, starting with the ones after this one, so each guide links to different neighbours.
  const at = GUIDE_KEYS.indexOf(guideKey);
  const others = [...GUIDE_KEYS.slice(at + 1), ...GUIDE_KEYS.slice(0, at)].slice(0, 4);
  const trialHref = `https://app.camperflow.io/${locale}/signup?plan=core`;
  const landing = landingSlug(entry.landing, locale);

  // Article and breadcrumb structured data. `<` is escaped so the text can't close the script tag.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: g.title,
        description: g.description,
        inLanguage: locale,
        datePublished: entry.published,
        dateModified: entry.updated,
        mainEntityOfPage: guideUrl(locale, guideKey),
        image: `${SITE_URL}/${locale}/opengraph-image`,
        author: {'@type': 'Organization', name: 'CamperFlow', url: SITE_URL},
        publisher: {'@id': `${SITE_URL}/#organization`, '@type': 'Organization', name: 'CamperFlow', logo: {'@type': 'ImageObject', url: `${SITE_URL}/screenshots/logo.png`}},
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: ui.home, item: `${SITE_URL}/${locale}`},
          {'@type': 'ListItem', position: 2, name: ui.guides, item: guidesIndexUrl(locale)},
          {'@type': 'ListItem', position: 3, name: g.title, item: guideUrl(locale, guideKey)},
        ],
      },
    ],
  };

  return (
    <div className="relative" style={{background: '#f8fafc'}}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}} />
      <Navbar />
      <main className="pt-24 pb-16">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-[13px] mb-6" style={{color: 'var(--on-light-muted)'}}>
            <Link href="/" className="hover:underline">{ui.home}</Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="hover:underline">{ui.guides}</Link>
          </nav>

          <h1 className="text-[32px] sm:text-[42px] font-bold leading-[1.12] tracking-tight mb-5 hyphens-auto sm:hyphens-manual break-words" style={{color: 'var(--on-light-primary)'}}>
            {g.title}
          </h1>
          <p className="text-[13px] mb-6" style={{color: 'var(--on-light-muted)'}}>
            {ui.by} · {ui.updated.replace('{date}', formatDate(entry.updated, locale))} · {ui.minRead.replace('{n}', String(readMinutes(guideKey, locale)))}
          </p>
          <p className="text-[19px] leading-[1.7] mb-8" style={{color: 'var(--on-light-primary)'}}>{fill(g.intro)}</p>

          <nav aria-label={ui.contents} className="rounded-2xl border p-5 mb-4" style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}>
            <p className="text-[12px] font-semibold uppercase tracking-widest mb-3" style={{color: 'var(--on-light-muted)'}}>{ui.contents}</p>
            <ul className="space-y-1.5 text-[15px]">
              {headings.map((h) => (
                <li key={h.text}>
                  <a href={`#${headingId(h.text)}`} className="hover:underline" style={{color: 'var(--blue-brand)'}}>{h.text}</a>
                </li>
              ))}
            </ul>
          </nav>

          {g.blocks.map((block, i) => <Block key={i} block={block} tipLabel={ui.tip} />)}

          {/* Closing box */}
          <div data-cta-location="guide" className="mt-12 rounded-3xl border p-8 text-center" style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', boxShadow: '0 4px 32px rgba(15,23,42,0.06)'}}>
            <h2 className="text-[24px] font-bold tracking-tight mb-3" style={{color: 'var(--on-light-primary)'}}>{g.ctaTitle}</h2>
            <p className="text-[16px] leading-relaxed mb-6 max-w-xl mx-auto" style={textColor}>{fill(g.ctaBody)}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={trialHref} className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors">
                {tPricing('startTrial', {days: TRIAL_DAYS})}
              </a>
              {landing && (
                <Link href={`/${landing}`} className="inline-flex items-center px-6 py-3.5 rounded-xl text-[15px] font-semibold border transition-colors" style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)'}}>
                  {ui.seeHow}
                </Link>
              )}
            </div>
          </div>

          {/* More guides */}
          <section className="mt-12">
            <h2 className="text-[18px] font-bold mb-4" style={{color: 'var(--on-light-primary)'}}>{ui.more}</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {others.map((k) => (
                <li key={k}>
                  <Link href={`/guides/${guideSlug(k, locale)}`} className="block h-full rounded-2xl border p-4 text-[15px] font-semibold leading-snug hover:border-[#2563eb] transition-colors" style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', color: 'var(--on-light-primary)'}}>
                    {GUIDES[k][locale].title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
      <Footer />
      <ScrollObserver />
    </div>
  );
}
