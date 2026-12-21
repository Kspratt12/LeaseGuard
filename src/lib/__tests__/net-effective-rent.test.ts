/** Run: npx tsx src/lib/__tests__/net-effective-rent.test.ts */
import assert from "node:assert";
import { calculateOffer, type OfferInput } from "../net-effective-rent";

// The two fictional offers used in the example on the page.
const A: OfferInput = { squareFeet: 3000, startingRate: 30, termMonths: 60, yearlyIncreasePercent: 3, freeMonths: 6, allowancePerSqFt: 20, otherCash: null, nnnPerSqFt: 9 };
const B: OfferInput = { ...A, startingRate: 27, freeMonths: 2, allowancePerSqFt: 5 };
const FLAT: OfferInput = { squareFeet: 1000, startingRate: 24, termMonths: 12, yearlyIncreasePercent: null, freeMonths: null, allowancePerSqFt: null, otherCash: null, nnnPerSqFt: null };

let passed = 0;
function test(name: string, fn: () => void) { fn(); passed++; console.log(`  ✓ ${name}`); }
const ok = (i: OfferInput) => { const o = calculateOffer(i); assert.ok(o.ok, JSON.stringify(o)); return (o as Extract<typeof o, { ok: true }>).result; };

test("offer A on the page matches a hand calculation", () => {
  const r = ok(A);
  assert.strictEqual(r.totalBaseRent, 477822.22); // 3,000 x (30 + 30.90 + 31.827 + 32.78181 + 33.7652643)
  assert.strictEqual(r.freeRentValue, 45000); // 6 x $7,500
  assert.strictEqual(r.allowanceValue, 60000);
  assert.strictEqual(r.averageRate, 31.85);
  assert.strictEqual(r.rateAfterFreeRent, 28.85);
  assert.strictEqual(r.netEffectiveRate, 24.85);
  assert.strictEqual(r.netEffectiveMonthly, 6213.7);
  assert.strictEqual(r.allInRate, 33.85);
  assert.strictEqual(r.allInMonthly, 8463.7);
  assert.strictEqual(r.firstPaidMonth, 7500);
});
test("offer B has a lower asking rent but a higher net effective rent", () => {
  const r = ok(B);
  assert.strictEqual(r.freeRentValue, 13500);
  assert.strictEqual(r.allowanceValue, 15000);
  assert.strictEqual(r.netEffectiveRate, 26.77);
  assert.ok(r.netEffectiveRate > ok(A).netEffectiveRate);
});
test("with no concessions and no increases, net effective rent is the asking rent", () => {
  const r = ok(FLAT);
  assert.strictEqual(r.netEffectiveRate, 24);
  assert.strictEqual(r.netEffectiveMonthly, 2000);
  assert.strictEqual(r.allInRate, 24);
});
test("increases start in month 13, and a term need not be whole years", () => {
  assert.strictEqual(ok({ ...FLAT, termMonths: 18, yearlyIncreasePercent: 10 }).totalBaseRent, 24000 + 6 * 2200);
});
test("half a free month, a fully free term and free months past the first year", () => {
  assert.strictEqual(ok({ ...FLAT, freeMonths: 1.5 }).freeRentValue, 3000);
  const all = ok({ ...FLAT, freeMonths: 12 });
  assert.strictEqual(all.netEffectiveRate, 0);
  assert.strictEqual(all.firstPaidMonth, null);
  assert.strictEqual(ok({ ...FLAT, termMonths: 24, yearlyIncreasePercent: 10, freeMonths: 13 }).freeRentValue, 24000 + 2200);
});
test("other money counts, and allowances above the rent give a negative figure rather than an error", () => {
  assert.strictEqual(ok({ ...FLAT, otherCash: 2400 }).netEffectiveRate, 21.6);
  assert.strictEqual(ok({ ...FLAT, allowancePerSqFt: 30 }).netEffectiveRate, -6);
});
test("missing and invalid inputs are reported, never calculated", () => {
  const m = calculateOffer({ ...FLAT, squareFeet: null, startingRate: null, termMonths: null });
  assert.ok(!m.ok && m.missing.length === 3);
  for (const bad of [{ squareFeet: 0 }, { startingRate: -1 }, { termMonths: 0 }, { termMonths: 12.5 }, { termMonths: 601 }, { freeMonths: 13 }, { freeMonths: Number.NaN }, { yearlyIncreasePercent: 101 }, { allowancePerSqFt: -1 }]) {
    const o = calculateOffer({ ...FLAT, ...bad });
    assert.ok(!o.ok && o.errors.length === 1, JSON.stringify(bad));
  }
});
console.log(`${passed} passed`);
