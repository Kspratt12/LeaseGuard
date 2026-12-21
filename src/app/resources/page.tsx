import Link from "next/link";
import type { Metadata } from "next";
import { BookOpen, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "/resources" },
  title: "CAM Audit and Commercial Lease Resources | LeaseGuard",
  description:
    "Educational guides to help commercial tenants understand CAM charges, reconciliation statements, and how to identify potential overcharges in their leases.",
  keywords: [
    "CAM charges",
    "CAM reconciliation",
    "commercial lease audit",
    "CAM overcharges",
    "common area maintenance",
    "commercial tenant resources",
    "triple net lease expenses",
    "commercial lease CAM charges",
  ],
};

const tools = [
  {
    href: "/cam-calculator",
    title: "CAM Reconciliation Calculator",
    description: "Free and private. Enter your expenses, share and payments to see the formula and compare with your statement.",
  },
  {
    href: "/nnn-lease-calculator",
    title: "Triple Net Lease Calculator",
    description: "Free and private. Add taxes, insurance and CAM to the base rent to see the real monthly and yearly cost.",
  },
  {
    href: "/net-effective-rent-calculator",
    title: "Net Effective Rent Calculator",
    description: "Free and private. Count free rent, allowances and yearly increases, and compare two lease offers.",
  },
];

const articles = [
  {
    slug: "cam-reconciliation-template",
    title: "CAM Reconciliation Template (Free Excel and PDF)",
    description:
      "A free spreadsheet that works out your share of the year's common area costs and compares it with the statement, with a filled-in example.",
  },
  {
    slug: "commercial-tenant-cam-audit-guide",
    href: "/commercial-tenant-cam-audit-guide",
    title: "The Commercial Tenant CAM Audit Guide",
    description:
      "A comprehensive guide covering what CAM audits are, why they matter, common overcharges, how reconciliation works, and how to perform an audit step by step.",
  },
  {
    slug: "cam-charges-explained",
    title: "What Are CAM Charges in Commercial Leases?",
    description:
      "Learn how common area maintenance charges work, what they typically cover, and what commercial tenants should watch for.",
  },
  {
    slug: "how-to-audit-cam-charges",
    title: "How to Audit Your CAM Charges",
    description:
      "A step-by-step guide for commercial tenants who want to review their CAM statements for accuracy and potential overcharges.",
  },
  {
    slug: "how-to-calculate-cam-charges",
    title: "How to Calculate CAM Charges",
    description:
      "A step-by-step walk through the expense pool, management fee, pro-rata share and estimated payments, with a worked fictional example.",
  },
  {
    slug: "management-fees-and-cam-caps",
    title: "Management Fees and CAM Caps",
    description:
      "What a management fee is based on, whether it counts toward a CAM cap, and how to check the fee on your statement.",
  },
  {
    slug: "controllable-vs-non-controllable-cam",
    title: "Controllable vs Non-Controllable CAM Expenses",
    description:
      "What the two categories usually mean, why the split decides what a CAM cap limits, and how to check each line on your statement.",
  },
  {
    slug: "gross-up-clause-commercial-lease",
    title: "Gross-Up Clauses in Commercial Leases",
    description:
      "How a gross-up restates variable expenses for occupancy, why it matters in base year leases, and what to check in the clause.",
  },
  {
    slug: "base-year-and-expense-stop",
    title: "Base Year and Expense Stop Leases",
    description:
      "How base year and expense stop leases bill tenants for increases, why a low base year raises every later bill, and what to check.",
  },
  {
    slug: "cam-reconciliation-guide",
    title: "CAM Reconciliation: What Tenants Need to Know",
    description:
      "Understand the annual CAM reconciliation process, how adjustments are calculated, and where discrepancies commonly arise.",
  },
  {
    slug: "cam-cap-commercial-lease",
    title: "CAM Caps in Commercial Leases Explained",
    description:
      "Learn what CAM caps are, how they protect tenants from runaway costs, and what to look for in your lease language.",
  },
  {
    slug: "common-cam-overcharges",
    title: "5 Common CAM Overcharges Tenants Miss",
    description:
      "Discover the most frequently overlooked CAM billing errors that cost commercial tenants thousands of dollars each year.",
  },
  {
    slug: "commercial-lease-audit-checklist",
    title: "Commercial Lease Audit Checklist",
    description:
      "A practical checklist for commercial tenants auditing their lease charges, covering CAM reconciliation, operating expenses, proportionate share, and lease compliance.",
  },
  {
    slug: "triple-net-lease-expenses",
    title: "Triple Net Lease Expenses Explained",
    description:
      "Understand the three expense categories in a triple net (NNN) lease: property taxes, insurance, and common area maintenance, and how to verify your charges.",
  },
  {
    slug: "cam-reconciliation-statement-example",
    title: "CAM Reconciliation Statement Example",
    description:
      "A line-by-line walkthrough of a CAM reconciliation statement with practical examples and red flags to watch for.",
  },
  {
    slug: "what-landlords-can-include-in-cam",
    title: "What Landlords Can Include in CAM Charges",
    description:
      "Learn what expenses landlords are allowed to include in CAM charges, what is typically excluded, and how to verify charges against your lease.",
  },
  {
    slug: "can-landlords-charge-capital-expenses",
    title: "Can Landlords Charge Capital Expenses to Tenants?",
    description:
      "Explains how a lease may treat capital expenditures (excluded, amortized over their useful life, or passed through) and why classification disputes arise.",
  },
  {
    slug: "hidden-costs-in-nnn-leases",
    title: "Hidden Costs in NNN Leases",
    description:
      "Uncover the hidden costs that commercial tenants often miss in triple net leases, from management fee markups to vacant space subsidies.",
  },
  {
    slug: "commercial-lease-audit-services",
    title: "Commercial Lease Audit Services",
    description:
      "Learn what commercial lease audit services do, why tenants need them, and how automated CAM audits help identify potential billing discrepancies.",
  },
  {
    slug: "cam-audit-rights",
    title: "CAM Audit Rights in Commercial Leases",
    description:
      "Understand your audit rights as a commercial tenant, including review periods, access to records, and how to exercise your right to audit CAM charges.",
  },
  {
    slug: "check-your-pro-rata-share",
    title: "How to Check Your Pro-Rata Share on a CAM Statement",
    description:
      "How a commercial tenant can check the pro-rata share on a CAM statement: the formula, which square footage to use, and what to ask the landlord if it differs.",
  },
  {
    slug: "commercial-lease-dispute-letter-template",
    title: "CAM Dispute Letter Template for Commercial Tenants",
    description:
      "A plain fill-in letter a commercial tenant can adapt to ask a landlord to explain CAM charges and send supporting records, with notes on what to attach.",
  },
  {
    slug: "dispute-cam-charges",
    title: "How to Dispute CAM Charges",
    description:
      "Learn how commercial tenants can dispute CAM charges, what documentation is needed, and how lease clauses limit what landlords can bill.",
  },
];

export default function ResourcesPage() {
  return (
    <main className="bg-white">
      {/* Header */}
      <section className="border-b border-gray-100 bg-gray-50/60">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700 mb-6">
            <BookOpen className="h-4 w-4" />
            LeaseGuard Resources
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 tracking-tight leading-tight">
            CAM Audits, Reconciliation, and
            <br className="hidden sm:block" /> Commercial Lease Insights
          </h1>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            This resource center helps commercial tenants, including retail
            operators, office tenants, medical practices, and franchise owners,
            understand CAM charges, review reconciliation statements, and
            identify potential lease overcharges. Each guide covers practical
            concepts that directly affect your bottom line.
          </p>
        </div>
      </section>

      {/* Article list */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 py-14 sm:py-20">
        <div className="space-y-4">
          {tools.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="group block rounded-xl border border-blue-200 bg-blue-50/50 p-6 sm:p-8 hover:shadow-md transition-all"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700">Free tool</p>
              <h2 className="mt-1 text-xl sm:text-2xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {tool.title}
              </h2>
              <p className="mt-2 text-gray-600 leading-relaxed">{tool.description}</p>
            </Link>
          ))}
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={article.href || `/resources/${article.slug}`}
              className="group block rounded-xl border border-gray-200 p-6 sm:p-8 hover:border-blue-200 hover:shadow-md transition-all"
            >
              <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {article.title}
              </h2>
              <p className="mt-2 text-gray-600 leading-relaxed">
                {article.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Read article <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
