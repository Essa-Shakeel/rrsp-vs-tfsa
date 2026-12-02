import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareRrspTfsa } from '../js/calc.js';

const near = (a, b, tol = 0.01) => assert.ok(Math.abs(a - b) <= tol, `expected ${b}, got ${a}`);

// 1.05^10 = 1.6288946. At equal rates (40% now, 40% later), with the refund not reinvested,
// RRSP = 10000 x 0.6 x 1.6288946 = 9773.37 and TFSA = 10000 x 0.6 x 1.6288946 = 9773.37.
test('equal rates and no refund reinvested give equal after-tax values', () => {
  const r = compareRrspTfsa({ amount: 10000, taxNow: 40, taxLater: 40, years: 10, returnPct: 5, reinvest: false });
  near(r.rrsp, 9773.37);
  near(r.tfsa, 9773.37);
  assert.equal(r.winner, 'Tie');
});

// Refund 10000 x 0.4 = 4000 invested tax-free: 4000 x 1.6288946 = 6515.58 more.
// RRSP = 9773.37 + 6515.58 = 16288.95. TFSA stays 9773.37.
test('reinvesting the 4000 refund in a TFSA puts the RRSP ahead', () => {
  const r = compareRrspTfsa({ amount: 10000, taxNow: 40, taxLater: 40, years: 10, returnPct: 5, reinvest: true });
  near(r.rrsp, 16288.95);
  near(r.tfsa, 9773.37);
  assert.equal(r.winner, 'RRSP');
});

// 20% now and 40% later, no refund: TFSA = 8000 x 1.6288946 = 13031.16,
// RRSP = 6000 x 1.6288946 = 9773.37. Gap 3257.79 in favour of TFSA.
test('a lower rate now than later favours the TFSA', () => {
  const r = compareRrspTfsa({ amount: 10000, taxNow: 20, taxLater: 40, years: 10, returnPct: 5, reinvest: false });
  near(r.diff, -3257.79);
  assert.equal(r.winner, 'TFSA');
});

// Break-even withdrawal rate: no refund it equals the rate now (40%); with the refund it is 2 x 40% = 80%.
test('break-even later rate equals the rate now, or twice it with the refund', () => {
  assert.equal(compareRrspTfsa({ amount: 1000, taxNow: 40, taxLater: 40, years: 5, returnPct: 5, reinvest: false }).breakEven, 0.4);
  assert.equal(compareRrspTfsa({ amount: 1000, taxNow: 40, taxLater: 40, years: 5, returnPct: 5, reinvest: true }).breakEven, 0.8);
});

// Spec-style realistic case: 43% now, 30% later, 25 years at 5.5%.
// Growth 1.055^25 = 3.81339. No refund: RRSP = 10000 x 0.70 x 3.81339 = 26693.73,
// TFSA = 10000 x 0.57 x 3.81339 = 21736.32, gap = 1300 x 3.81339 = 4957.41.
test('realistic 25-year case: RRSP ahead by 1300 x growth', () => {
  const r = compareRrspTfsa({ amount: 10000, taxNow: 43, taxLater: 30, years: 25, returnPct: 5.5, reinvest: false });
  near(r.diff, 4957.41, 0.5);
  assert.equal(r.winner, 'RRSP');
  assert.equal(r.series.length, 26);
});

test('zero amount gives zero values and a tie, with no NaN', () => {
  const r = compareRrspTfsa({ amount: 0, taxNow: 40, taxLater: 30, years: 10, returnPct: 5, reinvest: true });
  assert.equal(r.rrsp, 0);
  assert.equal(r.tfsa, 0);
  assert.equal(r.winner, 'Tie');
});
