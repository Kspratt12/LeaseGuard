/**
 * Triple net (NNN) lease calculator: pure logic, no UI, no network.
 *
 * Commercial rent is usually quoted per square foot per year. Total cost = base rent plus the
 * tenant's share of property taxes, insurance and common area maintenance (the three "nets").
 */
export type RatePeriod = "year" | "month";

export interface NnnInput {
  squareFeet: number | null;
  /** Base rent per square foot, for the period in ratePeriod. */
  baseRate: number | null;
  ratePeriod: RatePeriod;
  /** Charges per square foot per year. Blank counts as zero. */
  taxesPerSqFt: number | null;
  insurancePerSqFt: number | null;
  camPerSqFt: number | null;
}

export interface NnnResult {
  baseAnnualPerSqFt: number;
  nnnAnnualPerSqFt: number;
  totalAnnualPerSqFt: number;
  baseMonthly: number;
  nnnMonthly: number;
  totalMonthly: number;
  baseAnnual: number;
  nnnAnnual: number;
  totalAnnual: number;
  /** NNN charges as a percent of the total, one decimal place. */
  nnnShareOfTotal: number;
}

export type NnnOutcome = { ok: true; result: NnnResult } | { ok: false; errors: string[]; missing: string[] };

const cents = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

export function calculateNnn(i: NnnInput): NnnOutcome {
  const errors: string[] = [];
  const missing: string[] = [];

  if (i.squareFeet === null) missing.push("square feet");
  else if (!Number.isFinite(i.squareFeet) || i.squareFeet <= 0) errors.push("Square feet must be a number above zero.");

  if (i.baseRate === null) missing.push("base rent");
  else if (!Number.isFinite(i.baseRate) || i.baseRate < 0) errors.push("Base rent must be zero or more.");

  const nets: [string, number | null][] = [
    ["Property taxes", i.taxesPerSqFt],
    ["Insurance", i.insurancePerSqFt],
    ["CAM", i.camPerSqFt],
  ];
  for (const [label, v] of nets) {
    if (v !== null && (!Number.isFinite(v) || v < 0)) errors.push(`${label} must be zero or more.`);
  }
  if (errors.length > 0 || missing.length > 0) return { ok: false, errors, missing };

  const sf = i.squareFeet as number;
  const baseSf = (i.baseRate as number) * (i.ratePeriod === "month" ? 12 : 1);
  const nnnSf = nets.reduce((sum, [, v]) => sum + (v ?? 0), 0);
  const baseAnnual = cents(baseSf * sf);
  const nnnAnnual = cents(nnnSf * sf);
  const totalAnnual = cents(baseAnnual + nnnAnnual);

  return {
    ok: true,
    result: {
      baseAnnualPerSqFt: cents(baseSf),
      nnnAnnualPerSqFt: cents(nnnSf),
      totalAnnualPerSqFt: cents(baseSf + nnnSf),
      baseMonthly: cents(baseAnnual / 12),
      nnnMonthly: cents(nnnAnnual / 12),
      totalMonthly: cents(totalAnnual / 12),
      baseAnnual,
      nnnAnnual,
      totalAnnual,
      nnnShareOfTotal: totalAnnual === 0 ? 0 : Math.round((nnnAnnual / totalAnnual) * 1000) / 10,
    },
  };
}
