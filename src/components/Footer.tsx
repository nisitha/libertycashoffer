import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { articlesAndGuides, toAreaSlug } from "@/config/contentData";

export function Footer() {
  return (
    <footer className="border-t border-navy-soft bg-navy-deep text-bone">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Contact */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src={siteConfig.brand.logoPath}
                alt={siteConfig.brand.name}
                className="h-9 w-auto object-contain"
              />
              <p className="font-display text-lg font-semibold text-cream">
                {siteConfig.brand.name}
              </p>
            </div>
            <p className="mt-2 text-sm text-bone/80">
              {siteConfig.brand.tagline}
            </p>
            <div className="mt-5 space-y-2.5 text-sm">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.contact.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 transition-colors hover:text-gold"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.contact.email}</span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <span>{siteConfig.contact.officeAddress}</span>
              </div>
            </div>
          </div>

          {/* Counties */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Counties We Serve
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.counties.map((county) => (
                <li key={county}>
                  <Link
                    href={`/areas/${toAreaSlug(county)}`}
                    className="transition-colors hover:text-gold"
                  >
                    We Buy Houses {county}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Neighborhoods */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Neighborhoods
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {siteConfig.neighborhoods.map((hood) => (
                <li key={hood}>
                  <Link
                    href={`/areas/${toAreaSlug(hood)}`}
                    className="transition-colors hover:text-gold"
                  >
                    {hood}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & Articles (9 items) */}
          <div>
            <p className="text-xs font-semibold tracking-wider text-gold uppercase">
              Guides &amp; Articles
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {articlesAndGuides.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/blog/${item.slug}`}
                    className="transition-colors hover:text-gold"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-12 border-t border-navy-soft pt-8 text-xs leading-relaxed text-bone/70">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.brand.name}. All
            rights reserved. {siteConfig.brand.name} is a direct real estate
            buyer and is not acting as a licensed real estate broker or agent.
            Information on this website is for informational purposes only and
            does not constitute legal, tax, or financial advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
