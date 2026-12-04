"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { articlesAndGuides } from "@/config/contentData";
import { Reveal } from "./Reveal";

export function GuidesAndBlogSection() {
  const sellerGuides = articlesAndGuides.filter((a) => a.type === "guide");
  const blogPosts = articlesAndGuides.filter((a) => a.type === "article");

  return (
    <>
      {/* Seller Guides + Blog */}
      <section
        id="blog"
        className="bg-cream py-16 text-ink sm:py-24 scroll-mt-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* 3-Card Seller Guides */}
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                Seller Guides
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
                Know your options first.
              </h2>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {sellerGuides.map((guide, idx) => (
              <Reveal key={guide.slug} delay={idx * 0.07}>
                <Link
                  href={`/blog/${guide.slug}`}
                  className="group flex h-full flex-col justify-between rounded-sm border border-cream-deep bg-white p-6 transition-colors hover:border-gold"
                >
                  <div>
                    <BookOpen className="h-5 w-5 text-gold" />
                    <h3 className="mt-4 font-display text-xl font-semibold text-navy transition-colors group-hover:text-gold">
                      {guide.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {guide.excerpt}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase group-hover:text-gold">
                    <span>Read guide</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* 6-Card From The Blog */}
          <Reveal delay={0.1}>
            <div className="mt-16 flex flex-col justify-between gap-4 border-t border-cream-deep pt-12 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  From The Blog
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-navy">
                  Philadelphia-specific answers.
                </h2>
              </div>
              <Link
                href="/blog"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy transition-colors hover:text-gold"
              >
                <span>All articles</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between rounded-sm border border-cream-deep bg-white p-6 transition-colors hover:border-gold"
                >
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug text-navy transition-colors group-hover:text-gold">
                      {post.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors group-hover:text-navy">
                    <span>Read article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-navy py-16 text-cream">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              Ready for a straightforward cash offer?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-bone">
              No repairs, no commissions, and no obligation. Tell us about your
              Philadelphia property and get your written offer within 24 hours.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a
                href="#offer-form"
                className="btn-gold group inline-flex items-center gap-2 rounded-[2px] px-6 py-3.5 text-base font-semibold"
              >
                <span>Get My Free Cash Offer</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="btn-outline-gold inline-flex items-center gap-2 rounded-[2px] px-6 py-3.5 text-base font-semibold"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
