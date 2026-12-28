'use client';

import {useState} from 'react';
import {useLocale} from 'next-intl';
import TrialButton from '@/components/TrialButton';
import {
  PLANS,
  CURRENCY_SYMBOL,
  COMPLETE_SAVING_PERCENT,
  YEARLY_MONTHS_PAID,
  YEARLY_FREE_MONTHS,
  billedAmount,
  packageTotal,
  type Billing,
  type PackageKey,
  type PlanKey,
} from '@/lib/pricing';

export type AddOnPricingLabels = {
  toggleLabel: string;
  billing: {label: string; monthly: string; yearly: string; badge: string; note: string};
  packages: Record<PackageKey, string>;
  bestValue: string;
  mostPopular: string;
  perMonth: string;
  perYear: string;
  /** "+ VAT" after the monthly price. */
  plusVat: string;
  vehiclesIncluded: string;
  staffIncluded: string;
  startTrial: string;
  trialNote: string;
  /** Card line linking to the free setup section (#free-setup). */
  freeSetup: string;
  plans: Record<PlanKey, {name: string; desc: string}>;
  standardIncluded: string[];
  addOnIncluded: {booking: string; contracts: string};
  planPriceNote: string;
  addOnNote: string;
  table: {
    badge: string;
    headline: string;
    body: string;
    plan: string;
    booking: string;
    contracts: string;
    complete: string;
    completeTotal: string; // contains {total}
    save: string; // contains {percent}
  };
};

const CS = CURRENCY_SYMBOL;
const ORDER: PackageKey[] = ['standard', 'booking', 'contracts', 'complete'];

function Check({bright, accent}: {bright: boolean; accent?: boolean}) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3.5 h-3.5 shrink-0 mt-[3px]"
      style={{color: accent ? '#16a34a' : bright ? 'var(--blue-light)' : 'var(--blue-brand)'}}
    >
      <path d="M3 8l3.5 3.5L13 4" />
    </svg>
  );
}

export default function AddOnPricing({labels}: {labels: AddOnPricingLabels}) {
  const [pkg, setPkg] = useState<PackageKey>('standard');
  const [billing, setBilling] = useState<Billing>('monthly');
  const yearly = billing === 'yearly';
  const fmt = new Intl.NumberFormat(useLocale(), {maximumFractionDigits: 0});
  /** A monthly amount as shown: billed for the chosen period, with the currency symbol. */
  const money = (monthly: number) => `${CS}${fmt.format(billedAmount(monthly, billing))}`;
  const per = yearly ? labels.perYear : labels.perMonth;
  const showBooking = pkg === 'booking' || pkg === 'complete';
  const showContracts = pkg === 'contracts' || pkg === 'complete';

  return (
    <div>
      {/* Billing period */}
      <div data-reveal="" className="mb-6">
        <div className="text-[12px] font-semibold uppercase tracking-widest mb-3" style={{color: 'var(--on-light-muted)'}}>
          {labels.billing.label}
        </div>
        <div
          role="radiogroup"
          aria-label={labels.billing.label}
          className="inline-flex flex-wrap gap-1 p-1 rounded-2xl border"
          style={{backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-light)'}}
        >
          {(['monthly', 'yearly'] as const).map((key) => {
            const active = billing === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setBilling(key)}
                className="relative px-4 py-2 rounded-xl text-[13px] font-semibold transition-colors"
                style={
                  active
                    ? {backgroundColor: 'var(--blue-brand)', color: '#fff'}
                    : {backgroundColor: 'transparent', color: 'var(--on-light-secondary)'}
                }
              >
                {labels.billing[key]}
                {key === 'yearly' && (
                  <span
                    className="ml-2 px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide"
                    style={{
                      backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'rgba(22,163,74,0.12)',
                      color: active ? '#fff' : '#15803d',
                    }}
                  >
                    {labels.billing.badge.replace('{freeMonths}', String(YEARLY_FREE_MONTHS))}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Package toggle */}
      <div data-reveal="" className="mb-8">
        <div className="text-[12px] font-semibold uppercase tracking-widest mb-3" style={{color: 'var(--on-light-muted)'}}>
          {labels.toggleLabel}
        </div>
        <div
          role="radiogroup"
          aria-label={labels.toggleLabel}
          className="inline-flex flex-wrap gap-1 p-1 rounded-2xl border"
          style={{backgroundColor: 'var(--surface-white)', borderColor: 'var(--border-light)'}}
        >
          {ORDER.map((key) => {
            const active = pkg === key;
            return (
              <button
                key={key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setPkg(key)}
                className="relative px-4 py-2 rounded-xl text-[13px] font-semibold transition-colors"
                style={
                  active
                    ? {backgroundColor: 'var(--blue-brand)', color: '#fff'}
                    : {backgroundColor: 'transparent', color: 'var(--on-light-secondary)'}
                }
              >
                {labels.packages[key]}
                {key === 'complete' && (
                  <span
                    className="ml-2 px-1.5 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wide"
                    style={{
                      backgroundColor: active ? 'rgba(255,255,255,0.2)' : 'rgba(22,163,74,0.12)',
                      color: active ? '#fff' : '#15803d',
                    }}
                  >
                    {labels.bestValue}
                  </span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[13px]" style={{color: 'var(--on-light-muted)'}}>
          {labels.addOnNote}
        </p>
      </div>

      {/* Plan cards */}
      <div data-reveal="" className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        {PLANS.map((plan) => {
          const dark = plan.popular;
          const meta = labels.plans[plan.key];
          const total = packageTotal(plan, pkg);
          return (
            <div
              key={plan.key}
              className="relative flex flex-col rounded-2xl border p-6"
              style={{
                backgroundColor: dark ? 'var(--navy-800)' : 'var(--surface-white)',
                borderColor: dark ? 'var(--blue-brand)' : 'var(--border-light)',
                boxShadow: dark
                  ? '0 0 0 1px var(--blue-brand), 0 8px 32px rgba(37,99,235,0.12)'
                  : '0 2px 12px rgba(15,23,42,0.04)',
              }}
            >
              {dark && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap"
                  style={{backgroundColor: 'var(--blue-brand)', color: '#fff'}}
                >
                  {labels.mostPopular}
                </div>
              )}

              <div className="mb-5">
                <div
                  className="text-[11px] font-semibold uppercase tracking-widest mb-3"
                  style={{color: dark ? 'var(--blue-light)' : 'var(--blue-brand)'}}
                >
                  {meta.name}
                </div>
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    className="text-[34px] font-bold tracking-tight"
                    style={{color: dark ? 'var(--text-primary)' : 'var(--on-light-primary)'}}
                  >
                    {money(total)}
                  </span>
                  <span className="text-[13px]" style={{color: dark ? 'var(--text-muted)' : 'var(--on-light-muted)'}}>
                    {per} {labels.plusVat}
                  </span>
                </div>
                {pkg !== 'standard' && (
                  <div className="text-[12px] mb-1.5" style={{color: dark ? 'var(--text-muted)' : 'var(--on-light-muted)'}}>
                    {labels.planPriceNote.replace('{price}', money(plan.price))}
                  </div>
                )}
                {yearly && (
                  <div className="text-[12px] mb-1.5 font-semibold" style={{color: dark ? '#4ade80' : '#15803d'}}>
                    {labels.billing.note.replace('{paidMonths}', String(YEARLY_MONTHS_PAID))}
                  </div>
                )}
                <p className="text-[13px] leading-snug" style={{color: dark ? 'var(--text-secondary)' : 'var(--on-light-secondary)'}}>
                  {meta.desc}
                </p>
              </div>

              <div className="mb-4 pb-4 border-b" style={{borderColor: dark ? 'var(--border-subtle)' : 'var(--border-light)'}}>
                <div className="flex items-start gap-2 text-[13px] mb-1.5" style={{color: dark ? 'var(--text-secondary)' : 'var(--on-light-primary)'}}>
                  <Check bright={dark} />
                  {plan.vehicles} {labels.vehiclesIncluded}
                </div>
                <div className="flex items-start gap-2 text-[13px]" style={{color: dark ? 'var(--text-secondary)' : 'var(--on-light-primary)'}}>
                  <Check bright={dark} />
                  {plan.staff} {labels.staffIncluded}
                </div>
                <a
                  href="#free-setup"
                  className="mt-1.5 flex items-start gap-2 text-[13px] font-semibold underline-offset-4 hover:underline"
                  style={{color: dark ? 'var(--text-primary)' : 'var(--on-light-primary)'}}
                >
                  <Check bright={dark} accent />
                  {labels.freeSetup}
                </a>
              </div>

              <ul className="flex-1 space-y-1.5 mb-5">
                {labels.standardIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-[13px]" style={{color: dark ? 'var(--text-secondary)' : 'var(--on-light-secondary)'}}>
                    <Check bright={dark} />
                    {feature}
                  </li>
                ))}
                {showBooking && (
                  <li className="flex items-start gap-2 text-[13px] font-semibold" style={{color: dark ? 'var(--text-primary)' : 'var(--on-light-primary)'}}>
                    <Check bright={dark} accent />
                    {labels.addOnIncluded.booking}
                  </li>
                )}
                {showContracts && (
                  <li className="flex items-start gap-2 text-[13px] font-semibold" style={{color: dark ? 'var(--text-primary)' : 'var(--on-light-primary)'}}>
                    <Check bright={dark} accent />
                    {labels.addOnIncluded.contracts}
                  </li>
                )}
              </ul>

              <TrialButton plan={plan.key} dark={dark} label={labels.startTrial} />
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-[13px] text-center" style={{color: 'var(--on-light-muted)'}}>
        {labels.trialNote}
      </p>

      {/* Add-on table */}
      <div data-reveal="" className="mt-14">
        <div className="max-w-2xl mb-6">
          <div
            className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-widest mb-4 border"
            style={{backgroundColor: 'var(--surface-blue-pale)', borderColor: 'var(--border-blue-light)', color: 'var(--blue-brand)'}}
          >
            {labels.table.badge}
          </div>
          <h3 className="text-[22px] sm:text-[26px] font-bold tracking-tight leading-tight mb-2" style={{color: 'var(--on-light-primary)'}}>
            {labels.table.headline}
          </h3>
          <p className="text-[15px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>
            {labels.table.body}
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border" style={{borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)'}}>
          <table className="w-full text-left text-[14px] min-w-[560px]">
            <thead>
              <tr style={{color: 'var(--on-light-muted)'}}>
                <th className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-widest">{labels.table.plan}</th>
                <th className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-widest">{labels.table.booking}</th>
                <th className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-widest">{labels.table.contracts}</th>
                <th
                  className="px-5 py-3.5 text-[12px] font-semibold uppercase tracking-widest"
                  style={{backgroundColor: 'rgba(22,163,74,0.08)', color: '#15803d'}}
                >
                  {labels.table.complete}
                  <span className="ml-2 px-1.5 py-0.5 rounded-md text-[10px] font-bold" style={{backgroundColor: '#16a34a', color: '#fff'}}>
                    {labels.table.save.replace('{percent}', String(COMPLETE_SAVING_PERCENT))}
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((plan) => (
                <tr key={plan.key} style={{borderTop: '1px solid var(--border-light)'}}>
                  <td className="px-5 py-3.5 font-semibold" style={{color: 'var(--on-light-primary)'}}>
                    {labels.plans[plan.key].name}
                    <span className="ml-2 font-normal text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                      {money(plan.price)}{per}
                    </span>
                  </td>
                  <td className="px-5 py-3.5" style={{color: 'var(--on-light-secondary)'}}>+{money(plan.addOns.booking)}</td>
                  <td className="px-5 py-3.5" style={{color: 'var(--on-light-secondary)'}}>+{money(plan.addOns.contracts)}</td>
                  <td className="px-5 py-3.5" style={{backgroundColor: 'rgba(22,163,74,0.05)'}}>
                    <span className="font-semibold" style={{color: 'var(--on-light-primary)'}}>+{money(plan.complete)}</span>
                    <span className="ml-2 text-[13px]" style={{color: 'var(--on-light-muted)'}}>
                      {labels.table.completeTotal.replace('{total}', money(packageTotal(plan, 'complete')))}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
