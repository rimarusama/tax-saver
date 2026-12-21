# Tax saver India

A one-page income tax planner for salaried people in India, for **FY 2026-27** (tax year 2026-27).

Enter your salary, rent and investments. The page compares your tax under the **old and new regimes**, then ranks the moves that would cut it the most (80C, your own NPS, health insurance, employer NPS) by the rupees each one saves. It also keeps a list of **TDS already deducted** from dividends and works out your refund or the tax still to pay.

## Features

- **Old vs new regime.** Tax under both regimes, drawn as bars, with the monthly amount.
- **Ways to cut your tax.** Each move shows how much to put in, which regime it helps and what it saves. It also says when a move saves nothing because the new regime is still cheaper.
- **TDS credits.** An editable list of dividend income and TDS. The income is added to your total and the TDS is set against your tax.
- **Saves as you type.** Inputs are kept in your browser, so they're still there when you come back.
- **Works on a phone.** A bar fixed to the bottom of the screen shows the old vs new totals while you scroll.

## Tax rules used (FY 2026-27)

Budget 2026 kept the slabs unchanged. The Income-tax Act 2025, in force since 1 April 2026, renumbered the sections (80C is now Section 123). The page and this README use the old section names because payslips still use them.

| | New regime (default) | Old regime |
|---|---|---|
| Slabs | 0–4 L nil · 4–8 L 5% · 8–12 L 10% · 12–16 L 15% · 16–20 L 20% · 20–24 L 25% · above 24 L 30% | 0–2.5 L nil · 2.5–5 L 5% · 5–10 L 20% · above 10 L 30% |
| Standard deduction | ₹75,000 | ₹50,000 |
| Rebate (87A) | Up to ₹60,000: no tax up to ₹12 L taxable, with marginal relief just above it | Up to ₹12,500: no tax up to ₹5 L taxable |
| Seniors | No difference | Nil slab up to ₹3 L at 60+, ₹5 L at 80+ |

**Deductions modelled**

- 80C: ₹1,50,000, old regime only
- Own NPS, 80CCD(1B): ₹50,000, old regime only
- Employer NPS, 80CCD(2): 14% of basic + DA in the new regime; 10% in the old (14% for government staff)
- Health insurance, 80D: ₹25,000 for your family and ₹25,000 for parents; ₹50,000 each for anyone 60+
- HRA: lowest of HRA received, rent minus 10% of basic, or 50% of basic (40% outside Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad)
- Home loan interest on a house you live in: ₹2,00,000. Education loan interest (80E): no limit
- Professional tax: up to ₹2,500
- Savings interest: 80TTA ₹10,000, or 80TTB ₹50,000 at 60+
- Surcharge: 10% above ₹50 L, 15% above ₹1 Cr, 25% above ₹2 Cr (37% above ₹5 Cr in the old regime only), with marginal relief. 4% cess on top.

**Not covered:** capital gains, business or freelance income under presumptive schemes, 80G donations, LTA, more than one house, HUFs and non-residents.

## Project files

```
index.html   the whole app: HTML, CSS and JavaScript, no build step
test.js      checks the tax engine against worked examples
README.md
```

The only outside request is a Google Fonts stylesheet (Hanken Grotesk). Everything else is in `index.html`.

Inside `index.html`, `<script id="engine">` holds the tax logic as pure functions with no DOM access:

- `tax(taxableIncome, regime, age)`: slab tax with rebate, surcharge, marginal relief and cess
- `calc(inputs)`: taxable income and tax under both regimes, and the HRA exemption
- `plan(inputs)`: tries each tax-saving move and ranks them by the tax saved

## Run it

Open `index.html` in a browser. There's nothing to install.

To put it online with GitHub Pages: go to **Settings → Pages**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.

## Test

```
node test.js
```

The test reads the engine straight out of `index.html` and checks it against hand-worked cases: the ₹12 L rebate edge, marginal relief at ₹12.1 L, old-regime seniors, surcharge and its marginal relief at ₹50.1 L, and the HRA and taxable income for the example salary. It prints `all tests passed` when everything matches.

## Updating for a new budget

1. Edit the slabs: `NEW` for the new regime and `oldSl()` for the old regime.
2. Edit the rebate limits in `base()` and the surcharge bands in `tax()`.
3. Edit the deduction limits in `calc()` and the caps in `LEVERS`.
4. Update the "Rules this page uses" section and the table in this README.
5. Add a test case for each changed number in `test.js`, then run it.

## Privacy

Everything runs in your browser. Inputs are kept in `localStorage` under `taxsaver.v1` (the form) and `taxsaver.tds` (the TDS list). Nothing is sent to a server.

## Disclaimer

This is an estimate for planning, not tax or investment advice. Check with a chartered accountant before investing or filing. Rules last checked in December 2026 against Budget 2026 and the Income-tax Rules 2026.

Sources: [Income Tax Department](https://www.incometaxindia.gov.in/) · [KPMG on the Income-tax Rules 2026](https://kpmg.com/xx/en/our-insights/gms-flash-alert/2026/flash-alert-2026-081.html)
