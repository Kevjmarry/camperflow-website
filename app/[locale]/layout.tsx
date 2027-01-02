import type {Metadata} from 'next';
import {Geist, Geist_Mono} from 'next/font/google';
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {routing} from '@/i18n/routing';
import SiteEffects from '@/components/SiteEffects';
import Analytics from '@/components/Analytics';
import CookieConsent from '@/components/CookieConsent';
import {analyticsId} from '@/lib/analytics';
import {SITE_URL} from '@/lib/seo';
import '../globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export async function generateMetadata({
  params,
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'meta'});
  return {
    metadataBase: new URL(SITE_URL),
    title: {default: t('homeTitle'), template: '%s | CamperFlow'},
    description: t('homeDescription'),
    // Asks AI tools not to train on the pages. Search engines ignore it; see app/robots.ts.
    other: {
      robots: 'noai, noimageai',
      'business-profile-verification': 'shc8b2MM_8wk91FDWPjkDErgdktSrHkkTm2yvN07CzI',
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const messages = await getMessages();
  // Google Analytics and its cookie banner: live site only (lib/analytics.ts).
  const gaId = analyticsId();
  const tNav = await getTranslations({locale, namespace: 'nav'});

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
          <SiteEffects />
          {gaId && (
            <>
              <Analytics gaId={gaId} locale={locale} contactLabel={tNav('contact')} />
              <CookieConsent />
            </>
          )}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
