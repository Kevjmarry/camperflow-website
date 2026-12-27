// Structured data (JSON-LD) on the home page: who runs CamperFlow, the website, and the software
// with its real plan prices from lib/pricing.ts. No ratings or reviews: we don't have any yet.

import {getLocale, getTranslations} from 'next-intl/server';
import {PLANS} from '@/lib/pricing';
import {LEGAL_DETAILS} from '@/lib/legal';
import {SITE_URL, pageUrl} from '@/lib/seo';
import {routing} from '@/i18n/routing';

export default async function HomeJsonLd() {
  const locale = await getLocale();
  const t = await getTranslations({locale, namespace: 'meta'});
  const org = `${SITE_URL}/#organization`;

  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': org,
        name: 'CamperFlow',
        url: SITE_URL,
        logo: `${SITE_URL}/screenshots/logo.png`,
        email: LEGAL_DETAILS.email,
        parentOrganization: {'@type': 'Organization', name: LEGAL_DETAILS.company},
        // CamperFlow's own profiles elsewhere, so search engines connect them to the brand.
        sameAs: ['https://www.linkedin.com/company/camperflow'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'CamperFlow',
        url: SITE_URL,
        inLanguage: routing.locales,
        publisher: {'@id': org},
      },
      {
        '@type': 'SoftwareApplication',
        name: 'CamperFlow',
        url: pageUrl(locale, 'home'),
        description: t('homeDescription'),
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web browser',
        inLanguage: routing.locales,
        publisher: {'@id': org},
        // Monthly plan prices, excluding VAT.
        offers: PLANS.map((plan) => ({
          '@type': 'Offer',
          name: plan.key.charAt(0).toUpperCase() + plan.key.slice(1),
          url: pageUrl(locale, 'pricing'),
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: plan.price,
            priceCurrency: 'EUR',
            unitCode: 'MON',
            valueAddedTaxIncluded: false,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{__html: JSON.stringify(data).replace(/</g, '\\u003c')}}
    />
  );
}
