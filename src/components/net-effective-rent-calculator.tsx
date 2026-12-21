"use client";

import { useMemo, useState } from "react";
import { calculateOffer, type OfferOutcome } from "@/lib/net-effective-rent";
import { fmtMoney } from "@/lib/cam-calculator";

/** Parses "$1,234.50" style input. Empty string => null; garbage => NaN (rejected by the logic). */
function num(raw: string): number | null {
  const t = raw.replace(/[$,%\s]/g, "");
  if (t === "") return null;
  return /^-?\d*\.?\d*$/.test(t) && t !== "." && t !== "-" ? Number(t) : Number.NaN;
}

const EMPTY = { sqft: "", rate: "", term: "", increase: "", free: "", allowance: "", other: "", nnn: "" };
type Form = typeof EMPTY;
// Fictional offers, the same numbers as the worked example on the page.
const EXAMPLE_A: Form = { sqft: "3,000", rate: "30.00", term: "60", increase: "3", free: "6", allowance: "20.00", other: "", nnn: "9.00" };
const EXAMPLE_B: Form = { ...EXAMPLE_A, rate: "27.00", free: "2", allowance: "5.00" };

const FIELDS: { key: keyof Form; label: string; prefix?: string; hint?: string }[] = [
  { key: "sqft", label: "Rentable square feet" },
  { key: "rate", label: "Starting rent per sq ft, per year", prefix: "$", hint: "Quoted per month? Multiply it by 12 first." },
  { key: "term", label: "Lease term in months", hint: "Five years is 60." },
  { key: "increase", label: "Yearly rent increase (%)" },
  { key: "free", label: "Months of free rent" },
  { key: "allowance", label: "Improvement allowance per sq ft", prefix: "$" },
  { key: "other", label: "Other one-time money from the landlord", prefix: "$", hint: "For example, a moving allowance." },
  { key: "nnn", label: "NNN charges per sq ft, per year", prefix: "$", hint: "Taxes, insurance and CAM, if you pay them on top." },
];

const calc = (f: Form): OfferOutcome =>
  calculateOffer({
    squareFeet: num(f.sqft), startingRate: num(f.rate), termMonths: num(f.term), yearlyIncreasePercent: num(f.increase),
    freeMonths: num(f.free), allowancePerSqFt: num(f.allowance), otherCash: num(f.other), nnnPerSqFt: num(f.nnn),
  });

function OfferFields({ id, title, form, onChange, onRemove }: { id: string; title: string; form: Form; onChange: (f: Form) => void; onRemove?: () => void }) {
  return (
    <fieldset className="min-w-0 rounded-xl border border-gray-200 bg-white p-4">
      <legend className="px-1 text-base font-semibold text-gray-900">{title}</legend>
      <div className="space-y-4">
        {FIELDS.map(({ key, label, prefix, hint }) => (
          <div key={key}>
            <label htmlFor={`${id}-${key}`} className="block text-sm font-medium text-gray-800">{label}</label>
            <div className="mt-1 flex items-stretch rounded-lg border border-gray-300 bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
              {prefix && <span className="flex items-center pl-3 text-gray-500">{prefix}</span>}
              <input
                id={`${id}-${key}`}
                inputMode="decimal"
                autoComplete="off"
                value={form[key]}
                onChange={(e) => onChange({ ...form, [key]: e.target.value })}
                aria-describedby={hint ? `${id}-${key}-hint` : undefined}
                className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-base text-gray-900 outline-none"
              />
            </div>
            {hint && <p id={`${id}-${key}-hint`} className="mt-1 text-xs text-gray-500">{hint}</p>}
          </div>
        ))}
      </div>
      {onRemove && <button type="button" onClick={onRemove} className="mt-3 min-h-10 py-2 text-sm text-gray-600 underline">Remove this offer</button>}
    </fieldset>
  );
}

function Problem({ title, outcome }: { title: string; outcome: OfferOutcome }) {
  if (outcome.ok) return null;
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
      <p className="font-medium">{title}</p>
      {outcome.errors.length > 0
        ? <ul className="mt-1 list-disc pl-5">{outcome.errors.map((e) => <li key={e}>{e}</li>)}</ul>
        : <p className="mt-1">Still needed: {outcome.missing.join(", ")}.</p>}
    </div>
  );
}

export function NetEffectiveRentCalculator() {
  const [a, setA] = useState<Form>(EMPTY);
  const [b, setB] = useState<Form | null>(null);
  const offers = useMemo(
    () => [{ name: "Offer A", form: a }, ...(b ? [{ name: "Offer B", form: b }] : [])]
      .filter((o) => Object.values(o.form).some((v) => v !== ""))
      .map((o) => ({ name: o.name, outcome: calc(o.form) })),
    [a, b],
  );
  const done = offers.flatMap((o) => (o.outcome.ok ? [{ name: o.name, r: o.outcome.result }] : []));

  const rows = [
    { label: "Average base rent", unit: "per sq ft / year", get: (r: (typeof done)[number]["r"]) => r.averageRate },
    { label: "After free rent", unit: "per sq ft / year", get: (r: (typeof done)[number]["r"]) => r.rateAfterFreeRent },
    { label: "Net effective rent", unit: "per sq ft / year", get: (r: (typeof done)[number]["r"]) => r.netEffectiveRate, strong: true },
    { label: "Net effective rent", unit: "per month", get: (r: (typeof done)[number]["r"]) => r.netEffectiveMonthly },
    { label: "With NNN charges", unit: "per sq ft / year", get: (r: (typeof done)[number]["r"]) => r.allInRate, strong: true },
    { label: "With NNN charges", unit: "per month", get: (r: (typeof done)[number]["r"]) => r.allInMonthly },
    { label: "Value of free rent", unit: "whole lease", get: (r: (typeof done)[number]["r"]) => r.freeRentValue },
    { label: "Value of allowances", unit: "whole lease", get: (r: (typeof done)[number]["r"]) => r.allowanceValue },
  ];
  const [first, second] = done;
  const gap = first && second ? Math.round((first.r.allInRate - second.r.allInRate) * 100) / 100 : 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">Enter the lease offer</h2>
        <div className="flex gap-3 text-sm">
          <button type="button" onClick={() => { setA(EXAMPLE_A); setB(EXAMPLE_B); }} className="min-h-10 px-2 py-2 text-blue-700 underline">Load a fictional example</button>
          <button type="button" onClick={() => { setA(EMPTY); setB(null); }} className="min-h-10 px-2 py-2 text-gray-600 underline">Clear</button>
        </div>
      </div>

      <div className={`mt-4 grid gap-4 ${b ? "sm:grid-cols-2" : ""}`}>
        <OfferFields id="a" title="Offer A" form={a} onChange={setA} />
        {b && <OfferFields id="b" title="Offer B" form={b} onChange={setB} onRemove={() => setB(null)} />}
      </div>
      {!b && (
        <button type="button" onClick={() => setB(EMPTY)} className="mt-4 min-h-10 rounded-lg border border-blue-600 px-4 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50">
          Compare a second offer
        </button>
      )}

      <div className="mt-6 space-y-4" aria-live="polite">
        {offers.length === 0 && <p className="text-sm text-gray-600">Enter the square feet, starting rent and term to see the net effective rent. Leave anything that does not apply blank.</p>}
        {offers.map((o) => <Problem key={o.name} title={o.name} outcome={o.outcome} />)}
        {done.length > 0 && (
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-600">Net effective rent{done.length === 1 ? "" : ` for ${first.name}`}</p>
            <p className="text-3xl font-bold text-gray-900">{fmtMoney(first.r.netEffectiveRate)} <span className="text-base font-normal text-gray-600">per sq ft a year</span></p>
            <table className="mt-4 w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Result</th>
                  {done.map((d) => <th key={d.name} scope="col" className="py-2 pl-2 text-right font-medium">{d.name}</th>)}
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label + row.unit} className={`border-b border-gray-100 ${row.strong ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                    <th scope="row" className="py-2 pr-3 font-medium">{row.label}<span className="block text-xs font-normal text-gray-500">{row.unit}</span></th>
                    {done.map((d) => <td key={d.name} className="py-2 pl-2 text-right tabular-nums">{fmtMoney(row.get(d.r))}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
            {second && (
              <p className="mt-4 rounded-lg bg-blue-50 p-3 text-sm text-gray-800">
                {gap === 0
                  ? "Both offers cost the same per square foot with NNN charges included."
                  : `${gap < 0 ? first.name : second.name} costs ${fmtMoney(Math.abs(gap))} less per square foot a year with NNN charges included.`}
                {" "}Check the space, the location and the lease terms before you decide on price.
              </p>
            )}
            {done.some((d) => d.r.netEffectiveRate < 0) && <p className="mt-3 text-sm text-amber-900">A negative figure means the allowances entered are worth more than the rent. Check that the allowance is per square foot.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
