// RRSP vs TFSA: after-tax value of the same pre-tax income in each account. Pure math, no DOM.
import { clamp, round2 } from './fin.js';

/**
 * Same pre-tax income `amount` goes to either account.
 * RRSP: the full amount grows and is taxed at `taxLater` on withdrawal. The refund (amount x taxNow)
 *   is invested in a TFSA only if `reinvest` is true (tax-free).
 * TFSA: only the after-tax amount, amount x (1 - taxNow), is invested, tax-free.
 * Rates are percents (40 means 40%). Returns numbers only.
 */
export function compareRrspTfsa({ amount, taxNow, taxLater, years, returnPct, reinvest }) {
  const P = Math.max(0, Number(amount) || 0);
  const t0 = clamp(Number(taxNow) || 0, 0, 100) / 100;
  const t1 = clamp(Number(taxLater) || 0, 0, 100) / 100;
  const n = clamp(Math.round(Number(years) || 0), 0, 100);
  const r = clamp(Number(returnPct) || 0, -99, 100) / 100;
  const refund = P * t0;
  const add = reinvest ? refund : 0;

  const series = [];
  for (let y = 0; y <= n; y++) {
    const k = (1 + r) ** y;
    series.push({ year: y, rrsp: (P * (1 - t1) + add) * k, tfsa: P * (1 - t0) * k });
  }
  const last = series[series.length - 1];
  const diff = round2(last.rrsp - last.tfsa);

  return {
    rrsp: last.rrsp,
    tfsa: last.tfsa,
    diff,
    winner: Math.abs(diff) < 0.005 ? 'Tie' : diff > 0 ? 'RRSP' : 'TFSA',
    refund,
    // Withdrawal rate at which the two tie. Above 1 means the RRSP wins at any rate.
    breakEven: reinvest ? 2 * t0 : t0,
    series,
  };
}
