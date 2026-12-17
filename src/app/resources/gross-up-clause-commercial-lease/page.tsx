import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout } from "@/components/ArticleLayout";

export const metadata: Metadata = {
  alternates: { canonical: "/resources/gross-up-clause-commercial-lease" },
  title: "Gross-Up Clauses in Commercial Leases | LeaseGuard",
  description:
    "How a gross-up clause adjusts variable operating expenses for occupancy, why it matters in base year leases, and what to check. Fictional examples.",
};

const a = "text-blue-600 hover:underline";

export default function GrossUpClausePage() {
  return (
    <ArticleLayout
      title="Gross-Up Clauses in Commercial Leases Explained"
      publishedDate="December 17, 2026"
      modifiedDate="December 17, 2026"
      readTime="8 min read"
      description="How a gross-up clause adjusts variable operating expenses for occupancy, and what tenants should check."
    >
      <p>
        A gross-up clause tells the landlord to restate some operating expenses as if the building were more fully
        occupied than it was. It sounds like a way to raise costs, but it often exists to keep comparisons between years
        fair. Whether it helps or costs you depends on your lease type and how the clause is applied. This guide explains
        how gross-ups work. It describes common practice, not the terms of your lease; your lease controls.
      </p>

      <h2>The problem a gross-up solves</h2>
      <p>
        Some costs rise and fall with how many tenants are in the building: janitorial service, trash removal, some
        utilities, and management fees based on collections. These are <strong>variable</strong> expenses. Others, like
        property taxes and insurance, stay roughly the same whether the building is half empty or full. These are{" "}
        <strong>fixed</strong> expenses.
      </p>
      <p>
        When occupancy changes, variable expenses change with it. If your rent adjusts based on how expenses change from
        one year to the next, a rise in occupancy alone can look like a rise in costs. A gross-up removes that effect by
        restating variable expenses at a set occupancy level in every year.
      </p>

      <h2>A fictional example in a base year lease</h2>
      <p>
        <em>Fictional example.</em> A tenant with a 10% share pays its share of operating expenses above a base year.
      </p>
      <ul>
        <li>In the base year the building was 60% occupied, and variable expenses were $120,000.</li>
        <li>Three years later the building is 95% occupied, and variable expenses are $190,000.</li>
        <li>
          <strong>Without a gross-up:</strong> the increase is $190,000 - $120,000 = $70,000. The tenant pays 10%, or
          $7,000, even though the cost per occupied square foot did not change.
        </li>
        <li>
          <strong>With a gross-up to 95%:</strong> using a simple proportional method, the base year is restated as
          $120,000 x 95 / 60 = $190,000. The later year is already at 95%. The increase is $0, so the tenant pays nothing
          for variable expenses.
        </li>
      </ul>
      <p>
        In this case the gross-up protects the tenant. It works the other way if the base year was grossed up but a later
        year was not, or if the base year was grossed up to a lower level than a later year. This is why the{" "}
        <Link href="/resources/base-year-and-expense-stop" className={a}>
          base year
        </Link>{" "}
        and the gross-up should be read together.
      </p>
      <p>
        The proportional method above assumes every dollar of a variable expense scales with occupancy. In practice part
        of a &quot;variable&quot; cost may be fixed, and leases may describe a different method. Ask how the figure was
        calculated rather than assuming the simple formula was used.
      </p>

      <h2>Gross-ups in triple net leases</h2>
      <p>
        In a triple net lease where your share is based on the whole building&apos;s rentable area, a gross-up is less
        common, because vacant space is already counted in the denominator and the landlord bears that share. A gross-up
        becomes relevant when the share is based on <strong>occupied</strong> area, or when the lease uses gross-up
        language to set how variable costs are spread. In either case, one question matters most: could the landlord
        collect more than the actual cost from all tenants combined? Many leases say it cannot. Our guide on how to{" "}
        <Link href="/resources/check-your-pro-rata-share" className={a}>
          check your pro-rata share
        </Link>{" "}
        covers the denominator.
      </p>

      <h2>What to check in the clause</h2>
      <ul>
        <li><strong>The occupancy level.</strong> Is it 95%, 100%, or another figure, and is it the same for every year?</li>
        <li><strong>Which expenses are grossed up.</strong> Usually only variable expenses. Taxes and insurance normally should not be. If the lease lists them, compare with the statement.</li>
        <li><strong>Which years are grossed up.</strong> In a base year lease, the base year and each comparison year should normally be treated the same way.</li>
        <li><strong>Whether the gross-up is required or optional.</strong> &quot;Shall&quot; and &quot;may&quot; read differently. An optional gross-up used in some years and not others can change the result.</li>
        <li><strong>A limit on total recovery.</strong> Look for wording that the landlord may not collect more than 100% of actual expenses.</li>
        <li><strong>How it interacts with a cap.</strong> If your lease caps{" "}
          <Link href="/resources/controllable-vs-non-controllable-cam" className={a}>
            controllable expenses
          </Link>
          , ask whether the cap applies before or after the gross-up.
        </li>
      </ul>

      <h2>How to check your statement</h2>
      <ol>
        <li>Find the gross-up clause and note the occupancy level, the expenses covered and the years it applies to.</li>
        <li>Find the building&apos;s actual occupancy for each year on the statement. If it is not shown, ask for it.</li>
        <li>Ask which lines were grossed up, by how much, and by what method.</li>
        <li>In a base year lease, confirm the base year was restated on the same basis as the current year.</li>
        <li>Write down any difference as a question for the landlord, with the lease page and the statement line.</li>
      </ol>

      <h2>What a difference does and does not mean</h2>
      <p>
        A gross-up you cannot reproduce is a question, not a finding. Statements often leave out the occupancy figures and
        the method, so the first step is usually asking for them in writing. Time limits for raising questions depend on
        your lease and local law, so check them first.
      </p>
      <p>
        LeaseGuard looks for signs that a variable expense may not have been adjusted as the lease requires, and shows the
        lease and statement pages it relied on. Where the documents do not include occupancy figures, it says so rather
        than guessing. Start with a{" "}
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
