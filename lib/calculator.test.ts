// Run with: npm test  (Node's built-in test runner; Node strips the types itself.)
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PLANS} from './pricing.ts';
import {DEFAULTS, addOnsMonthly, calculate, choosePlan, sanitize} from './calculator.ts';

test('plan choice: smallest plan that fits the vans, none above 30', () => {
  const cases: [number, string | null][] = [
    [1, 'starter'], [3, 'starter'], [4, 'core'], [5, 'core'], [6, 'growth'],
    [15, 'growth'], [16, 'pro'], [30, 'pro'], [31, null], [50, null],
  ];
  for (const [vans, key] of cases) {
    assert.equal(choosePlan(PLANS, vans)?.key ?? null, key, `${vans} vans`);
  }
});

test('add-ons: each alone, both at the Complete price, none', () => {
  const core = PLANS.find((p) => p.key === 'core')!;
  assert.equal(addOnsMonthly(core, false, false), 0);
  assert.equal(addOnsMonthly(core, true, false), 25);
  assert.equal(addOnsMonthly(core, false, true), 19);
  assert.equal(addOnsMonthly(core, true, true), 35);
});

test('defaults: 5 vans, €120, 90 nights, 60% through platforms at 15%', () => {
  const r = calculate(PLANS, DEFAULTS);
  assert.equal(r.revenue, 54000);
  assert.equal(r.platformRevenue, 32400);
  assert.equal(r.commissionPerYear, 4860);
  assert.equal(r.plan?.key, 'core');
  assert.equal(r.monthly, 74); // Core €49 + Online booking €25
  assert.equal(r.camperflowPerYear, 740); // billed yearly: 10 × €74
  assert.equal(r.keep, 4120);
});

test('both add-ons use the Complete bundle price', () => {
  const r = calculate(PLANS, {...DEFAULTS, vans: 12, contracts: true});
  assert.equal(r.plan?.key, 'growth');
  assert.equal(r.monthly, 79 + 54);
  assert.equal(r.camperflowPerYear, (79 + 54) * 10);
});

test('negative case: commission costs less than CamperFlow', () => {
  const r = calculate(PLANS, {...DEFAULTS, vans: 1, pricePerNight: 50, nightsPerVan: 30, platformShare: 20, commission: 10});
  assert.equal(r.commissionPerYear, 30);
  assert.equal(r.camperflowPerYear, (29 + 15) * 10);
  assert.ok(r.keep !== null && r.keep < 0);
  assert.equal(r.keep, 30 - 440);
});

test('above 30 vans: commission is still shown, CamperFlow is "Contact us"', () => {
  const r = calculate(PLANS, {...DEFAULTS, vans: 31});
  assert.equal(r.commissionPerYear, 31 * 120 * 90 * 0.6 * 0.15);
  assert.equal(r.plan, null);
  assert.equal(r.camperflowPerYear, null);
  assert.equal(r.keep, null);
});

test('inputs are kept in range', () => {
  const s = sanitize({...DEFAULTS, vans: 0, pricePerNight: -5, nightsPerVan: 400, platformShare: 120, commission: Number.NaN});
  assert.equal(s.vans, 1);
  assert.equal(s.pricePerNight, 0);
  assert.equal(s.nightsPerVan, 365);
  assert.equal(s.platformShare, 100);
  assert.equal(s.commission, 0);
  assert.equal(sanitize({...DEFAULTS, vans: 4.6}).vans, 5);
  assert.equal(sanitize({...DEFAULTS, vans: 99}).vans, 50);
});
