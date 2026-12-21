/** Run: npx tsx src/lib/__tests__/nnn-calculator.test.ts */
import assert from "node:assert";
import { calculateNnn, type NnnInput } from "../nnn-calculator";

const base: NnnInput = {
  squareFeet: 2000, baseRate: 24, ratePeriod: "year", taxesPerSqFt: 3.5, insurancePerSqFt: 0.75, camPerSqFt: 4.25,
};
let passed = 0;
function test(name: string, fn: () => void) { fn(); passed++; console.log(`  ✓ ${name}`); }
const ok = (i: NnnInput) => { const o = calculateNnn(i); assert.ok(o.ok, "expected ok"); return (o as Extract<typeof o, { ok: true }>).result; };

test("the worked example on the page: 2,000 sq ft at $24 plus $8.50 NNN", () => {
  const r = ok(base);
  assert.strictEqual(r.nnnAnnualPerSqFt, 8.5);
  assert.strictEqual(r.totalAnnualPerSqFt, 32.5);
  assert.strictEqual(r.baseAnnual, 48000);
  assert.strictEqual(r.nnnAnnual, 17000);
  assert.strictEqual(r.totalAnnual, 65000);
  assert.strictEqual(r.baseMonthly, 4000);
  assert.strictEqual(r.nnnMonthly, 1416.67);
  assert.strictEqual(r.totalMonthly, 5416.67);
  assert.strictEqual(r.nnnShareOfTotal, 26.2);
});
test("a monthly rate is turned into a yearly one", () => {
  assert.strictEqual(ok({ ...base, baseRate: 2, ratePeriod: "month" }).baseAnnual, 48000);
});
test("blank nets count as zero", () => {
  const r = ok({ ...base, taxesPerSqFt: null, insurancePerSqFt: null, camPerSqFt: null });
  assert.strictEqual(r.nnnAnnual, 0);
  assert.strictEqual(r.totalAnnual, r.baseAnnual);
});
test("missing and invalid inputs are reported, never calculated", () => {
  const m = calculateNnn({ ...base, squareFeet: null, baseRate: null });
  assert.ok(!m.ok && m.missing.length === 2);
  for (const bad of [{ squareFeet: 0 }, { squareFeet: Number.NaN }, { baseRate: -1 }, { camPerSqFt: -2 }]) {
    const o = calculateNnn({ ...base, ...bad });
    assert.ok(!o.ok && o.errors.length === 1);
  }
});
test("all zero rates do not divide by zero", () => {
  assert.strictEqual(ok({ ...base, baseRate: 0, taxesPerSqFt: 0, insurancePerSqFt: 0, camPerSqFt: 0 }).nnnShareOfTotal, 0);
});
console.log(`${passed} passed`);
