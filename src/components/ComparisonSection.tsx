"use client";

import { Check, X } from "lucide-react";
import { Reveal } from "./Reveal";

const comparisonRows = [
  {
    feature: "Commissions & Fees",
    cashOffer: "Zero ($0)",
    agentListing: "5% – 6% agent commission",
  },
  {
    feature: "Repairs & Cleanout",
    cashOffer: "None — 100% as-is",
    agentListing: "Often required before & after inspection",
  },
  {
    feature: "Closing Timeline",
    cashOffer: "14 days or your choice",
    agentListing: "45 – 90+ days on average",
  },
  {
    feature: "Showings & Open Houses",
    cashOffer: "One brief walkthrough",
    agentListing: "Dozens of strangers & weekend showings",
  },
  {
    feature: "Financing Contingencies",
    cashOffer: "None — direct cash",
    agentListing: "Risk of buyer loan falling through",
  },
  {
    feature: "Closing Costs",
    cashOffer: "We cover standard title/closing",
    agentListing: "Seller pays 2% – 4% closing costs",
  },
];

export function ComparisonSection() {
  return (
    <section className="bg-cream-deep/60 py-16 text-ink sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Cash Offer vs. Listing With An Agent
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Sometimes certainty beats top dollar.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-ink-muted">
              See how a direct cash sale compares to listing on the open market
              once commissions, repairs, and holding costs are factored in.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 overflow-hidden rounded-sm border border-cream-deep bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-cream-deep">
                    <th className="px-6 py-4 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                      Comparison
                    </th>
                    <th className="border-x border-gold/40 bg-navy px-6 py-4 text-sm font-semibold text-gold">
                      Liberty Cash Offer
                    </th>
                    <th className="px-6 py-4 text-sm font-semibold text-navy">
                      Traditional Agent Listing
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-deep">
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="transition-colors hover:bg-cream/40">
                      <td className="px-6 py-4 text-sm font-semibold text-navy">
                        {row.feature}
                      </td>
                      <td className="border-x border-gold/30 bg-navy/[0.03] px-6 py-4 text-sm font-medium text-navy">
                        <span className="inline-flex items-center gap-2">
                          <Check className="h-4 w-4 shrink-0 text-gold" />
                          <span>{row.cashOffer}</span>
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-ink-muted">
                        <span className="inline-flex items-center gap-2">
                          <X className="h-4 w-4 shrink-0 text-ink-muted/70" />
                          <span>{row.agentListing}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
