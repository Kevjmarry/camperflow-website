import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/navigation';
import {compareKeysFor, hasGuides, landingSlug, vehicleKeysFor} from '@/lib/seo';
import {GUIDES_UI} from '@/lib/guides/ui';
import {analyticsId} from '@/lib/analytics';
import CookieSettingsButton from '@/components/CookieSettingsButton';

const productLinks = [
  {key: 'operations', href: '/operations'},
  {key: 'checklists', href: '/checklists'},
  {key: 'guestExperience', href: '/guest-experience'},
  {key: 'onlineBooking', href: '/online-booking'},
  {key: 'contracts', href: '/contracts'},
  {key: 'pricing', href: '/pricing'},
] as const;

const companyLinks = [
  {key: 'about', href: '/about'},
  {key: 'faq', href: '/faq'},
  {key: 'contact', href: '/contact'},
  {key: 'terms', href: '/terms'},
  {key: 'privacy', href: '/privacy'},
] as const;

export default function Footer() {
  const t = useTranslations('nav');
  const tCommon = useTranslations('common');
  const tLanding = useTranslations('landing');
  const locale = useLocale();
  const tConsent = useTranslations('consent');
  // "Cookie settings" only where the cookie banner exists (the live site).
  const analyticsOn = Boolean(analyticsId());
  // The keyword landing pages that exist in this language (RV is English only).
  const landingLinks = vehicleKeysFor(locale).map((key) => ({key, href: `/${landingSlug(key, locale)}`}));
  // Comparison pages ("Womoplus alternative"), English and German only.
  const compareLinks = compareKeysFor(locale).map((key) => ({key, href: `/${landingSlug(key, locale)}`}));
  return (
    <footer
      style={{
        backgroundColor: 'rgba(248, 250, 252, 0.88)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderTop: '1px solid rgba(14, 30, 54, 0.07)',
      }}
    >
      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {/* Brand + positioning line */}
          <div>
            <p
              className="text-[13px] font-semibold mb-2.5"
              style={{color: '#0f172a'}}
            >
              CamperFlow
            </p>
            <p
              className="text-[13px] leading-relaxed max-w-[200px]"
              style={{color: '#64748b'}}
            >
              {tCommon('footerTagline')}
            </p>
          </div>

          {/* Product links */}
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-widest mb-3.5"
              style={{color: '#94a3b8'}}
            >
              {t('product')}
            </p>
            <ul className="space-y-2.5">
              {productLinks.map(({key, href}) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13px] hover:text-[#0f172a] transition-colors"
                    style={{color: '#475569'}}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Keyword landing pages */}
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-widest mb-3.5"
              style={{color: '#94a3b8'}}
            >
              {tLanding('shared.footerHeading')}
            </p>
            <ul className="space-y-2.5">
              {landingLinks.map(({key, href}) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13px] hover:text-[#0f172a] transition-colors"
                    style={{color: '#475569'}}
                  >
                    {tLanding(`vehicles.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <p
              className="text-[10px] font-semibold uppercase tracking-widest mb-3.5"
              style={{color: '#94a3b8'}}
            >
              {t('company')}
            </p>
            <ul className="space-y-2.5">
              {companyLinks.map(({key, href}) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13px] hover:text-[#0f172a] transition-colors"
                    style={{color: '#475569'}}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
              {hasGuides(locale) && (
                <li>
                  <Link
                    href="/guides"
                    className="text-[13px] hover:text-[#0f172a] transition-colors"
                    style={{color: '#475569'}}
                  >
                    {GUIDES_UI[locale].guides}
                  </Link>
                </li>
              )}
              {compareLinks.map(({key, href}) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-[13px] hover:text-[#0f172a] transition-colors"
                    style={{color: '#475569'}}
                  >
                    {tLanding(`pages.${key}.footerLabel`)}
                  </Link>
                </li>
              ))}
              {analyticsOn && (
                <li>
                  <CookieSettingsButton label={tConsent('settings')} />
                </li>
              )}
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright */}
      <div
        className="py-4 text-center text-[12px]"
        style={{
          borderTop: '1px solid rgba(14, 30, 54, 0.06)',
          color: '#94a3b8',
        }}
      >
        {tCommon('copyright', {year: new Date().getFullYear()})}
      </div>
    </footer>
  );
}
