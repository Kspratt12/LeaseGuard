import type { Metadata } from "next";
import Link from "next/link";
import { NetEffectiveRentCalculator } from "@/components/net-effective-rent-calculator";

export const metadata: Metadata = {
  alternates: { canonical: "/net-effective-rent-calculator" },
  title: "Net Effective Rent Calculator (Commercial) | LeaseGuard",
  description:
    "Free net effective rent calculator for commercial leases. Count free rent, allowances, yearly increases and NNN charges, and compare two offers side by side.",
};

const a = "text-blue-700 underline";

const faqs = [
  {
    q: "What is net effective rent?",
    a: "It is the average rent you pay over the whole lease after free rent and landlord allowances are taken off. It is usually shown per square foot per year, so you can compare offers with different terms.",
  },
  {
    q: "How do you calculate net effective rent on a commercial lease?",
    a: "Add up the base rent for the full term, including yearly increases. Subtract the value of the free months and the landlord's allowances. Divide by the square feet, then by the number of years in the lease.",
  },
  {
    q: "What is the difference between gross rent and net effective rent?",
    a: "In a lease offer, gross or face rent is the rate written in the lease. Net effective rent is what that rate averages out to after concessions. Your monthly bill follows the lease, not the net effective rent.",
  },
  {
    q: "Is a tenant improvement allowance included?",
    a: "Often, but not everywhere. Some markets leave it out. This calculator shows the rate after free rent alone and again after allowances, so you can match whichever method the other side used.",
  },
  {
    q: "Does net effective rent include NNN charges?",
    a: "Not normally. Property taxes, insurance and CAM are billed on top in a triple net lease. The calculator adds them in a separate line because they affect what you really pay.",
  },
  {
    q: "Does this calculator discount future rent?",
    a: "No. It is a simple average that treats a dollar in year five the same as a dollar today. A broker or accountant can run a present value comparison if you need one.",
  },
];

const example = [
  ["Starting rent", "$30.00", "$27.00"],
  ["Free rent", "6 months", "2 months"],
  ["Improvement allowance", "$20.00", "$5.00"],
  ["Average base rent", "$31.85", "$28.67"],
  ["Net effective rent", "$24.85", "$26.77"],
  ["With $9.00 NNN charges", "$33.85", "$35.77"],
];

export default function NetEffectiveRentCalculatorPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="border-b border-gray-100 bg-gray-50/60">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">Net Effective Rent Calculator</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            See what a commercial lease really costs after free rent, allowances and yearly increases. Compare two offers side
            by side. It runs in your browser: nothing you type is sent or stored.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <NetEffectiveRentCalculator />

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">How to calculate net effective rent</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-600">
            <li>Add up the base rent for the whole term, including the yearly increases.</li>
            <li>Subtract the rent you skip during the free months.</li>
            <li>Subtract the improvement allowance and any other one-time money from the landlord.</li>
            <li>Divide by the square feet, then by the number of years in the lease.</li>
          </ol>
          <p className="mt-4 text-gray-600">
            This follows the method <a href="https://help.compstak.com/how-is-effective-rent-calculated-1" className={a} target="_blank" rel="noopener noreferrer">described by CompStak</a>,
            a commercial lease data company. The calculator assumes that rent rises once every 12 months, that the free months
            come first and that free rent covers base rent only.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Example: when the higher rent is the better deal</h2>
          <p className="mt-3 text-gray-600">
            These two fictional offers are both for 3,000 square feet over five years, with a 3% increase each year. They are not
            market rates. Dollar amounts are per square foot.
          </p>
          <table className="mt-4 w-full text-left text-sm text-gray-700">
            <thead>
              <tr className="border-b border-gray-200 text-gray-500">
                <th scope="col" className="py-2 pr-3 font-medium">Term</th>
                <th scope="col" className="py-2 pr-3 text-right font-medium">Offer A</th>
                <th scope="col" className="py-2 text-right font-medium">Offer B</th>
              </tr>
            </thead>
            <tbody>
              {example.map(([label, x, y]) => (
                <tr key={label} className={`border-b border-gray-100 ${label === "Net effective rent" ? "font-semibold text-gray-900" : ""}`}>
                  <th scope="row" className="py-2 pr-3 font-medium">{label}</th>
                  <td className="py-2 pr-3 text-right">{x}</td>
                  <td className="py-2 text-right">{y}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-gray-600">
            Offer A asks for $3 more a square foot, but it costs $1.92 less once the free rent and allowance are counted. On 3,000
            square feet, that is about $5,700 a year.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">What net effective rent does not tell you</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
            <li><strong>Your monthly bill.</strong> You pay the rent in the lease. After the free months end, Offer A above costs $7,500 a month before NNN charges, not the $6,213.70 average.</li>
            <li><strong>Whether you need the allowance.</strong> Improvement money helps only if you planned to spend it on the space. If you do not need the work, look at the rate after free rent instead.</li>
            <li><strong>Your rent at renewal.</strong> Renewal rent may start from the last year&apos;s rate, which is higher than the average.</li>
            <li><strong>What NNN charges will do.</strong> Taxes, insurance and CAM can rise every year. The calculator keeps them flat.</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Check the free rent and allowance wording</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
            <li>Do you still pay NNN charges during the free months?</li>
            <li>Are the free months at the start, or spread over the lease?</li>
            <li>Do you have to pay back free rent if you default or leave early?</li>
            <li>What can the allowance be spent on, and is there a deadline to claim it?</li>
            <li>Is unused allowance money lost, or taken off the rent?</li>
            <li>Is there a management fee on the improvement work?</li>
          </ul>
          <p className="mt-4 text-gray-600">
            NNN charges can change the ranking of two offers. Use the <Link href="/nnn-lease-calculator" className={a}>triple net lease calculator</Link> to
            work them out, and read about the <Link href="/resources/hidden-costs-in-nnn-leases" className={a}>costs tenants often miss in NNN leases</Link>.
            If an offer limits yearly increases in shared costs, see <Link href="/resources/cam-cap-commercial-lease" className={a}>how CAM caps work</Link>.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-gray-900">Already signed a lease?</h2>
          <p className="mt-2 text-gray-700">
            The rent is set, but the yearly CAM statement is worth checking. LeaseGuard compares that statement with your lease and
            points out charges to ask about. The preview is free; the full report is a one-time $49 for one year or $149 for two
            to five years.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <Link href="/upload" className="inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500">
              Upload your lease and statement
            </Link>
            <Link href="/sample-cam-audit-report" className={a}>See a sample report</Link>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Questions</h2>
          <dl className="mt-4 space-y-5">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-gray-900">{f.q}</dt>
                <dd className="mt-1 text-gray-600">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <p className="mt-10 text-sm text-gray-500">
          This calculator gives an estimate from the numbers you enter. It is not legal, tax or accounting advice.
        </p>
      </div>
    </main>
  );
}
