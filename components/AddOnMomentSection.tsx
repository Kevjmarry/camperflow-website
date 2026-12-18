import {useTranslations} from 'next-intl';
import {Link} from '@/navigation';
import ScreenshotFrame from '@/components/ScreenshotFrame';

type Feature = {label: string; desc: string};

type Props = {
  /** Key inside the `homeAddOns` namespace: "booking" or "contracts". */
  which: 'booking' | 'contracts';
  href: string;
  url: string;
  /** Put the screenshot on the left. */
  reverse?: boolean;
  /** Add a second link to the commission calculator on the pricing page. */
  calcLink?: boolean;
  src?: string;
  width?: number;
  height?: number;
};

/** Homepage moment section for an add-on. Same layout as the Operations/Checklist moments. */
export default function AddOnMomentSection({which, href, url, reverse, calcLink, src, width, height}: Props) {
  const t = useTranslations(`homeAddOns.${which}`);
  const tShared = useTranslations('homeAddOns');
  const tCommon = useTranslations('common');
  const tPricing = useTranslations('pricingPage');
  const features = t.raw('features') as Feature[];

  return (
    <section id={`${which}-moment`} className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div data-reveal="" className={reverse ? 'lg:order-2' : undefined}>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <div
                className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest border"
                style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)'}}
              >
                {t('badge')}
              </div>
              <div className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold" style={{backgroundColor: 'var(--navy-800)', color: '#fff'}}>
                {tShared('addOnTag')}
              </div>
            </div>
            <h2 className="text-[28px] sm:text-[36px] font-bold tracking-tight leading-tight mb-4" style={{color: 'var(--on-light-primary)'}}>
              {t('headline')}
            </h2>
            <p className="text-[16px] leading-relaxed mb-8" style={{color: 'var(--on-light-secondary)'}}>
              {t('body')}
            </p>
            <div className="space-y-5">
              {features.map((f) => (
                <div key={f.label} className="flex gap-3">
                  <div
                    className="mt-0.5 w-5 h-5 rounded flex-shrink-0 flex items-center justify-center"
                    style={{backgroundColor: 'var(--surface-blue-pale)', border: '1px solid var(--border-blue-light)'}}
                  >
                    <svg viewBox="0 0 10 10" fill="none" stroke="#2563eb" strokeWidth={2} strokeLinecap="round" className="w-2.5 h-2.5">
                      <path d="M1.5 5l2.5 2.5 4.5-4.5" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-[14px] font-semibold mb-0.5" style={{color: 'var(--on-light-primary)'}}>{f.label}</div>
                    <div className="text-[13px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-col items-start gap-3">
              <Link href={href} className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{color: 'var(--blue-brand)'}}>
                {t('link')}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                  <path d="M3 8h10M8 3l5 5-5 5" />
                </svg>
              </Link>
              {calcLink && (
                <Link href="/pricing#calculator" className="inline-flex items-center gap-1.5 text-[14px] font-semibold" style={{color: 'var(--blue-brand)'}}>
                  {tPricing('calcLink')}
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                    <path d="M3 8h10M8 3l5 5-5 5" />
                  </svg>
                </Link>
              )}
            </div>
          </div>

          <div data-reveal="" data-reveal-delay="1" className={reverse ? 'lg:order-1' : undefined}>
            <div
              className="rounded-2xl overflow-hidden border"
              style={{borderColor: 'var(--border-light)', boxShadow: '0 4px 24px rgba(15,23,42,0.08)'}}
            >
              <div
                className="flex items-center gap-3 px-4 py-2.5 border-b"
                style={{backgroundColor: 'var(--surface-light)', borderColor: 'var(--border-light)'}}
              >
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: '#fca5a5'}} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: '#fcd34d'}} />
                  <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: '#86efac'}} />
                </div>
                <div className="flex-1 text-center text-[11px] font-mono" style={{color: 'var(--on-light-muted)'}}>
                  camperflow.io/{url}
                </div>
              </div>
              <ScreenshotFrame
                src={src}
                width={width}
                height={height}
                alt={t('screenshotAlt')}
                placeholderLabel={t('screenshotPlaceholder')}
                containerStyle={{height: '420px'}}
                viewLabel={tCommon('viewFullScreenshot')}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
