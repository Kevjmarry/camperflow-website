'use client';

import { useLocale } from 'next-intl';

type Props = {
  plan: string;
  dark: boolean;
  label: string;
  /** Where the button sits, for the trial_click analytics event. */
  location?: string;
};

export default function TrialButton({ plan, dark, label, location = 'pricing_plans' }: Props) {
  const locale = useLocale();

  return (
    <a
      data-cta-location={location}
      href={`https://app.camperflow.io/${locale}/signup?plan=${encodeURIComponent(plan)}`}
      className="block w-full text-center px-4 py-3 rounded-xl text-[14px] font-semibold transition-colors"
      style={
        dark
          ? { backgroundColor: 'var(--blue-brand)', color: '#fff' }
          : {
              backgroundColor: 'transparent',
              color: 'var(--blue-brand)',
              border: '1.5px solid var(--blue-brand)',
            }
      }
    >
      {label}
    </a>
  );
}
