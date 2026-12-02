# RRSP vs TFSA

RRSP or TFSA? It comes down to your tax rate now vs later. See exactly how much.

**Live demo: [essa-shakeel.github.io/rrsp-vs-tfsa/](https://essa-shakeel.github.io/rrsp-vs-tfsa/)**

[![RRSP vs TFSA screenshot](assets/preview.png)](https://essa-shakeel.github.io/rrsp-vs-tfsa/)

[![tests](https://github.com/Essa-Shakeel/rrsp-vs-tfsa/actions/workflows/test.yml/badge.svg)](https://github.com/Essa-Shakeel/rrsp-vs-tfsa/actions/workflows/test.yml) ![license: MIT](https://img.shields.io/badge/license-MIT-blue) ![dependencies: 0](https://img.shields.io/badge/dependencies-0-brightgreen)

Tool #58 of **[Finance 100](https://github.com/Essa-Shakeel/finance-100)**: 100 free, open-source money tools by [Essa Shakeel](https://www.essashakeel.com). Category: Canadian Tax & Accounts.

## Features

- Compares the after-tax value of the same pre-tax income in an RRSP and a TFSA
- Takes your tax rate now, your expected rate at withdrawal, the years and the return
- Optionally invests the RRSP tax refund in a TFSA
- Shows the break-even withdrawal rate where the two accounts tie
- Line chart of both balances year by year

## How it works

The RRSP grows the full amount and is taxed on withdrawal: `amount x (1 + r)^n x (1 - later rate)`. The TFSA grows the after-tax amount tax-free: `amount x (1 - rate now) x (1 + r)^n`. With the refund reinvested, its `amount x rate now` is added to the RRSP side. The break-even later rate is the rate now without the refund, and twice that with it.

The full method, assumptions and limits are on the page under **How it works**.

## Run it locally

No build step and no dependencies. It is plain HTML, CSS and JavaScript modules.

```bash
git clone https://github.com/Essa-Shakeel/rrsp-vs-tfsa.git
cd rrsp-vs-tfsa
npx serve .            # or: python -m http.server 8000
```

Then open the URL it prints. Browsers block JavaScript modules on `file://`, so you need a local server rather than double-clicking `index.html`.

## Tests

```bash
node --test "test/*.test.mjs"
```

All the math lives in `js/calc.js` as pure functions with unit tests in `test/`. `js/app.js` connects them to the page, and GitHub Actions runs the tests on every push.

```
index.html        page and inputs
js/calc.js        the finance math (pure, tested)
js/app.js         UI wiring
js/fin.js         shared finance helpers (PMT, NPV, IRR, ...)
js/ui.js          formatting, forms, CSV, local storage
js/chart.js       tiny canvas charts, no libraries
test/             node:test unit tests
```

## Privacy

Everything runs in your browser. No accounts, no tracking, no server: nothing you type leaves your device.

## Disclaimer

This is an educational tool, not financial, tax, legal or investment advice. Check the results against official sources or a qualified professional before you make decisions. Government rates and limits change. They are editable in the tool, so verify them for the current year.

## Contributing

Issues and pull requests are welcome. Keep the zero-dependency approach and add a test for any change to `js/calc.js`.

## License

[MIT](LICENSE) © 2026 [Essa Shakeel](https://www.essashakeel.com)
