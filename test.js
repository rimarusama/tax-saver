// Self-check for the tax engine inside index.html: node test.js
const fs = require('fs'), assert = require('assert');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
const code = html.match(/<script id="engine">([\s\S]*?)<\/script>/)[1];
const { tax, calc, plan } = new Function(code + ';return {tax,calc,plan}')();

const cases = [
  [12e5, 'new', 0, 0],          // rebate makes ₹12L tax-free
  [1210000, 'new', 0, 10400],   // marginal relief: tax capped at ₹10,000 + cess
  [16e5, 'new', 0, 124800],
  [24e5, 'new', 0, 312000],
  [5e5, 'old', 0, 0],           // old regime rebate
  [10e5, 'old', 0, 117000],
  [10e5, 'old', 60, 114400],    // senior: ₹3L exemption
  [60e5, 'new', 0, 1578720],    // 10% surcharge
  [5010000, 'new', 0, 1133600], // surcharge marginal relief
];
for (const [x, r, a, want] of cases) assert.strictEqual(tax(x, r, a), want, `${r} ${x} age ${a}`);

const EX = {gross:1800000,basic:720000,empNps:0,hra:360000,rent:300000,c80:86400,nps:0,hiSelf:15000,hiPar:0,home:0,edu:0,ptax:0,sint:8000,other:0,age:0,govt:false,metro:true,parSr:false};
const r = calc(EX), p = plan(EX);
assert.strictEqual(r.hraEx, 228000);           // rent - 10% basic
assert.strictEqual(r.newTI, 1733000);
console.log('example:', r, 'after all moves:', p.after);
console.log(p.rows.map(x => `${x.t}: gap ${x.gap}, save ${x.save}`).join('\n'));
console.log('all tests passed');
