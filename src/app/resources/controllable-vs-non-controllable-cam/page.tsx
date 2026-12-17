import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/controllable-vs-non-controllable-cam" },
  title: "Controllable vs Non-Controllable CAM | LeaseGuard",
  description:
    "What controllable and non-controllable CAM expenses are, why the split decides what a CAM cap limits, and how to check it on your statement. Fictional examples.",
};

const a = "text-blue-600 hover:underline";

export default function ControllableVsNonControllableCamPage() {
  return (
    <ArticleLayout
      title="Controllable vs Non-Controllable CAM Expenses"
      publishedDate="December 17, 2026"
      modifiedDate="December 17, 2026"
      readTime="7 min read"
      description="What controllable and non-controllable CAM expenses are, and why the split matters for a CAM cap."
    >
      <p>
        Many commercial leases cap how fast CAM charges can grow, but the cap often applies only to part of the bill. The
        part it covers is usually called <strong>controllable</strong> expenses. Everything else is
        <strong> non-controllable</strong> (sometimes &quot;uncontrollable&quot;) and passes through without a limit. Which
        bucket an expense lands in can matter as much as the cap percentage itself. This guide explains the split and how
        to check it. It describes common practice, not the terms of your lease; your lease controls.
      </p>

      <h2>What the two terms usually mean</h2>
      <p>
        <strong>Controllable expenses</strong> are costs the landlord can influence through its own choices: which vendor
        to hire, how often to clean, what to pay for management. Examples often include janitorial service, landscaping,
        common area repairs, security staffing and the management fee.
      </p>
      <p>
        <strong>Non-controllable expenses</strong> are costs set mostly by outside forces. Leases commonly list property
        taxes, building insurance and utility rates here, and sometimes snow removal, costs required by new laws, or union
        wage increases.
      </p>
      <p>
        Those lists are only typical. There is no standard definition that applies to every lease. An expense is
        controllable or not because your lease says so, not because of its name or what seems reasonable.
      </p>

      <h2>Why the split matters</h2>
      <p>
        If your lease caps controllable expenses at a set percentage per year, then every dollar classed as
        non-controllable sits outside the cap. Moving an item from one bucket to the other changes what you pay even when
        the cap is applied correctly. Our guide to{" "}
        <Link href="/resources/cam-cap-commercial-lease" className={a}>
          CAM caps in commercial leases
        </Link>{" "}
        covers how caps are measured (cumulative, non-cumulative, compounding) once you know what they cover.
      </p>

      <h2>A fictional example</h2>
      <p>
        <em>Fictional example.</em> A tenant has an 8% share and a non-cumulative 5% cap on controllable expenses. Last
        year, controllable expenses were $200,000, so this year the capped amount is $210,000.
      </p>
      <ul>
        <li>This year the landlord spent $215,000 on regular controllable items and $15,000 on snow removal after a heavy winter.</li>
        <li>
          <strong>Reading A:</strong> the lease lists snow removal as controllable. Controllable expenses are $230,000,
          capped at $210,000. The tenant&apos;s share is 8% x $210,000 = $16,800.
        </li>
        <li>
          <strong>Reading B:</strong> the statement puts snow removal under non-controllable. Controllable expenses are
          $215,000, capped at $210,000, plus $15,000 of snow removal outside the cap, for $225,000. The tenant&apos;s share
          is 8% x $225,000 = $18,000.
        </li>
      </ul>
      <p>
        The $1,200 difference comes only from where one line was placed. Neither reading is right in general. The lease
        wording decides which one applies.
      </p>

      <h2>Where classification questions come up</h2>
      <ul>
        <li><strong>Weather-related costs</strong> such as snow and ice removal, which some leases treat as non-controllable and others do not.</li>
        <li><strong>Utilities</strong>, where the rate may be outside the landlord&apos;s control but the amount used may not be.</li>
        <li><strong>Insurance</strong>, where the premium is often non-controllable but the deductible paid after a claim may be treated differently.</li>
        <li><strong>Costs required by a new law</strong>, which some leases exclude from the cap and others exclude from CAM altogether.</li>
        <li><strong>The management fee</strong>, which may be controllable, or may be calculated on a total that includes non-controllable items. See{" "}
          <Link href="/resources/management-fees-and-cam-caps" className={a}>
            management fees and CAM caps
          </Link>
          .
        </li>
        <li><strong>New categories</strong> that appear on a statement for the first time and are not named in the lease at all.</li>
      </ul>

      <h2>How to check your statement</h2>
      <ol>
        <li>Find the cap clause in your lease. Note the percentage, whether it is cumulative, and the exact wording of what it covers.</li>
        <li>Find any list of excluded or non-controllable items. Some leases list what is controllable; others list only the exceptions.</li>
        <li>Mark each line on the reconciliation statement as capped or not capped, based on the lease, not the statement&apos;s headings.</li>
        <li>Total the capped lines and apply the cap. Compare with the statement.</li>
        <li>Write down any line you would classify differently, with the lease page and the statement line, as a question for the landlord.</li>
      </ol>
      <p>
        The{" "}
        <Link href="/cam-cap-calculator" className={a}>
          CAM cap calculator
        </Link>{" "}
        applies a cumulative or non-cumulative cap year by year and shows each formula, so you can test both readings.
      </p>

      <h2>Two related terms</h2>
      <p>
        If your lease adjusts variable costs for occupancy, the split also affects the{" "}
        <Link href="/resources/gross-up-clause-commercial-lease" className={a}>
          gross-up clause
        </Link>
        , because gross-ups usually apply only to costs that change with occupancy. And if your lease uses a base year or
        expense stop instead of a cap, read{" "}
        <Link href="/resources/base-year-and-expense-stop" className={a}>
          base year and expense stop leases explained
        </Link>
        .
      </p>

      <h2>What a difference does and does not mean</h2>
      <p>
        A line you would classify differently is a question, not a finding. The landlord may rely on wording you have not
        seen, such as an amendment. Ask for the basis in writing. Time limits for raising questions depend on your lease
        and local law, so check them first.
      </p>
      <p>
        LeaseGuard reads your lease and statements, shows the cap terms it finds with their source pages, and flags
        potential CAM cap discrepancies for you to review. Start with a{" "}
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
