"use client";

import { CheckCircle2, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const asIsPoints = [
  "No cleaning or junk removal required",
  "No roof, plumbing, or electrical repairs",
  "No city L&I violation fixes needed",
  "No staging or open-house prep",
  "Leave unwanted furniture or appliances",
  "We handle fire, water, or mold damage",
  "Tenants in place? We'll work with them",
  "Zero contractor bids or inspections",
];

export function AsIsSection() {
  return (
    <section
      id="why-us"
      className="bg-cream py-16 text-ink sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Property Image Container + Founder Quote */}
          <Reveal className="lg:col-span-5">
            <div className="space-y-6">
              <div className="relative overflow-hidden rounded-sm border border-cream-deep bg-navy-deep">
                <div
                  className="aspect-[4/3] w-full bg-cover bg-center"
                  style={{
                    backgroundImage:
                      "linear-gradient(to top, rgba(13,22,38,0.65), rgba(13,22,38,0.15)), url('/images/neighborhood.jpg')",
                  }}
                  role="img"
                  aria-label="Philadelphia residential neighborhood rowhomes"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs font-medium text-cream">
                  <span className="rounded-sm bg-navy-deep/90 px-2.5 py-1 text-gold">
                    As-Is Purchase Guarantee
                  </span>
                  <span className="rounded-sm bg-navy-deep/90 px-2.5 py-1 text-bone">
                    Greater Philadelphia
                  </span>
                </div>
              </div>

              {/* Founder Quote Callout Box */}
              <div className="rounded-sm border-l-2 border-gold bg-white p-6 shadow-sm">
                <Quote className="h-5 w-5 text-gold" />
                <p className="mt-3 font-display text-lg leading-snug text-navy">
                  &ldquo;Take what you want, leave the rest behind. You shouldn&rsquo;t
                  have to spend a dime or a weekend fixing up a house you&rsquo;re
                  ready to move on from.&rdquo;
                </p>
                <p className="mt-3 text-xs font-semibold tracking-wider text-ink-muted uppercase">
                  — Liberty Cash Offer Team
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: Heading + 8-Point Checkmark Grid */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              As-Is Means As-Is
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
              Leave the mess. We mean it.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              Traditional buyers want fresh paint, updated kitchens, and clean
              inspection reports. We buy Philadelphia houses in their exact
              current condition—so you keep your time, your cash, and your peace
              of mind.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {asIsPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 rounded-sm border border-cream-deep bg-white p-4 transition-colors hover:border-gold"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-sm font-medium text-navy">{point}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
