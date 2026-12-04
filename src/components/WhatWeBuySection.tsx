"use client";

import {
  AlertCircle,
  ArrowRight,
  Home,
  KeyRound,
  Scale,
  Truck,
  Wrench,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Reveal } from "./Reveal";

const situationIcons = [Home, AlertCircle, KeyRound, Scale, Wrench, Truck];

export function WhatWeBuySection() {
  return (
    <section
      id="what-we-buy"
      className="bg-navy py-16 text-cream sm:py-24 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              {siteConfig.whatWeBuy.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              {siteConfig.whatWeBuy.headline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-bone">
              {siteConfig.whatWeBuy.subheadline}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.whatWeBuy.situations.map((item, index) => {
            const Icon = situationIcons[index % situationIcons.length];
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="group flex h-full flex-col rounded-sm border border-navy-soft bg-navy-deep/70 p-6 transition-colors hover:border-gold">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-sm border border-gold/30 bg-navy text-gold transition-colors group-hover:border-gold">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-cream transition-colors group-hover:text-gold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-bone/85">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10">
            <a
              href={siteConfig.whatWeBuy.ctaHref}
              className="btn-gold group inline-flex items-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold"
            >
              <span>{siteConfig.whatWeBuy.ctaLabel}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
