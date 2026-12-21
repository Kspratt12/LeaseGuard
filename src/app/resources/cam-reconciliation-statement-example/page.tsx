import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/cam-reconciliation-statement-example" },
  title: "CAM Reconciliation Example: Sample Statement | LeaseGuard",
  description:
    "A sample CAM reconciliation with fictional numbers: every expense line, the tenant share, the payments and the balance, and how to check each part.",
  keywords: [
    "CAM reconciliation statement example",
    "CAM reconciliation sample",
    "how to read CAM reconciliation",
    "CAM statement explained",
    "annual reconciliation statement",
    "operating expense reconciliation",
    "commercial lease reconciliation",
    "CAM charges breakdown",
  ],
};

/** Fictional numbers for a 60,000 sq ft center and a 3,000 sq ft tenant. */
const EXPENSES: [string, number][] = [
  ["Landscaping and grounds", 42000],
  ["Parking lot maintenance", 28500],
  ["Snow and ice removal", 15200],
  ["Janitorial (common areas)", 36800],
  ["Trash removal", 18400],
  ["Security", 24000],
  ["Common area utilities", 31600],
  ["Repairs and maintenance", 22300],
  ["Property management fee", 14600],
  ["Insurance", 38000],
  ["Property taxes", 92000],
];
const TOTAL = EXPENSES.reduce((sum, [, amount]) => sum + amount, 0);
const money = (n: number) => "$" + n.toLocaleString("en-US");

export default function CamReconciliationStatementExample() {
  return (
    <ArticleLayout
      title="CAM Reconciliation Example: A Sample Statement, Line by Line"
      publishedDate="March 14, 2026"
      modifiedDate="December 21, 2026"
      readTime="11 min read"
      description="A sample CAM reconciliation with fictional numbers: every expense line, the tenant share, the payments and the balance, and how to check each part."
    >
      <p>
        A{" "}
        <Link
          href="/resources/cam-reconciliation-guide"
          className="text-blue-600 hover:underline"
        >
          CAM reconciliation statement
        </Link>{" "}
        is the annual document your landlord sends showing actual common area
        maintenance costs compared to the monthly estimates you paid during the
        year. For many commercial tenants, retail operators, franchise owners,
        medical practices, and small businesses, this statement is the only
        window into how their{" "}
        <Link
          href="/resources/cam-charges-explained"
          className="text-blue-600 hover:underline"
        >
          CAM charges
        </Link>{" "}
        are being calculated.
      </p>
      <p>
        This article walks through a practical example of a CAM reconciliation
        statement, section by section, so you know exactly what to look for and
        where errors commonly hide.
      </p>

      <h2>What a CAM Reconciliation Statement Includes</h2>
      <p>
        While formats vary by landlord and property management company, most
        reconciliation statements contain the same core sections:
      </p>
      <ol>
        <li>Property and tenant identification</li>
        <li>Summary of total operating expenses by category</li>
        <li>Your proportionate share calculation</li>
        <li>Your share of each expense category</li>
        <li>Total estimated payments made during the year</li>
        <li>Net amount due (or credit owed)</li>
      </ol>

      <h2>Sample CAM Reconciliation, Line by Line</h2>
      <p>
        Below is a simplified example of what a reconciliation statement might
        look like for a tenant leasing 3,000 square feet in a 60,000-square-foot
        retail center. The tenant&apos;s proportionate share is 5.00%.
      </p>

      <h3>Section 1: Property and Tenant Information</h3>
      <p>
        The top of the statement identifies the property, the tenant, the
        suite number, the lease square footage, and the reconciliation period
        (typically January 1 through December 31). Verify that your suite
        number and square footage match your lease. Errors here affect every
        calculation that follows.
      </p>

      <h3>Section 2: Total Property Operating Expenses</h3>
      <p>
        This section lists every expense category and the total amount spent on
        the entire property. A typical breakdown might include:
      </p>
      <div className="mb-6 overflow-x-auto">
        <table className="w-full border-collapse text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-50 text-gray-900">
              <th scope="col" className="border border-gray-200 px-3 py-2 text-left font-semibold">Expense</th>
              <th scope="col" className="border border-gray-200 px-3 py-2 text-right font-semibold">Property total</th>
              <th scope="col" className="border border-gray-200 px-3 py-2 text-right font-semibold">Tenant share (5%)</th>
            </tr>
          </thead>
          <tbody>
            {EXPENSES.map(([name, total]) => (
              <tr key={name}>
                <td className="border border-gray-200 px-3 py-2">{name}</td>
                <td className="border border-gray-200 px-3 py-2 text-right tabular-nums">{money(total)}</td>
                <td className="border border-gray-200 px-3 py-2 text-right tabular-nums">{money(total * 0.05)}</td>
              </tr>
            ))}
            <tr className="bg-blue-50 font-semibold text-gray-900">
              <td className="border border-gray-200 px-3 py-2">Total operating expenses</td>
              <td className="border border-gray-200 px-3 py-2 text-right tabular-nums">{money(TOTAL)}</td>
              <td className="border border-gray-200 px-3 py-2 text-right tabular-nums">{money(TOTAL * 0.05)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        To run the same layout with your own numbers, download the free{" "}
        <Link href="/resources/cam-reconciliation-template" className="text-blue-600 hover:underline">
          CAM reconciliation template for Excel
        </Link>
        .
      </p>
      <h3>Section 3: Your Proportionate Share</h3>
      <p>
        The statement applies your proportionate share percentage to each
        expense total. At 5.00%, your share of the $363,400 total would be
        $18,170.
      </p>
      <p>
        This is where you should verify two things: (1) your square footage is
        correct, and (2) the total building area used in the denominator hasn&apos;t
        changed without lease authorization. Even a small error, 3,000 sq ft
        recorded as 3,200 sq ft, for example, inflates every expense on the
        statement.
      </p>

      <h3>Section 4: Estimated Payments and True-Up</h3>
      <p>
        The final section compares your actual share to what you already paid in
        monthly estimates:
      </p>
      <ul>
        <li><strong>Your share of actual expenses:</strong> $18,170</li>
        <li><strong>Total estimated payments (12 months × $1,450):</strong> $17,400</li>
        <li><strong>Amount due from tenant:</strong> $770</li>
      </ul>
      <p>
        In this example, the tenant underpaid by $770 during the year and owes
        an additional payment. If the estimates had exceeded actuals, the tenant
        would receive a credit.
      </p>

      <h2>Red Flags to Watch For</h2>
      <p>
        When reviewing your reconciliation statement, pay close attention to
        these common issues:
      </p>

      <h3>Large Year-Over-Year Increases</h3>
      <p>
        Compare this year&apos;s statement to last year&apos;s. A large jump in a single expense category (10% or more is a common rule of thumb, not a lease or legal standard) is a reasonable prompt to ask the landlord for
        an explanation and supporting invoices. Sudden jumps in &quot;repairs and
        maintenance&quot; may indicate that{" "}
        <Link
          href="/resources/common-cam-overcharges"
          className="text-blue-600 hover:underline"
        >
          capital expenditures are being classified as operating expenses
        </Link>.
      </p>

      <h3>New Line Items</h3>
      <p>
        If a new expense category appears that wasn&apos;t on prior
        reconciliations, review your lease to confirm it is a permitted
        pass-through. Landlords occasionally add charges that may not be
        authorized under the original lease terms.
      </p>

      <h3>Management Fee Percentage</h3>
      <p>
        Verify that the management fee is calculated at the percentage specified
        in your lease. A management fee listed as a flat dollar amount (rather
        than a percentage of operating expenses) should be checked against your
        lease language.
      </p>

      <h3>Gross-Up Adjustment Not Matching the Lease</h3>
      <p>
        Some leases let the landlord adjust certain variable expenses, such as janitorial or utilities, to a stated occupancy
        level when the building is partly vacant. Where your lease authorizes a gross-up, check that the specified occupancy level and eligible variable expenses were used. A missing or different adjustment is not automatically an overcharge. The lease decides whether a gross-up applies, which expenses
        qualify and what occupancy level is used.
      </p>

      <h3>CAM Cap Not Applied</h3>
      <p>
        If your lease includes a{" "}
        <Link
          href="/resources/cam-cap-commercial-lease"
          className="text-blue-600 hover:underline"
        >
          CAM cap
        </Link>, verify that the total controllable expenses on your statement do
        not exceed the capped amount. A cap that is applied incorrectly is easy to miss.
      </p>

      <h2>How to Request Supporting Documentation</h2>
      <p>
        If anything on the reconciliation looks questionable, your lease may
        give you the right to request supporting documentation. Check its audit
        or records provision. Here is how to approach it:
      </p>
      <ol>
        <li>
          <strong>Identify the specific charges</strong> you want to verify,
          don&apos;t request &quot;everything.&quot; Targeted requests get
          faster responses.
        </li>
        <li>
          <strong>Send a written request</strong> referencing your lease&apos;s
          audit provision and specifying the expense categories and supporting
          documents you need (invoices, contracts, vendor agreements).
        </li>
        <li>
          <strong>Note your deadline.</strong> Many leases set a time limit for requesting an audit after you receive the reconciliation. Check the limit in your lease, because missing it may limit your ability to dispute that year.
        </li>
      </ol>
      <p>
        For a complete walkthrough of how to audit your charges, see our{" "}
        <Link
          href="/resources/how-to-audit-cam-charges"
          className="text-blue-600 hover:underline"
        >
          step-by-step CAM audit guide
        </Link>.
      </p>

      <h2>How LeaseGuard Helps</h2>
      <p>
        Instead of manually reviewing each line item against your lease,
        LeaseGuard automates the comparison. Upload your lease agreement and
        reconciliation statement, and the platform flags potential
        discrepancies for your review, including statement lines that may fall
        under a lease exclusion or look like capital items, a proportionate
        share or management fee percentage that differs from the lease, and,
        when prior-year figures are available, a year-over-year change above a
        cap. The analysis gives you a clear starting point for any follow-up
        with your landlord.
      </p>

      <h2>Key Takeaways</h2>
      <ul>
        <li>Always verify your square footage and proportionate share at the top of the statement</li>
        <li>Compare every reconciliation to the prior year: look for spikes and new line items</li>
        <li>Check that excluded expenses under your lease are not appearing on the statement</li>
        <li>Confirm the management fee percentage matches your lease terms</li>
        <li>Request supporting invoices for any charges that seem unusual or unexplained</li>
        <li>Exercise your audit rights within the deadline your lease specifies</li>
      </ul>
    </ArticleLayout>
  );
}
