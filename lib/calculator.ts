// Commission calculator ("How much do you keep?") on the pricing page.
// Pure functions, so they can be tested without a browser (lib/calculator.test.ts).
// Prices come from lib/pricing.ts and are passed in, so the calculator never disagrees
// with the pricing page.

import {billedAmount, type Plan} from './pricing.ts';

export type CalcInput = {
  vans: number;
  pricePerNight: number;
  nightsPerVan: number;
  /** Share of bookings that come through platforms today, 0–100. */
  platformShare: number;
  /** Platform commission, 0–100. */
  commission: number;
  booking: boolean;
  contracts: boolean;
};

export type CalcResult = {
  revenue: number;
  platformRevenue: number;
  commissionPerYear: number;
  /** Null above the biggest plan: "Contact us". */
  plan: Plan | null;
  monthly: number | null;
  /** Billed yearly: pay YEARLY_MONTHS_PAID months, get 12. */
  camperflowPerYear: number | null;
  /** Commission per year − CamperFlow per year. Negative when commission costs less. */
  keep: number | null;
};

export const LIMITS = {
  vans: {min: 1, max: 50},
  pricePerNight: {min: 0, max: 10000},
  nightsPerVan: {min: 0, max: 365},
  platformShare: {min: 0, max: 100},
  commission: {min: 0, max: 100},
} as const;

export const DEFAULTS: CalcInput = {
  vans: 5,
  pricePerNight: 120,
  nightsPerVan: 90,
  platformShare: 60,
  commission: 15,
  booking: true,
  contracts: false,
};

function clamp(n: number, min: number, max: number): number {
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}

/** Keeps every number inside its range; vans are whole numbers. */
export function sanitize(input: CalcInput): CalcInput {
  return {
    ...input,
    vans: Math.round(clamp(input.vans, LIMITS.vans.min, LIMITS.vans.max)),
    pricePerNight: clamp(input.pricePerNight, LIMITS.pricePerNight.min, LIMITS.pricePerNight.max),
    nightsPerVan: clamp(input.nightsPerVan, LIMITS.nightsPerVan.min, LIMITS.nightsPerVan.max),
    platformShare: clamp(input.platformShare, LIMITS.platformShare.min, LIMITS.platformShare.max),
    commission: clamp(input.commission, LIMITS.commission.min, LIMITS.commission.max),
  };
}

/** The smallest plan that includes this many vans, or null when none does. */
export function choosePlan(plans: Plan[], vans: number): Plan | null {
  return [...plans].sort((a, b) => a.vehicles - b.vehicles).find((p) => p.vehicles >= vans) ?? null;
}

/** Monthly add-on price: both together are the discounted Complete bundle. */
export function addOnsMonthly(plan: Plan, booking: boolean, contracts: boolean): number {
  if (booking && contracts) return plan.complete;
  if (booking) return plan.addOns.booking;
  if (contracts) return plan.addOns.contracts;
  return 0;
}

export function calculate(plans: Plan[], raw: CalcInput): CalcResult {
  const input = sanitize(raw);
  const revenue = input.vans * input.pricePerNight * input.nightsPerVan;
  const platformRevenue = revenue * (input.platformShare / 100);
  const commissionPerYear = platformRevenue * (input.commission / 100);
  const plan = choosePlan(plans, input.vans);
  if (!plan) {
    return {revenue, platformRevenue, commissionPerYear, plan: null, monthly: null, camperflowPerYear: null, keep: null};
  }
  const monthly = plan.price + addOnsMonthly(plan, input.booking, input.contracts);
  const camperflowPerYear = billedAmount(monthly, 'yearly');
  return {revenue, platformRevenue, commissionPerYear, plan, monthly, camperflowPerYear, keep: commissionPerYear - camperflowPerYear};
}
