"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { toAreaSlug } from "@/config/contentData";
import { Reveal } from "./Reveal";

export function WhereWeBuySection() {
  return (
    <section
      id="service-area"
      className="bg-navy-deep py-16 text-cream sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Where We Buy
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              Philadelphia is our backyard.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-bone">
              Find your county or neighborhood below. We buy single-family
              rowhomes, twins, duplexes, and multi-family properties across
              Greater Philadelphia.
            </p>
          </div>
        </Reveal>

        {/* County Cards */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {siteConfig.counties.map((county, index) => (
            <Reveal key={county} delay={index * 0.05}>
              <Link
                href={`/areas/${toAreaSlug(county)}`}
                className="group flex items-center gap-3 rounded-sm border border-navy-soft bg-navy p-4 transition-colors hover:border-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                <span className="text-sm font-semibold text-cream transition-colors group-hover:text-gold">
                  {county}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {/* Neighborhood Pill Badges */}
        <Reveal delay={0.15}>
          <div className="mt-10 border-t border-navy-soft pt-8">
            <p className="text-xs font-semibold tracking-wider text-bone/80 uppercase">
              Popular Neighborhoods We Serve
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {siteConfig.neighborhoods.map((hood) => (
                <Link
                  key={hood}
                  href={`/areas/${toAreaSlug(hood)}`}
                  className="rounded-full border border-navy-soft bg-navy px-4 py-1.5 text-sm font-medium text-bone transition-colors hover:border-gold hover:text-gold"
                >
                  {hood}
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
