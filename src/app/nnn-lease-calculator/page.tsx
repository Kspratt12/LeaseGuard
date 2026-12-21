import type { Metadata } from "next";
import Link from "next/link";
import { NnnCalculator } from "@/components/nnn-calculator";

export const metadata: Metadata = {
  alternates: { canonical: "/nnn-lease-calculator" },
  title: "Triple Net Lease Calculator (NNN Rent) | LeaseGuard",
  description:
    "Free triple net lease calculator. Enter square feet, base rent, taxes, insurance and CAM to see NNN rent per month and per year, with the formula and an example.",
};

const a = "text-blue-700 underline";

const faqs = [
  {
    q: "How do you calculate a triple net lease?",
    a: "Add the base rent per square foot to the NNN charges per square foot (property taxes, insurance and CAM), multiply by your square feet for the yearly cost, then divide by 12 for the monthly cost.",
  },
  {
    q: "How do you calculate NNN per square foot?",
    a: "Add up the building's property taxes, insurance and common area maintenance for the year, then divide by the building's rentable square feet. If the lease gives you a pro-rata percentage instead, multiply the building total by that percentage and divide by your own square feet.",
  },
  {
    q: "What does $24 NNN mean?",
    a: "It normally means a base rent of $24 per square foot per year, with property taxes, insurance and CAM charged on top. Ask for the current NNN estimate per square foot before you compare spaces. Some markets quote rent per month, so check which one is used.",
  },
  {
    q: "Are NNN charges the same as CAM charges?",
    a: "No. CAM is one of the three nets. NNN charges are property taxes, insurance and CAM together, although some statements group all three under a CAM heading.",
  },
  {
    q: "Can NNN charges change during the lease?",
    a: "Usually yes. Most leases bill an estimate each month and then reconcile it against actual costs after the year ends, which can leave a balance due or a credit. Some leases limit how much certain costs can rise each year.",
  },
  {
    q: "What is not included in this calculator?",
    a: "Utilities, janitorial, repairs you pay directly, percentage rent, sales tax on rent, deposits, free rent and yearly rent increases. Check your lease for each of these.",
  },
];

export default function NnnLeaseCalculatorPage() {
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
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">Triple Net Lease Calculator</h1>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">
            See what a triple net (NNN) lease costs per month and per year once property taxes, insurance and common area
            maintenance are added to the base rent. It runs in your browser: nothing you type is sent or stored.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        <NnnCalculator />

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-900">How to calculate NNN rent</h2>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-gray-600">
            <li>Add the three nets per square foot: NNN rate = property taxes + insurance + CAM.</li>
            <li>Add the base rent per square foot: total rate = base rent + NNN rate.</li>
            <li>Multiply by your square feet for the yearly cost: yearly cost = total rate x square feet.</li>
            <li>Divide by 12 for the monthly cost.</li>
          </ol>
          <p className="mt-4 text-gray-600">
            Commercial rent is usually quoted per square foot per year. If yours is quoted per month, multiply it by 12 first
            or choose Month in the calculator.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Worked example: 2,000 square feet at $24 NNN</h2>
          <p className="mt-3 text-gray-600">These numbers are made up to show the arithmetic. They are not market rates.</p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-700">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500">
                  <th scope="col" className="py-2 pr-3 font-medium">Cost</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Per sq ft / year</th>
                  <th scope="col" className="py-2 pr-3 font-medium">Per year</th>
                  <th scope="col" className="py-2 font-medium">Per month</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100"><td className="py-2 pr-3">Base rent</td><td className="py-2 pr-3">$24.00</td><td className="py-2 pr-3">$48,000</td><td className="py-2">$4,000.00</td></tr>
                <tr className="border-b border-gray-100"><td className="py-2 pr-3">Property taxes</td><td className="py-2 pr-3">$3.50</td><td className="py-2 pr-3">$7,000</td><td className="py-2">$583.33</td></tr>
                <tr className="border-b border-gray-100"><td className="py-2 pr-3">Insurance</td><td className="py-2 pr-3">$0.75</td><td className="py-2 pr-3">$1,500</td><td className="py-2">$125.00</td></tr>
                <tr className="border-b border-gray-100"><td className="py-2 pr-3">CAM</td><td className="py-2 pr-3">$4.25</td><td className="py-2 pr-3">$8,500</td><td className="py-2">$708.33</td></tr>
                <tr className="font-semibold text-gray-900"><td className="py-2 pr-3">Total</td><td className="py-2 pr-3">$32.50</td><td className="py-2 pr-3">$65,000</td><td className="py-2">$5,416.67</td></tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-gray-600">
            The advertised rate was $24, but the cost is $32.50 a square foot. That gap is why two spaces with the same base
            rent can cost very different amounts.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">How to work out NNN charges from the building&apos;s costs</h2>
          <p className="mt-3 text-gray-600">
            If the landlord gives you yearly totals instead of a rate, use your pro-rata share: your square feet divided by the
            building&apos;s rentable square feet. A 2,000 square foot space in a 25,000 square foot building has an 8% share. If
            the building&apos;s taxes, insurance and CAM add up to $212,500, your share is $17,000 a year, or $8.50 per square foot.
            Leases define the building area differently, so <Link href="/resources/check-your-pro-rata-share" className={a}>check how your share was worked out</Link>.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">What each net covers</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
            <li><strong>Property taxes:</strong> your share of the real estate taxes on the building and land.</li>
            <li><strong>Insurance:</strong> your share of the landlord&apos;s property insurance. Your own business insurance is separate.</li>
            <li><strong>CAM:</strong> shared costs such as parking lot upkeep, landscaping, lighting, snow removal and often a management fee.</li>
          </ul>
          <p className="mt-4 text-gray-600">
            The lease decides what belongs in each one. See <Link href="/resources/triple-net-lease-expenses" className={a}>which expenses a triple net lease covers</Link> and
            the <Link href="/resources/hidden-costs-in-nnn-leases" className={a}>costs tenants often miss in NNN leases</Link>.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-semibold text-gray-900">Questions to ask before you sign</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-600">
            <li>What were the actual NNN charges per square foot in each of the last three years?</li>
            <li>Is the current figure an estimate, and when is it reconciled?</li>
            <li>Is there a cap on yearly increases, and which costs does it cover?</li>
            <li>Is there a management or admin fee, and what is it a percentage of?</li>
            <li>Who pays for roof, structure and HVAC replacement?</li>
            <li>Does the lease let you review the landlord&apos;s records?</li>
          </ul>
          <p className="mt-4 text-gray-600">
            Were you offered free rent or an improvement allowance? The <Link href="/net-effective-rent-calculator" className={a}>net effective rent calculator</Link> shows
            what the offer costs once those are counted.
          </p>
        </section>

        <section className="mt-10 rounded-2xl border border-blue-100 bg-blue-50/60 p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-gray-900">Already paying NNN charges?</h2>
          <p className="mt-2 text-gray-700">
            When the yearly statement arrives, use the <Link href="/cam-calculator" className={a}>CAM reconciliation calculator</Link> to
            check its arithmetic. To compare the statement with the lease itself, upload both to LeaseGuard. The preview is free;
            the full report is a one-time $49 for one year or $149 for two to five years.
          </p>
          <Link href="/upload" className="mt-4 inline-flex items-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-500">
            Upload your lease and statement
          </Link>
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
