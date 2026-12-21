"use client";

import { useMemo, useState } from "react";
import { calculateNnn, type NnnInput, type RatePeriod } from "@/lib/nnn-calculator";
import { fmtMoney } from "@/lib/cam-calculator";

/** Parses "$1,234.50" style input. Empty string => null; garbage => NaN (rejected by the logic). */
function num(raw: string): number | null {
  const t = raw.replace(/[$,\s]/g, "");
  if (t === "") return null;
  return /^-?\d*\.?\d*$/.test(t) && t !== "." && t !== "-" ? Number(t) : Number.NaN;
}

const EMPTY = { sqft: "", rate: "", period: "year" as RatePeriod, taxes: "", insurance: "", cam: "" };
// Fictional example, the same numbers as the worked example on the page.
const EXAMPLE = { ...EMPTY, sqft: "2,000", rate: "24.00", taxes: "3.50", insurance: "0.75", cam: "4.25" };

function Field(props: { id: string; label: string; value: string; onChange: (v: string) => void; hint?: string; prefix?: string }) {
  return (
    <div>
      <label htmlFor={props.id} className="block text-sm font-medium text-gray-800">{props.label}</label>
      <div className="mt-1 flex items-stretch rounded-lg border border-gray-300 bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-200">
        {props.prefix && <span className="flex items-center pl-3 text-gray-500">{props.prefix}</span>}
        <input
          id={props.id}
          inputMode="decimal"
          autoComplete="off"
          value={props.value}
          onChange={(e) => props.onChange(e.target.value)}
          aria-describedby={props.hint ? `${props.id}-hint` : undefined}
          className="min-w-0 flex-1 rounded-lg bg-transparent px-3 py-2.5 text-base text-gray-900 outline-none"
        />
      </div>
      {props.hint && <p id={`${props.id}-hint`} className="mt-1 text-xs text-gray-500">{props.hint}</p>}
    </div>
  );
}

export function NnnCalculator() {
  const [f, setF] = useState(EMPTY);
  const set = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) => setF((p) => ({ ...p, [k]: v }));
  const outcome = useMemo(() => {
    const input: NnnInput = {
      squareFeet: num(f.sqft), baseRate: num(f.rate), ratePeriod: f.period,
      taxesPerSqFt: num(f.taxes), insurancePerSqFt: num(f.insurance), camPerSqFt: num(f.cam),
    };
    return calculateNnn(input);
  }, [f]);
  const started = f.sqft !== "" || f.rate !== "";
  const r = outcome.ok ? outcome.result : null;
  const rows = r
    ? [
        ["Base rent", r.baseAnnualPerSqFt, r.baseMonthly, r.baseAnnual],
        ["NNN charges", r.nnnAnnualPerSqFt, r.nnnMonthly, r.nnnAnnual],
        ["Total", r.totalAnnualPerSqFt, r.totalMonthly, r.totalAnnual],
      ] as const
    : [];

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/60 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">Enter the lease numbers</h2>
        <div className="flex gap-3 text-sm">
          <button type="button" onClick={() => setF(EXAMPLE)} className="min-h-10 px-2 py-2 text-blue-700 underline">Load a fictional example</button>
          <button type="button" onClick={() => setF(EMPTY)} className="min-h-10 px-2 py-2 text-gray-600 underline">Clear</button>
        </div>
      </div>

      <div className="mt-4 space-y-4">
        <Field id="sqft" label="Your square feet" value={f.sqft} onChange={(v) => set("sqft", v)} hint="Use the rentable square feet in the lease, which is often more than the space you can use." />
        <Field id="rate" label="Base rent per square foot" prefix="$" value={f.rate} onChange={(v) => set("rate", v)} />
        <fieldset>
          <legend className="text-sm font-medium text-gray-800">The base rent is quoted per</legend>
          <div className="mt-2 flex flex-wrap gap-4 text-sm text-gray-700">
            <label className="flex items-center gap-2"><input type="radio" name="period" checked={f.period === "year"} onChange={() => set("period", "year")} /> Year (most common)</label>
            <label className="flex items-center gap-2"><input type="radio" name="period" checked={f.period === "month"} onChange={() => set("period", "month")} /> Month</label>
          </div>
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field id="taxes" label="Property taxes" prefix="$" value={f.taxes} onChange={(v) => set("taxes", v)} />
          <Field id="insurance" label="Insurance" prefix="$" value={f.insurance} onChange={(v) => set("insurance", v)} />
          <Field id="cam" label="CAM" prefix="$" value={f.cam} onChange={(v) => set("cam", v)} />
        </div>
        <p className="text-xs text-gray-500">These three are per square foot per year. If you were given one combined NNN figure, enter it under CAM and leave the others blank.</p>
      </div>

      <div className="mt-6" aria-live="polite">
        {!started && <p className="text-sm text-gray-600">Enter the square feet and base rent to see the monthly and yearly cost.</p>}
        {started && !outcome.ok && (
          <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            {outcome.errors.length > 0
              ? <ul className="list-disc pl-5">{outcome.errors.map((e) => <li key={e}>{e}</li>)}</ul>
              : <p>Still needed: {outcome.missing.join(", ")}.</p>}
          </div>
        )}
        {started && r && (
          <div className="rounded-lg border border-gray-200 bg-white p-4">
            <p className="text-sm text-gray-600">Estimated monthly cost</p>
            <p className="text-3xl font-bold text-gray-900">{fmtMoney(r.totalMonthly)}</p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th scope="col" className="py-2 pr-3 font-medium">Cost</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Per sq ft / year</th>
                    <th scope="col" className="py-2 pr-3 font-medium">Per month</th>
                    <th scope="col" className="py-2 font-medium">Per year</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, sf, month, year]) => (
                    <tr key={label} className={label === "Total" ? "font-semibold text-gray-900" : "border-b border-gray-100 text-gray-700"}>
                      <th scope="row" className="py-2 pr-3 font-medium">{label}</th>
                      <td className="py-2 pr-3">{fmtMoney(sf)}</td>
                      <td className="py-2 pr-3">{fmtMoney(month)}</td>
                      <td className="py-2">{fmtMoney(year)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-gray-600">NNN charges are {r.nnnShareOfTotal}% of the total. They are usually estimates that the landlord reconciles after the year ends.</p>
          </div>
        )}
      </div>
    </div>
  );
}
