import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/base-year-and-expense-stop" },
  title: "Base Year and Expense Stop Leases Explained | LeaseGuard",
  description:
    "How base year and expense stop leases pass operating expense increases to tenants, with worked fictional examples and what to check on your statement.",
};

const a = "text-blue-600 hover:underline";

export default function BaseYearAndExpenseStopPage() {
  return (
    <ArticleLayout
      title="Base Year and Expense Stop Leases: How They Work"
      publishedDate="December 17, 2026"
      modifiedDate="December 17, 2026"
      readTime="8 min read"
      description="How base year and expense stop leases pass operating expense increases to tenants, and what to check."
    >
      <p>
        Not every commercial lease bills you a share of every operating expense dollar. Many office leases, and some
        modified gross retail leases, include a set amount of expenses in your rent and bill you only for increases above
        it. That set amount is either a <strong>base year</strong> or an <strong>expense stop</strong>. This guide explains
        both and what to check. It describes common practice, not the terms of your lease; your lease controls.
      </p>

      <h2>Base year</h2>
      <p>
        With a base year, the landlord&apos;s actual operating expenses in one named year become the baseline. In each later
        year you pay your share of the amount by which expenses exceed that baseline. If expenses go up, you pay part of
        the increase. If they stay flat, you pay nothing extra.
      </p>
      <p>
        <em>Fictional example.</em> A tenant leases 5,000 square feet. Operating expenses were $9.00 per square foot in the
        base year and $10.20 per square foot two years later. The increase is $1.20 per square foot, so the tenant pays
        $1.20 x 5,000 = $6,000 for that year on top of base rent.
      </p>

      <h2>Expense stop</h2>
      <p>
        An expense stop works the same way, except the baseline is a fixed dollar figure written into the lease, such as
        $9.50 per square foot, instead of a year&apos;s actual costs.
      </p>
      <p>
        <em>Fictional example.</em> Same tenant, same $10.20 per square foot of expenses, but with a $9.50 expense stop.
        The excess is $0.70 per square foot, so the tenant pays $0.70 x 5,000 = $3,500.
      </p>
      <p>
        An expense stop is easy to check because the baseline never changes. A base year depends on the landlord&apos;s
        records for that year, which is where most questions arise.
      </p>

      <h2>Why the base year matters so much</h2>
      <p>
        Every later bill is measured against the base year. A base year that is low for unusual reasons raises every
        future bill. Common reasons include:
      </p>
      <ul>
        <li><strong>Low occupancy.</strong> Variable costs were low because the building was partly empty. A{" "}
          <Link href="/resources/gross-up-clause-commercial-lease" className={a}>
            gross-up clause
          </Link>{" "}
          is meant to correct this, if the lease has one and it was applied to the base year.
        </li>
        <li><strong>Property tax changes.</strong> Taxes were low in the base year because of an abatement, a pending appeal or a reassessment that came later, such as after a sale.</li>
        <li><strong>A new building.</strong> Repairs were low because systems were under warranty.</li>
        <li><strong>A missing service.</strong> A cost that exists now, such as a security contract, did not exist in the base year, so all of it shows up as an increase.</li>
        <li><strong>A partial year.</strong> The base year was not a full year of operation.</li>
      </ul>
      <p>
        Some leases address these situations directly, for example by excluding tax abatements or by treating new
        services separately. Others say nothing. Read the definition of the base year and of operating expenses closely.
      </p>

      <h2>Other points to check</h2>
      <ul>
        <li><strong>Same definition in every year.</strong> The expenses counted in the base year and in later years should follow the same definition. A category added later can look like an increase that is only a change in what is counted.</li>
        <li><strong>Your share.</strong> The increase is multiplied by your share of the building. Confirm the square footage and denominator with the{" "}
          <Link href="/resources/check-your-pro-rata-share" className={a}>
            pro-rata share guide
          </Link>
          .
        </li>
        <li><strong>Separate base years.</strong> Some leases use one base year for taxes and another for other expenses, or a base year for taxes and an expense stop for the rest.</li>
        <li><strong>Years below the base.</strong> If expenses fall below the baseline, many leases give no credit, but check yours.</li>
        <li><strong>A cap on increases.</strong> Some leases also cap how much the excess can grow, often for{" "}
          <Link href="/resources/controllable-vs-non-controllable-cam" className={a}>
            controllable expenses
          </Link>{" "}
          only.
        </li>
        <li><strong>A reset after renewal.</strong> A renewal or amendment may set a new base year. Make sure the statement uses the current one.</li>
      </ul>

      <h2>How to check your statement</h2>
      <ol>
        <li>Find the base year or expense stop in your lease and any amendment, and note your square footage and share.</li>
        <li>Ask for the base year&apos;s operating expense statement if you do not have it. You need it to check any later year.</li>
        <li>Compare the categories in the base year with the current year. Note anything new or reclassified.</li>
        <li>Subtract the baseline from the current year&apos;s expenses, multiply by your share, and compare with the bill.</li>
        <li>Write down any difference as a question for the landlord, with the lease page and the statement line.</li>
      </ol>
      <p>
        The{" "}
        <Link href="/cam-cap-calculator" className={a}>
          CAM cap and base year calculator
        </Link>{" "}
        works out your share of the increase over a base year or expense stop year by year, and shows each formula.
      </p>

      <h2>What a difference does and does not mean</h2>
      <p>
        A bill you cannot reproduce is a question, not a finding. The landlord may be using a gross-up, an amendment or a
        definition you have not seen. Ask for the calculation in writing. Time limits for raising questions depend on your
        lease and local law, so check them first. When you are ready,{" "}
        <Link href="/resources/dispute-cam-charges" className={a}>
          how to dispute CAM charges
        </Link>{" "}
        explains how to put your questions in order.
      </p>
      <p>
        LeaseGuard reads your lease and statements, shows the base year or expense stop terms it finds with their source
        pages, and flags potential discrepancies for you to review. Start with a{" "}
        <Link href="/upload" className={a}>
          free preview
        </Link>
        .
      </p>
      <p>
        This guide is general information, not legal or accounting advice. For advice on your lease, consult a qualified
        commercial real estate attorney.
      </p>
    </ArticleLayout>
  );
}
