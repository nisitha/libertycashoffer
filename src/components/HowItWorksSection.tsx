"use client";

import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Reveal } from "./Reveal";

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="bg-cream py-16 text-ink sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 border-b border-cream-deep pb-8 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                {siteConfig.howItWorks.eyebrow}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                {siteConfig.howItWorks.headline}
              </h2>
            </div>
            <a
              href={siteConfig.howItWorks.ctaHref}
              className="group inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-gold"
            >
              <span>{siteConfig.howItWorks.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.howItWorks.steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.08}>
              <div className="group flex h-full flex-col rounded-sm border border-cream-deep border-t-2 border-t-gold/60 bg-white p-6 transition-colors hover:border-gold">
                <span className="font-display text-3xl font-semibold text-gold">
                  {step.number}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy transition-colors group-hover:text-gold">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
