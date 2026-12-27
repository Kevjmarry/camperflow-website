import {getLocale, getTranslations} from 'next-intl/server';
import {Link} from '@/navigation';
import {landingSlug, vehicleKeysFor, type LandingKey} from '@/lib/seo';

/**
 * A row of links to the keyword landing pages in the current language ("Campervan rentals", ...).
 * Used on the home page, the features page and, minus itself, on each landing page.
 */
export default async function FleetLinks({heading, exclude, className = 'py-10'}: {heading?: string; exclude?: LandingKey; className?: string}) {
  const locale = await getLocale();
  const tVehicles = await getTranslations('landing.vehicles');
  const tShared = await getTranslations('landing.shared');
  const keys = vehicleKeysFor(locale).filter((key) => key !== exclude);
  if (!keys.length) return null;

  return (
    <section className={className}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-[14px] font-semibold mb-3" style={{color: 'var(--on-light-primary)'}}>
          {heading ?? tShared('fleetsHeading')}
        </p>
        <div className="flex flex-wrap gap-3">
          {keys.map((key) => (
            <Link
              key={key}
              href={`/${landingSlug(key, locale)}`}
              className="inline-flex items-center px-4 py-2 rounded-full text-[14px] font-medium border transition-colors hover:border-[#2563eb]"
              style={{borderColor: 'var(--border-light)', color: 'var(--on-light-secondary)', backgroundColor: 'var(--surface-white)'}}
            >
              {tVehicles(key)}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
