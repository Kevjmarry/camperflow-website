'use client';

import {useEffect, useId, useMemo, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {Link} from '@/navigation';
import TrialButton from '@/components/TrialButton';
import {PLANS, TRIAL_DAYS, CURRENCY_SYMBOL, YEARLY_FREE_MONTHS} from '@/lib/pricing';
import {DEFAULTS, LIMITS, calculate, sanitize, type CalcInput} from '@/lib/calculator';

type NumField = 'vans' | 'pricePerNight' | 'nightsPerVan' | 'platformShare' | 'commission';

const MAX_VANS_IN_PLANS = Math.max(...PLANS.map((p) => p.vehicles));

function Field({
  id, label, help, value, suffix, prefix, step, min, max, onChange, onBlur,
}: {
  id: string; label: string; help?: string; value: string; suffix?: string; prefix?: string;
  step: number; min: number; max: number;
  onChange: (v: string) => void; onBlur: () => void;
}) {
  const helpId = help ? `${id}-help` : undefined;
  return (
    <div>
      <label htmlFor={id} className="block text-[14px] font-semibold mb-1.5" style={{color: 'var(--on-light-primary)'}}>
        {label}
      </label>
      <div
        className="flex items-center rounded-xl border bg-white focus-within:ring-2 focus-within:ring-[#2563eb]/40"
        style={{borderColor: 'var(--border-light)'}}
      >
        {prefix && <span className="pl-3.5 text-[15px]" style={{color: 'var(--on-light-muted)'}} aria-hidden="true">{prefix}</span>}
        <input
          id={id}
          type="number"
          inputMode={step < 1 ? 'decimal' : 'numeric'}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          aria-describedby={helpId}
          className="w-full min-w-0 bg-transparent px-3.5 py-3 text-[16px] outline-none"
          style={{color: 'var(--on-light-primary)'}}
        />
        {suffix && <span className="pr-3.5 text-[15px]" style={{color: 'var(--on-light-muted)'}} aria-hidden="true">{suffix}</span>}
      </div>
      {help && (
        <p id={helpId} className="mt-1.5 text-[12.5px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>
          {help}
        </p>
      )}
    </div>
  );
}

function Toggle({id, label, help, checked, onChange}: {id: string; label: string; help: string; checked: boolean; onChange: (v: boolean) => void}) {
  return (
    <label htmlFor={id} className="relative flex items-start gap-3 cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        aria-describedby={`${id}-help`}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 rounded-full transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#2563eb]/50 peer-focus-visible:ring-offset-2"
        style={{backgroundColor: checked ? 'var(--blue-brand)' : '#cbd5e1'}}
      >
        <span
          className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform"
          style={{transform: checked ? 'translateX(22px)' : 'translateX(2px)'}}
        />
      </span>
      <span>
        <span className="block text-[14px] font-semibold" style={{color: 'var(--on-light-primary)'}}>{label}</span>
        <span id={`${id}-help`} className="block text-[12.5px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>{help}</span>
      </span>
    </label>
  );
}

export default function CommissionCalculator() {
  const t = useTranslations('calculator');
  const tp = useTranslations('pricingPage');
  const locale = useLocale();
  const uid = useId();

  const [text, setText] = useState<Record<NumField, string>>({
    vans: String(DEFAULTS.vans),
    pricePerNight: String(DEFAULTS.pricePerNight),
    nightsPerVan: String(DEFAULTS.nightsPerVan),
    platformShare: String(DEFAULTS.platformShare),
    commission: String(DEFAULTS.commission),
  });
  const [booking, setBooking] = useState(DEFAULTS.booking);
  const [contracts, setContracts] = useState(DEFAULTS.contracts);

  // Empty or half-typed fields count as 0 (vans as 1) until they're filled in.
  const input: CalcInput = sanitize({
    vans: Number(text.vans),
    pricePerNight: Number(text.pricePerNight),
    nightsPerVan: Number(text.nightsPerVan),
    platformShare: Number(text.platformShare),
    commission: Number(text.commission),
    booking,
    contracts,
  });
  const r = calculate(PLANS, input);

  const money = useMemo(
    () => new Intl.NumberFormat(locale, {style: 'currency', currency: 'EUR', maximumFractionDigits: 0, minimumFractionDigits: 0}),
    [locale],
  );
  const fmt = (n: number) => money.format(Math.round(n));

  const set = (k: NumField) => (v: string) => setText((s) => ({...s, [k]: v}));
  // On leaving a field, show the value the calculator actually uses.
  const settle = (k: NumField) => () => setText((s) => ({...s, [k]: String(input[k])}));

  const addOnName = (label: string) => label.replace(/^\+\s*/, '');
  const planLabel = r.plan
    ? [
        tp(`${r.plan.key}Name`),
        booking && contracts ? tp('pkgComplete') : booking ? addOnName(tp('pkgBooking')) : contracts ? addOnName(tp('pkgContracts')) : null,
      ].filter(Boolean).join(' + ')
    : '';

  const negative = r.keep !== null && r.keep < 0;

  // Screen readers hear one short summary once typing pauses, not every keystroke.
  const summary = r.plan
    ? negative
      ? t('srNegative', {commission: fmt(r.commissionPerYear), camperflow: fmt(r.camperflowPerYear!)})
      : t('srSummary', {commission: fmt(r.commissionPerYear), camperflow: fmt(r.camperflowPerYear!), keep: fmt(r.keep!)})
    : t('srContact', {commission: fmt(r.commissionPerYear), max: MAX_VANS_IN_PLANS});
  const [announced, setAnnounced] = useState(summary);
  useEffect(() => {
    const id = setTimeout(() => setAnnounced(summary), 700);
    return () => clearTimeout(id);
  }, [summary]);

  const card = {borderColor: 'var(--border-light)', backgroundColor: 'var(--surface-white)', boxShadow: '0 2px 12px rgba(15,23,42,0.04)'};

  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] gap-5">
      {/* Inputs */}
      <form className="rounded-2xl border p-5 sm:p-7 space-y-5" style={card} onSubmit={(e) => e.preventDefault()} aria-label={t('formLabel')}>
        <div className="grid sm:grid-cols-2 gap-5">
          <Field id={`${uid}-vans`} label={t('vans')} value={text.vans} step={1} min={LIMITS.vans.min} max={LIMITS.vans.max}
            onChange={set('vans')} onBlur={settle('vans')} />
          <Field id={`${uid}-price`} label={t('price')} prefix={CURRENCY_SYMBOL} value={text.pricePerNight} step={1}
            min={LIMITS.pricePerNight.min} max={LIMITS.pricePerNight.max} onChange={set('pricePerNight')} onBlur={settle('pricePerNight')} />
        </div>
        <Field id={`${uid}-nights`} label={t('nights')} help={t('nightsHelp')} value={text.nightsPerVan} step={1}
          min={LIMITS.nightsPerVan.min} max={LIMITS.nightsPerVan.max} onChange={set('nightsPerVan')} onBlur={settle('nightsPerVan')} />
        <div className="grid sm:grid-cols-2 gap-5">
          <Field id={`${uid}-share`} label={t('share')} suffix="%" value={text.platformShare} step={1}
            min={LIMITS.platformShare.min} max={LIMITS.platformShare.max} onChange={set('platformShare')} onBlur={settle('platformShare')} />
          <Field id={`${uid}-commission`} label={t('commission')} suffix="%" value={text.commission} step={0.5}
            min={LIMITS.commission.min} max={LIMITS.commission.max} onChange={set('commission')} onBlur={settle('commission')} />
        </div>
        <p className="-mt-2 text-[12.5px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>{t('commissionHelp')}</p>

        <fieldset className="pt-1 space-y-4">
          <legend className="text-[12px] font-semibold uppercase tracking-widest mb-3" style={{color: 'var(--on-light-muted)'}}>
            {t('addOnsLegend')}
          </legend>
          <Toggle id={`${uid}-booking`} label={addOnName(tp('pkgBooking'))} help={t('bookingHelp')} checked={booking} onChange={setBooking} />
          <Toggle id={`${uid}-contracts`} label={addOnName(tp('pkgContracts'))} help={t('contractsHelp')} checked={contracts} onChange={setContracts} />
        </fieldset>
      </form>

      {/* Results */}
      <div className="rounded-2xl border p-5 sm:p-7 flex flex-col" style={{...card, borderColor: 'var(--border-blue-light)'}}>
        <div className="sr-only" aria-live="polite" aria-atomic="true">{announced}</div>

        <dl className="grid gap-3">
          <div className="rounded-xl px-4 py-3.5" style={{backgroundColor: 'var(--surface-light)'}}>
            <dt className="text-[13px] font-medium" style={{color: 'var(--on-light-secondary)'}}>{t('resultCommission')}</dt>
            <dd className="text-[26px] font-bold tracking-tight" style={{color: 'var(--on-light-primary)'}}>{fmt(r.commissionPerYear)}</dd>
          </div>
          <div className="rounded-xl px-4 py-3.5" style={{backgroundColor: 'var(--surface-light)'}}>
            <dt className="text-[13px] font-medium" style={{color: 'var(--on-light-secondary)'}}>{t('resultCamperflow')}</dt>
            <dd className="text-[26px] font-bold tracking-tight" style={{color: 'var(--on-light-primary)'}}>
              {r.camperflowPerYear !== null ? fmt(r.camperflowPerYear) : t('contactValue')}
            </dd>
          </div>
          <div
            className="rounded-xl px-4 py-3.5 border"
            style={negative || r.keep === null
              ? {backgroundColor: 'var(--surface-light)', borderColor: 'transparent'}
              : {backgroundColor: 'rgba(22,163,74,0.07)', borderColor: 'rgba(22,163,74,0.25)'}}
          >
            <dt className="text-[13px] font-medium" style={{color: negative || r.keep === null ? 'var(--on-light-secondary)' : '#15803d'}}>
              {negative ? t('resultDifference') : t('resultKeep')}
            </dt>
            <dd className="text-[30px] font-bold tracking-tight" style={{color: negative || r.keep === null ? 'var(--on-light-primary)' : '#15803d'}}>
              {r.keep === null ? '—' : fmt(r.keep)}
            </dd>
            {negative && <p className="text-[13px] leading-relaxed" style={{color: 'var(--on-light-secondary)'}}>{t('negative')}</p>}
          </div>
        </dl>

        <p className="mt-4 text-[13.5px]" style={{color: 'var(--on-light-secondary)'}}>
          {r.plan && r.camperflowPerYear !== null
            ? t('planUsed', {plan: planLabel, price: fmt(r.camperflowPerYear), freeMonths: YEARLY_FREE_MONTHS})
            : t('contactPlan', {max: MAX_VANS_IN_PLANS})}
        </p>

        <div className="mt-5" data-cta-location="calculator">
          {r.plan ? (
            <TrialButton plan={r.plan.key} dark label={tp('startTrial', {days: TRIAL_DAYS})} location="calculator" />
          ) : (
            <Link
              href="/contact"
              className="block w-full text-center px-4 py-3 rounded-xl text-[14px] font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] transition-colors"
            >
              {t('contactCta')}
            </Link>
          )}
        </div>

        <p className="mt-4 text-[12.5px] leading-relaxed" style={{color: 'var(--on-light-muted)'}}>{t('note')}</p>
      </div>
    </div>
  );
}
