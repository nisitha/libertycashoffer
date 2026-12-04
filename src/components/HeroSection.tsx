"use client";

import { ArrowRight, CheckCircle2, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { Reveal } from "./Reveal";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-navy-deep text-cream scroll-mt-20"
    >
      {/* Background image + dark navy gradient overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(13,22,38,0.92) 0%, rgba(21,34,56,0.82) 55%, rgba(13,22,38,0.90) 100%), url('/images/hero-philly.jpg')",
        }}
      />
      {/* Architectural CSS grid-line overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(200,162,74,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,162,74,0.18) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Subtle radial gold/navy ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-navy-soft/50 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
        <div className="max-w-3xl">
          {/* Eyebrow / Location Line */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-widest text-gold-light uppercase">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-gold" />
                <span>PHILADELPHIA &amp; SURROUNDING COUNTIES</span>
              </span>
              <span className="h-px w-10 bg-gold/40" aria-hidden="true" />
              <span className="text-gold">EST. 2026</span>
            </div>
          </Reveal>

          {/* Fraunces Display Headline */}
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl lg:text-6xl">
              We buy houses in Philadelphia{" "}
              <span className="text-gold">for cash.</span>
            </h1>
          </Reveal>

          {/* Subheadline */}
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-bone sm:text-lg">
              {siteConfig.hero.subheadline}
            </p>
          </Reveal>

          {/* Dual CTAs */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href={siteConfig.hero.primaryCta.href}
                className="btn-gold group inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-base font-semibold"
              >
                <span>{siteConfig.hero.primaryCta.label}</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="btn-outline-gold inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-base font-semibold"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>

          {/* 3 Checkmarks */}
          <Reveal delay={0.26}>
            <ul className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-2">
              {siteConfig.hero.checkmarks.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-bone"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* 4-Card Semantic Trust Bar */}
        <Reveal delay={0.32}>
          <dl className="mt-14 grid grid-cols-1 gap-4 border-t border-navy-soft pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.trustBar.map((card) => (
              <div
                key={card.label}
                className="rounded-sm border border-navy-soft bg-navy/70 p-5 transition-colors hover:border-gold/50"
              >
                <dt className="font-display text-xl font-semibold text-gold">
                  {card.value}
                </dt>
                <dd className="mt-1 text-xs font-semibold tracking-wider text-cream uppercase">
                  {card.label}
                </dd>
                <dd className="mt-1 text-sm text-bone/80">{card.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
