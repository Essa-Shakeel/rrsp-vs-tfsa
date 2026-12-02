// UI wiring for RRSP vs TFSA.
import { $, money, pct, readForm, onInput, kpis, ready } from './ui.js';
import { lineChart } from './chart.js';
import { compareRrspTfsa } from './calc.js';

function render() {
  const f = readForm($('#inputs'));
  const r = compareRrspTfsa(f);
  const tone = r.winner === 'Tie' ? '' : 'main';

  kpis($('#kpis'), [
    { label: 'RRSP after tax', value: money(r.rrsp, 0), tone },
    { label: 'TFSA after tax', value: money(r.tfsa, 0), tone },
    { label: 'Gap in favour of the winner', value: money(Math.abs(r.diff), 0), tone: r.winner === 'Tie' ? '' : 'good' },
    { label: 'Break-even rate at withdrawal', value: r.breakEven > 1 ? 'Any rate' : pct(r.breakEven, 0) },
  ]);

  $('#verdict').textContent = r.winner === 'Tie'
    ? 'Both accounts finish with the same after-tax value at these rates.'
    : r.winner === 'TFSA'
      ? `The TFSA finishes ${money(Math.abs(r.diff), 0)} ahead. The RRSP only wins if your rate at withdrawal falls below ${pct(r.breakEven, 0)}.`
      : r.breakEven > 1
        ? `The RRSP finishes ${money(r.diff, 0)} ahead, and stays ahead at any withdrawal rate.`
        : `The RRSP finishes ${money(r.diff, 0)} ahead. It stays ahead while your rate at withdrawal is below ${pct(r.breakEven, 0)}.`;

  lineChart($('#chart'), {
    labels: r.series.map((p) => String(p.year)),
    series: [
      { name: 'RRSP after tax', data: r.series.map((p) => p.rrsp) },
      { name: 'TFSA', data: r.series.map((p) => p.tfsa) },
    ],
    y: (v) => money(v, 0),
  });
}

onInput($('#inputs'), render);
render();
ready();
