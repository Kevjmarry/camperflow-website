'use client';

import {useState, useTransition, useRef, useEffect, useSyncExternalStore} from 'react';
import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from '@/navigation';
import {pathInLocale} from '@/lib/seo';
import {Link} from '@/navigation';
import {routing} from '@/i18n/routing';

const localeNames: Record<string, string> = {
  en: 'English',
  de: 'Deutsch',
  sk: 'Slovenčina',
  pl: 'Polski',
  cs: 'Čeština',
};

const productPages = [
  {key: 'features', href: '/features'},
  {key: 'operations', href: '/operations'},
  {key: 'checklists', href: '/checklists'},
  {key: 'guestExperience', href: '/guest-experience'},
  {key: 'onlineBooking', href: '/online-booking'},
  {key: 'contracts', href: '/contracts'},
] as const;

const topLinks = [
  {key: 'pricing', href: '/pricing'},
  {key: 'faq', href: '/faq'},
  {key: 'about', href: '/about'},
  {key: 'contact', href: '/contact'},
] as const;

// Christmas logo, 21 Dec to 3 Jan (Europe/Bratislava), the same dates as the snow in the CF app.
// Checked in the browser so a cached page can't keep the wrong logo. ?snow=on / ?snow=off forces it.
// To remove: delete this function, noSubscribe, the christmas line in Navbar, and public/screenshots/logo-christmas.png.
function christmasLogoActive(now: Date): boolean {
  const force = new URLSearchParams(window.location.search).get('snow');
  if (force === 'on') return true;
  if (force === 'off') return false;
  const parts = new Intl.DateTimeFormat('en-GB', {timeZone: 'Europe/Bratislava', month: 'numeric', day: 'numeric'}).formatToParts(now);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return (month === 12 && day >= 21) || (month === 1 && day <= 3);
}

const noSubscribe = () => () => {};

export default function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productOpen, setProductOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const langRef = useRef<HTMLDivElement>(null);
  // Server render and first paint use the normal logo; the browser then checks the date.
  const christmas = useSyncExternalStore(noSubscribe, () => christmasLogoActive(new Date()), () => false);

  function switchLocale(next: string) {
    if (next === locale) return;
    setLangOpen(false);
    startTransition(() => {
      // Landing, comparison and guide pages have a different address in each language (lib/seo.ts).
      router.replace(pathInLocale(pathname, locale, next) ?? pathname, {locale: next});
    });
  }

  useEffect(() => {
    if (!langOpen) return;
    function handle(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [langOpen]);

  return (
    <header
      className="site-nav fixed top-0 left-0 right-0 z-50 border-b"
      style={{
        backgroundColor: 'rgba(248, 250, 252, 0.82)',
        borderColor: 'rgba(14, 30, 54, 0.07)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
            <Image
              src={christmas ? '/screenshots/logo-christmas.png' : '/screenshots/logo.png'}
              alt="CamperFlow"
              width={28}
              height={28}
              className="rounded-md flex-shrink-0"
            />
            <span className="font-semibold text-[15px] tracking-tight" style={{color: '#0f172a'}}>
              CamperFlow
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {/* Product dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductOpen(true)}
              onMouseLeave={() => setProductOpen(false)}
            >
              <button
                className="px-3 py-2 text-[13px] font-medium rounded-md transition-colors flex items-center gap-1"
                style={{color: '#475569'}}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLButtonElement).style.color = '#0f172a';
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(0,0,0,0.05)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLButtonElement).style.color = '#475569';
                  (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                }}
                onClick={() => setProductOpen((o) => !o)}
                aria-expanded={productOpen}
                aria-haspopup="true"
              >
                {t('product')}
                <svg
                  className={`w-3 h-3 transition-transform duration-150 ${productOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {productOpen && (
                <div
                  className="absolute top-full left-0 mt-1 w-52 rounded-lg border py-1 shadow-lg z-50"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.97)',
                    borderColor: 'rgba(14, 30, 54, 0.09)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                  }}
                >
                  {productPages.map(({key, href}) => (
                    <Link
                      key={key}
                      href={href}
                      className="block px-4 py-2.5 text-[13px] transition-colors"
                      style={{color: '#334155'}}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLAnchorElement).style.color = '#0f172a';
                        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(0,0,0,0.04)';
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLAnchorElement).style.color = '#334155';
                        (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                      }}
                      onClick={() => setProductOpen(false)}
                    >
                      {t(key)}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Top-level links */}
            {topLinks.map(({key, href}) => (
              <Link
                key={key}
                href={href}
                className="px-3 py-2 text-[13px] font-medium rounded-md transition-colors"
                style={{color: '#475569'}}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#0f172a';
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'rgba(0,0,0,0.05)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLAnchorElement).style.color = '#475569';
                  (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                }}
              >
                {t(key)}
              </Link>
            ))}
          </nav>

          {/* Right: language switcher + CTA */}
          <div className="flex items-center gap-3">
            <div ref={langRef} className="hidden sm:block" style={{position: 'relative'}}>
              <button
                onClick={() => setLangOpen((v) => !v)}
                disabled={isPending}
                style={{
                  padding: '3px 8px',
                  borderRadius: '6px',
                  border: '1px solid',
                  borderColor: langOpen ? '#2563eb' : 'rgba(14,30,54,0.15)',
                  background: langOpen ? 'rgba(37,99,235,0.08)' : 'transparent',
                  color: langOpen ? '#2563eb' : '#64748b',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: isPending ? 'default' : 'pointer',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  opacity: isPending ? 0.6 : 1,
                  lineHeight: '1.4',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {locale}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{flexShrink: 0}}>
                  <path
                    d={langOpen ? 'M2 7l3-4 3 4' : 'M2 3l3 4 3-4'}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {langOpen && (
                <div
                  style={{
                    position: 'absolute',
                    right: 0,
                    top: 'calc(100% + 4px)',
                    background: 'rgba(255,255,255,0.97)',
                    border: '1px solid rgba(14,30,54,0.09)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    zIndex: 50,
                    minWidth: '140px',
                    padding: '4px',
                  }}
                >
                  {routing.locales.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => switchLocale(loc)}
                      disabled={isPending}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: '100%',
                        padding: '6px 8px',
                        borderRadius: '4px',
                        border: 'none',
                        background: locale === loc ? 'rgba(37,99,235,0.08)' : 'transparent',
                        color: locale === loc ? '#2563eb' : '#0f172a',
                        fontSize: '13px',
                        fontWeight: locale === loc ? 600 : 400,
                        cursor: locale === loc ? 'default' : 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#64748b', minWidth: '22px'}}>
                        {loc}
                      </span>
                      {localeNames[loc]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center text-[13px] font-medium px-4 py-2 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white transition-colors"
            >
              {t('bookDemo')}
            </Link>

            {/* Hamburger */}
            <button
              className="md:hidden p-2 flex flex-col gap-[5px]"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle navigation"
            >
              <span
                className="block w-5 h-0.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: '#0f172a',
                  transform: mobileOpen ? 'translateY(7px) rotate(45deg)' : 'none',
                }}
              />
              <span
                className="block w-5 h-0.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: '#0f172a',
                  opacity: mobileOpen ? 0 : 1,
                }}
              />
              <span
                className="block w-5 h-0.5 rounded-full transition-all duration-200"
                style={{
                  backgroundColor: '#0f172a',
                  transform: mobileOpen ? 'translateY(-7px) rotate(-45deg)' : 'none',
                }}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4 space-y-1"
          style={{
            backgroundColor: 'rgba(248, 250, 252, 0.97)',
            borderColor: 'rgba(14, 30, 54, 0.07)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
          }}
        >
          {/* Product section */}
          <p
            className="px-3 pt-1 pb-0.5 text-[10px] font-semibold uppercase tracking-widest"
            style={{color: '#64748b'}}
          >
            {t('product')}
          </p>
          {productPages.map(({key, href}) => (
            <Link
              key={key}
              href={href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 text-sm rounded-md"
              style={{color: '#334155'}}
            >
              {t(key)}
            </Link>
          ))}

          <div className="pt-2" style={{borderTop: '1px solid rgba(14,30,54,0.08)'}}>
            {topLinks.map(({key, href}) => (
              <Link
                key={key}
                href={href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-sm rounded-md"
                style={{color: '#334155'}}
              >
                {t(key)}
              </Link>
            ))}
          </div>

          <div className="pt-3 mt-2 border-t flex items-center justify-between" style={{borderColor: 'rgba(14,30,54,0.08)'}}>
            <div style={{position: 'relative'}}>
              <button
                onClick={() => setLangOpen((v) => !v)}
                disabled={isPending}
                style={{
                  padding: '3px 8px',
                  borderRadius: '6px',
                  border: '1px solid',
                  borderColor: langOpen ? '#2563eb' : 'rgba(14,30,54,0.15)',
                  background: langOpen ? 'rgba(37,99,235,0.08)' : 'transparent',
                  color: langOpen ? '#2563eb' : '#64748b',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: isPending ? 'default' : 'pointer',
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                }}
              >
                {locale}
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{flexShrink: 0}}>
                  <path
                    d={langOpen ? 'M2 7l3-4 3 4' : 'M2 3l3 4 3-4'}
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              {langOpen && (
                <div
                  style={{
                    position: 'absolute',
                    left: 0,
                    bottom: 'calc(100% + 4px)',
                    background: 'rgba(255,255,255,0.97)',
                    border: '1px solid rgba(14,30,54,0.09)',
                    borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                    zIndex: 50,
                    minWidth: '140px',
                    padding: '4px',
                  }}
                >
                  {routing.locales.map((loc) => (
                    <button
                      key={loc}
                      onClick={() => { switchLocale(loc); setMobileOpen(false); }}
                      disabled={isPending}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        width: '100%',
                        padding: '6px 8px',
                        borderRadius: '4px',
                        border: 'none',
                        background: locale === loc ? 'rgba(37,99,235,0.08)' : 'transparent',
                        color: locale === loc ? '#2563eb' : '#0f172a',
                        fontSize: '13px',
                        fontWeight: locale === loc ? 600 : 400,
                        cursor: locale === loc ? 'default' : 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <span style={{fontSize: '11px', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', color: '#64748b', minWidth: '22px'}}>
                        {loc}
                      </span>
                      {localeNames[loc]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium px-4 py-2 rounded-lg"
              style={{backgroundColor: 'var(--blue-brand)', color: 'white'}}
            >
              {t('bookDemo')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
