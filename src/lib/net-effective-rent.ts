/**
 * Net effective rent calculator for commercial leases: pure logic, no UI, no network.
 *
 * Net effective rent = (all base rent over the term - free rent - landlord allowances) / term, shown per
 * square foot per year. This is the simple ("straight-line") method: later payments are not discounted.
 * Assumptions, stated on the page: rent rises once every 12 months, free months come first, and free rent
 * covers base rent only.
 */
export interface OfferInput {
  squareFeet: number | null;
  /** Starting base rent per square foot per year. */
  startingRate: number | null;
  termMonths: number | null;
  /** Yearly increase in percent. Blank counts as zero, like every field below. */
  yearlyIncreasePercent: number | null;
  freeMonths: number | null;
  /** Tenant improvement allowance per square foot. */
  allowancePerSqFt: number | null;
  /** Other one-time money from the landlord, in dollars. */
  otherCash: number | null;
  /** Property taxes, insurance and CAM per square foot per year. */
  nnnPerSqFt: number | null;
}

export interface OfferResult {
  /** Base rent for the whole term before any free months. */
  totalBaseRent: number;
  freeRentValue: number;
  allowanceValue: number;
  /** Per square foot per year. */
  averageRate: number;
  rateAfterFreeRent: number;
  netEffectiveRate: number;
  netEffectiveMonthly: number;
  /** Net effective rent plus the NNN charges entered. */
  allInRate: number;
  allInMonthly: number;
  /** First month's base rent once the free months are over, or null when the whole term is free. */
  firstPaidMonth: number | null;
}

export type OfferOutcome = { ok: true; result: OfferResult } | { ok: false; errors: string[]; missing: string[] };

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;
export const MAX_TERM_MONTHS = 600;

export function calculateOffer(i: OfferInput): OfferOutcome {
  const errors: string[] = [];
  const missing: string[] = [];

  if (i.squareFeet === null) missing.push("square feet");
  else if (!Number.isFinite(i.squareFeet) || i.squareFeet <= 0) errors.push("Square feet must be a number above zero.");
  if (i.startingRate === null) missing.push("starting rent");
  else if (!Number.isFinite(i.startingRate) || i.startingRate < 0) errors.push("Starting rent must be a number, zero or more.");
  if (i.termMonths === null) missing.push("lease term");
  else if (!Number.isInteger(i.termMonths) || i.termMonths < 1 || i.termMonths > MAX_TERM_MONTHS) errors.push(`Lease term must be a whole number of months, from 1 to ${MAX_TERM_MONTHS}.`);

  const optional: [string, number | null][] = [
    ["Yearly increase", i.yearlyIncreasePercent],
    ["Free months", i.freeMonths],
    ["Allowance", i.allowancePerSqFt],
    ["Other money from the landlord", i.otherCash],
    ["NNN charges", i.nnnPerSqFt],
  ];
  for (const [label, v] of optional) if (v !== null && (!Number.isFinite(v) || v < 0)) errors.push(`${label} must be a number, zero or more.`);
  if (i.yearlyIncreasePercent !== null && i.yearlyIncreasePercent > 100) errors.push("Yearly increase must be 100% or less.");
  if (i.freeMonths !== null && i.termMonths !== null && i.freeMonths > i.termMonths) errors.push("Free months cannot be longer than the lease term.");
  if (errors.length > 0 || missing.length > 0) return { ok: false, errors, missing };

  const sf = i.squareFeet as number;
  const term = i.termMonths as number;
  const free = i.freeMonths ?? 0;
  const growth = 1 + (i.yearlyIncreasePercent ?? 0) / 100;
  const monthRent = (m: number) => ((i.startingRate as number) * growth ** Math.floor(m / 12) * sf) / 12;

  let total = 0;
  let freeValue = 0;
  for (let m = 0; m < term; m++) {
    const rent = monthRent(m);
    total += rent;
    // A half month of free rent is allowed, so take only the free part of this month.
    freeValue += rent * Math.min(1, Math.max(0, free - m));
  }
  const allowance = (i.allowancePerSqFt ?? 0) * sf + (i.otherCash ?? 0);
  const perSqFtYear = (dollars: number) => (dollars / term) * 12 / sf;
  const net = total - freeValue - allowance;
  const nnn = i.nnnPerSqFt ?? 0;

  return {
    ok: true,
    result: {
      totalBaseRent: cents(total),
      freeRentValue: cents(freeValue),
      allowanceValue: cents(allowance),
      averageRate: cents(perSqFtYear(total)),
      rateAfterFreeRent: cents(perSqFtYear(total - freeValue)),
      netEffectiveRate: cents(perSqFtYear(net)),
      netEffectiveMonthly: cents(net / term),
      allInRate: cents(perSqFtYear(net) + nnn),
      allInMonthly: cents(net / term + (nnn * sf) / 12),
      firstPaidMonth: Math.ceil(free) >= term ? null : cents(monthRent(Math.ceil(free))),
    },
  };
}
