/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const ts = require('typescript');

async function simulator() {
  const source = fs.readFileSync('src/lib/recruitment-sim.ts', 'utf8');
  const code = ts.transpileModule(source, {compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

test('supported income targets produce finite and increasing estimates', async () => {
  const sim = await simulator();
  let lastDeals = -1;
  let lastCalls = -1;
  for (let income = sim.INCOME_MIN; income <= sim.INCOME_MAX; income += sim.INCOME_STEP) {
    const result = sim.calcAno1(income);
    for (const value of Object.values(result)) assert.ok(Number.isFinite(value) && value >= 0);
    assert.ok(Math.abs(result.net_yr - income) < 0.01, `target ${income}`);
    assert.ok(result.deals_yr > lastDeals && result.contacts_day > lastCalls);
    assert.ok(Number.isFinite(sim.estimatedHoursPerWeek(result)));
    lastDeals = result.deals_yr;
    lastCalls = result.contacts_day;
  }
});

test('three-year projection begins with the same income and work as year one', async () => {
  const sim = await simulator();
  for (const target of [sim.INCOME_MIN, sim.INCOME_DEFAULT, sim.INCOME_MAX]) {
    const result = sim.calcAno1(target);
    const projection = sim.calc3anos(target);
    assert.deepEqual(projection.map((row) => row.ano), [1,2,3]);
    assert.ok(Math.abs(projection[0].net_yr - result.net_yr) < 0.01);
    assert.ok(Math.abs(projection[0].contacts_mo - result.contacts_mo) < 0.01);
    assert.equal(projection[0].mult, 1);
    for (const row of projection) for (const value of Object.values(row)) assert.ok(Number.isFinite(value) && value >= 0);
  }
});
