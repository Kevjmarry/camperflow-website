// Single source of truth for marketing-site prices (launch prices, EUR, excl. VAT, monthly;
// yearly = YEARLY_MONTHS_PAID × monthly).
// Change prices here only.

export type PlanKey = 'starter' | 'core' | 'growth' | 'pro';
export type AddOnKey = 'booking' | 'contracts';
export type PackageKey = 'standard' | AddOnKey | 'complete';

export type Plan = {
  key: PlanKey;
  price: number;
  vehicles: number;
  staff: number;
  popular: boolean;
  addOns: Record<AddOnKey, number>;
  /** Price of both add-ons together (the "Complete" bundle), on top of the plan price. */
  complete: number;
};

export const PLANS: Plan[] = [
  {key: 'starter', price: 29,  vehicles: 3,  staff: 3,  popular: false, addOns: {booking: 15, contracts: 10}, complete: 20},
  {key: 'core',    price: 49,  vehicles: 5,  staff: 5,  popular: true,  addOns: {booking: 25, contracts: 19}, complete: 35},
  {key: 'growth',  price: 79,  vehicles: 15, staff: 15, popular: false, addOns: {booking: 39, contracts: 29}, complete: 54},
  {key: 'pro',     price: 119, vehicles: 30, staff: 30, popular: false, addOns: {booking: 59, contracts: 45}, complete: 83},
];

export const TRIAL_DAYS = 60;
/** Days after the trial to choose a plan before adding bookings, vans and staff pauses (the app's GRACE_DAYS). */
export const GRACE_DAYS = 7;
export const COMPLETE_SAVING_PERCENT = 20;
export const CURRENCY_SYMBOL = '€';
/** Yearly billing: pay for this many months, get 12 (the app charges exactly this × the monthly total). */
export const YEARLY_MONTHS_PAID = 10;
export const YEARLY_FREE_MONTHS = 12 - YEARLY_MONTHS_PAID;

export type Billing = 'monthly' | 'yearly';

/** A monthly amount as billed: unchanged for monthly, YEARLY_MONTHS_PAID × for yearly. */
export function billedAmount(monthly: number, billing: Billing): number {
  return billing === 'yearly' ? monthly * YEARLY_MONTHS_PAID : monthly;
}

/** Extra monthly cost of a package on top of the plan price. */
export function packageExtra(plan: Plan, pkg: PackageKey): number {
  if (pkg === 'standard') return 0;
  if (pkg === 'complete') return plan.complete;
  return plan.addOns[pkg];
}

/** Total monthly price of a plan with a package. */
export function packageTotal(plan: Plan, pkg: PackageKey): number {
  return plan.price + packageExtra(plan, pkg);
}

/**
 * Fills {days}, {graceDays}, {percent}, {paidMonths} and {freeMonths} in copy that is read with t.raw (FAQ arrays), so the
 * numbers in the text always follow the constants above.
 */
export function fillPricingTokens(text: string): string {
  return text
    .replaceAll('{days}', String(TRIAL_DAYS))
    .replaceAll('{graceDays}', String(GRACE_DAYS))
    .replaceAll('{percent}', String(COMPLETE_SAVING_PERCENT))
    .replaceAll('{paidMonths}', String(YEARLY_MONTHS_PAID))
    .replaceAll('{freeMonths}', String(YEARLY_FREE_MONTHS));
}

export function fillFaq<T extends {q: string; a: string}>(items: T[]): T[] {
  return items.map((item) => ({...item, q: fillPricingTokens(item.q), a: fillPricingTokens(item.a)}));
}

/**
 * fillPricingTokens plus {price} (the cheapest plan, e.g. "€29") and {minVehicles}/{maxVehicles}
 * (the smallest and largest plan's vehicle limits), for landing and comparison pages read with t.raw.
 */
export function fillLandingTokens(text: string): string {
  const prices = PLANS.map((p) => p.price);
  const vehicles = PLANS.map((p) => p.vehicles);
  return fillPricingTokens(text)
    .replaceAll('{price}', `${CURRENCY_SYMBOL}${Math.min(...prices)}`)
    .replaceAll('{minVehicles}', String(Math.min(...vehicles)))
    .replaceAll('{maxVehicles}', String(Math.max(...vehicles)));
}
