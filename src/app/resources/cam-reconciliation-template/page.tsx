import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/cam-reconciliation-template" },
  title: "CAM Reconciliation Template: Free Excel and PDF | LeaseGuard",
  description:
    "Free CAM reconciliation template for Excel, Google Sheets or print. It works out your share, compares it with the statement and includes a filled-in example.",
};

const DESCRIPTION = metadata.description as string;

const link = "text-blue-600 hover:underline";
const th = "border border-gray-200 bg-gray-50 px-3 py-2 text-left text-sm font-semibold text-gray-900";
const td = "border border-gray-200 px-3 py-2 text-sm text-gray-700";
const num = `${td} text-right tabular-nums`;

/** Fictional. The same numbers are on the Example tab of the spreadsheet (scripts/build-cam-template.mjs). */
const EXAMPLE_ROWS: [string, string, string, string, string][] = [
  ["Landscaping and grounds", "$42,000", "$2,100.00", "$2,100.00", "$0.00"],
  ["Parking lot maintenance", "$28,500", "$1,425.00", "$1,425.00", "$0.00"],
  ["Snow and ice removal", "$15,200", "$760.00", "$760.00", "$0.00"],
  ["Janitorial (common areas)", "$36,800", "$1,840.00", "$1,840.00", "$0.00"],
  ["Trash removal", "$18,400", "$920.00", "$920.00", "$0.00"],
  ["Security", "$24,000", "$1,200.00", "$1,200.00", "$0.00"],
  ["Common area utilities", "$31,600", "$1,580.00", "$1,580.00", "$0.00"],
  ["Repairs and maintenance ($6,000 not shared)", "$22,300", "$815.00", "$1,115.00", "$300.00"],
  ["Insurance", "$38,000", "$1,900.00", "$1,900.00", "$0.00"],
  ["Property taxes", "$92,000", "$4,600.00", "$4,600.00", "$0.00"],
  ["Management fee, 4%", "$13,712", "$685.60", "$697.60", "$12.00"],
];

const faqs = [
  {
    q: "Is there a free CAM reconciliation template in Excel?",
    a: "Yes. The Excel file on this page is free, with no email or account. Type your numbers in the yellow cells and it works out your share, the management fee and the balance. A second tab shows a filled-in example.",
  },
  {
    q: "Does the CAM reconciliation template work in Google Sheets?",
    a: "Yes. Upload the Excel file to Google Drive and open it with Google Sheets. The formulas are basic arithmetic, so they carry over.",
  },
  {
    q: "What should a CAM reconciliation include?",
    a: "The period covered, the total for each expense, the square footage or percentage used for your share, your share of each expense, any management fee, the estimated payments you made and the balance due or credit.",
  },
  {
    q: "Can a landlord use this template?",
    a: "It is laid out for a tenant checking a statement. A landlord or property manager with one tenant could adapt it, but a building with several tenants, caps or gross-ups needs a separate calculation for each lease.",
  },
  {
    q: "Does the template handle CAM caps or a base year?",
    a: "No. Those depend on how the lease is worded. Use the CAM cap and base-year calculator for that part, then come back to the balance.",
  },
];

function Downloads() {
  const files = [
    { href: "/downloads/cam-reconciliation-template.xlsx", name: "Download Excel", note: "Formulas included. Opens in Google Sheets too." },
    { href: "/downloads/cam-reconciliation-template.pdf", name: "Download PDF", note: "One page. Print it and fill it in by hand." },
  ];
  return (
    <div className="mx-auto grid max-w-3xl items-center gap-6 sm:grid-cols-[200px_1fr]">
      <a href="/downloads/cam-reconciliation-template.pdf" className="mx-auto block w-44 sm:w-full" aria-label="Open the printable CAM reconciliation template">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/templates/cam-reconciliation-template-preview.jpg"
          alt="The printable CAM reconciliation template: property and lease details, a table of expenses with your share and the statement amount, and a checklist"
          width={900}
          height={1165}
          className="h-auto w-full rounded border border-gray-200 bg-white shadow"
        />
      </a>
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Free CAM reconciliation template</h2>
        <p className="mt-1 text-gray-600">No email or account needed.</p>
        <div className="mt-4 flex flex-col gap-3">
          {files.map((f) => (
            <a key={f.href} href={f.href} download className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-500">
              <span className="block font-semibold">{f.name}</span>
              <span className="block text-sm text-blue-50">{f.note}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function CamReconciliationTemplate() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <ArticleLayout
      title="CAM Reconciliation Template (Free Excel and PDF)"
      publishedDate="December 21, 2026"
      modifiedDate="December 21, 2026"
      readTime="6 min read"
      description={DESCRIPTION}
      tool={<Downloads />}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <p>
        A CAM reconciliation template lines up three things: what the property spent on common area maintenance, your
        share of it, and what you already paid. This one is built for commercial tenants. Enter the numbers from your
        landlord&apos;s year-end statement and your lease, and it shows the balance you would expect and how far the
        statement is from it.
      </p>

      <h2>How to fill in the CAM reconciliation spreadsheet</h2>
      <ol>
        <li><strong>Square feet.</strong> Enter yours and the building&apos;s, using the definitions in your lease. If the lease states a percentage, enter that and the sheet uses it instead.</li>
        <li><strong>Property totals.</strong> Copy each expense from the statement: landscaping, snow removal, utilities, repairs, insurance, taxes and so on. Three rows are blank for anything else.</li>
        <li><strong>Costs your lease does not share.</strong> If part of a line is excluded, such as a capital project, put that amount in the third column.</li>
        <li><strong>Management fee.</strong> Enter the percentage from your lease. Leave it blank if the fee is already one of the expense lines, so it is not counted twice.</li>
        <li><strong>Your payments.</strong> Enter the monthly estimate you paid and the number of months.</li>
        <li><strong>The statement&apos;s own figures.</strong> Enter your share of each line and the final balance as the landlord shows them. The difference column does the comparison.</li>
      </ol>

      <h2>CAM reconciliation example, filled in</h2>
      <p>
        This example is fictional. A tenant leases 3,000 of 60,000 square feet, so the share is 5%. The lease excludes a
        $6,000 capital item that the landlord put under repairs.
      </p>
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {["Expense", "Property total", "Your share", "On the statement", "Difference"].map((h) => (
                <th key={h} scope="col" className={th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {EXAMPLE_ROWS.map(([name, ...cells]) => (
              <tr key={name}>
                <td className={td}>{name}</td>
                {cells.map((c, i) => <td key={i} className={num}>{c}</td>)}
              </tr>
            ))}
            <tr className="bg-blue-50 font-semibold">
              <td className={td}>Total</td>
              <td className={num}></td>
              <td className={num}>$17,825.60</td>
              <td className={num}>$18,137.60</td>
              <td className={num}>$312.00</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        The tenant paid $1,450 a month, or $17,400 for the year. By the sheet, the balance is $17,825.60 minus $17,400, or
        $425.60. The statement asks for $737.60. The $312 gap comes from the excluded item ($300) and the 4% fee charged on
        it ($12).
      </p>
      <p>
        That gap is a question to raise, not proof of a mistake. The landlord may point to a lease clause that allows the
        cost. For a plain walk-through of a statement, see this{" "}
        <Link href="/resources/cam-reconciliation-statement-example" className={link}>CAM reconciliation example, line by line</Link>.
      </p>

      <h2>What to check before you pay the balance</h2>
      <ul>
        <li><strong>The share.</strong> Compare the percentage with your lease. Here is <Link href="/resources/check-your-pro-rata-share" className={link}>how to check your pro-rata share</Link>.</li>
        <li><strong>Excluded costs.</strong> Look for lines your lease leaves out, such as <Link href="/resources/can-landlords-charge-capital-expenses" className={link}>capital expenses</Link>.</li>
        <li><strong>The fee.</strong> Check the percentage and what it is charged on. Some leases leave taxes and insurance out of the fee base. See <Link href="/resources/management-fees-and-cam-caps" className={link}>management fees and CAM caps</Link>.</li>
        <li><strong>The payments.</strong> Match the credit on the statement to what you actually paid.</li>
        <li><strong>The deadline.</strong> Many leases limit how long you have to question a statement. Find that date first.</li>
      </ul>

      <h2>What this template leaves out</h2>
      <p>
        It does not apply CAM caps, base years, expense stops or gross-ups, because each lease words them differently. Use
        the <Link href="/cam-cap-calculator" className={link}>CAM cap and base-year calculator</Link> for caps, and read{" "}
        <Link href="/resources/gross-up-clause-commercial-lease" className={link}>how a gross-up clause works</Link> if the
        building was partly empty.
      </p>
      <p>
        If you only want a quick check of the total, the{" "}
        <Link href="/cam-calculator" className={link}>CAM reconciliation calculator</Link> does the arithmetic in your
        browser.
      </p>

      <h2>If the numbers do not match</h2>
      <p>
        Write down each line that differs, the lease section you are relying on and the page of the statement. Then ask for
        an explanation and the invoices in writing. Our{" "}
        <Link href="/resources/commercial-lease-dispute-letter-template" className={link}>CAM dispute letter template</Link>{" "}
        is worded for that. A spreadsheet cannot read your lease, so if you are unsure which costs are allowed, a{" "}
        <Link href="/upload" className={link}>LeaseGuard audit</Link> compares the statement with the lease terms and shows
        the page for each item.
      </p>

      <h2>Questions about CAM reconciliation templates</h2>
      {faqs.map((f) => (
        <div key={f.q}>
          <h3 className="mb-2 mt-6 text-lg font-semibold text-gray-900">{f.q}</h3>
          <p className="text-gray-600">{f.a}</p>
        </div>
      ))}
    </ArticleLayout>
  );
}
