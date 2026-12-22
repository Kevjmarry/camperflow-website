import {test} from 'node:test';
import assert from 'node:assert/strict';
import {PLANS, TRIAL_DAYS, YEARLY_FREE_MONTHS, billedAmount, packageTotal, fillPricingTokens} from './pricing.ts';

const plan = (key: string) => PLANS.find((p) => p.key === key)!;

test('yearly = 10 × the monthly total, monthly unchanged', () => {
  const growthComplete = packageTotal(plan('growth'), 'complete');
  assert.equal(growthComplete, 133);
  assert.equal(billedAmount(growthComplete, 'yearly'), 1330); // the app's example
  assert.equal(billedAmount(growthComplete, 'monthly'), 133);
  assert.equal(billedAmount(plan('starter').price, 'yearly'), 290);
  assert.equal(billedAmount(packageTotal(plan('pro'), 'complete'), 'yearly'), 2020);
  assert.equal(YEARLY_FREE_MONTHS, 2);
});

test('trial and yearly tokens fill in', () => {
  assert.equal(TRIAL_DAYS, 60);
  assert.equal(fillPricingTokens('{days} days, pay {paidMonths}, {freeMonths} free'), '60 days, pay 10, 2 free');
});
