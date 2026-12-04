"use client";

import { useState } from "react";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-navy-soft/80 bg-navy-deep/95 backdrop-blur-md">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <a
            href="#top"
            className="flex shrink-0 items-center transition-opacity hover:opacity-90"
            aria-label={siteConfig.brand.name}
          >
            <img
              src={siteConfig.brand.logoPath}
              alt={siteConfig.brand.name}
              className="h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Primary" className="hidden items-center gap-6 lg:gap-8 md:flex">
            {siteConfig.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-bone transition-colors hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden shrink-0 items-center gap-4 md:flex">
            <a
              href={siteConfig.contact.phoneHref}
              className="flex whitespace-nowrap items-center gap-1.5 text-sm font-medium text-bone transition-colors hover:text-gold"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={siteConfig.hero.primaryCta.href}
              className="btn-gold whitespace-nowrap rounded-[2px] px-5 py-2.5 text-sm font-semibold"
            >
              Get My Cash Offer
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-sm border border-navy-soft p-2 text-bone transition-colors hover:border-gold hover:text-gold md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-navy-soft bg-navy-deep px-4 py-4 md:hidden">
            <nav aria-label="Mobile" className="flex flex-col gap-3">
              {siteConfig.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-sm px-2 py-1.5 text-sm font-medium text-bone transition-colors hover:bg-white/5 hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={siteConfig.hero.primaryCta.href}
                onClick={() => setMobileOpen(false)}
                className="btn-gold mt-2 flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-sm font-semibold"
              >
                <span>Get My Cash Offer</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-navy-soft bg-navy-deep/95 px-3 py-2.5 backdrop-blur-md md:hidden">
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={siteConfig.contact.phoneHref}
            className="btn-outline-gold flex items-center justify-center gap-2 rounded-sm px-3 py-2.5 text-sm font-semibold"
          >
            <Phone className="h-4 w-4 text-gold" />
            <span>Call Now</span>
          </a>
          <a
            href={siteConfig.hero.primaryCta.href}
            className="btn-gold flex items-center justify-center gap-1.5 rounded-sm px-3 py-2.5 text-sm font-semibold"
          >
            <span>Cash Offer</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </>
  );
}
