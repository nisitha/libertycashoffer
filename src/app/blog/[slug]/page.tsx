import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Phone } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { articlesAndGuides } from "@/config/contentData";
import { siteConfig } from "@/config/siteConfig";

export function generateStaticParams() {
  return articlesAndGuides.map((item) => ({ slug: item.slug }));
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articlesAndGuides.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-cream text-ink pb-16 md:pb-0">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-navy transition-colors hover:text-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to all articles</span>
        </Link>

        <header className="mt-6 border-b border-cream-deep pb-8">
          <p className="text-xs font-semibold tracking-wider text-gold uppercase">
            {article.category} · {article.readTime}
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-ink-muted">
            {article.excerpt}
          </p>
        </header>

        {/* Table of Contents */}
        <nav
          aria-label="Table of contents"
          className="mt-8 rounded-sm border border-cream-deep bg-white p-5"
        >
          <p className="text-xs font-semibold tracking-wider text-navy uppercase">
            In This Article
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-muted">
            {article.sections.map((sec, idx) => (
              <li key={sec.heading}>
                <a
                  href={`#section-${idx + 1}`}
                  className="transition-colors hover:text-gold"
                >
                  {idx + 1}. {sec.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Article Body */}
        <article className="mt-10 space-y-8">
          {article.sections.map((sec, idx) => (
            <section
              key={sec.heading}
              id={`section-${idx + 1}`}
              className="scroll-mt-24"
            >
              <h2 className="font-display text-2xl font-semibold text-navy">
                {sec.heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink">
                {sec.body}
              </p>
            </section>
          ))}
        </article>

        {/* Embedded CTA Box */}
        <div className="mt-12 rounded-sm border border-navy-soft bg-navy p-8 text-cream">
          <p className="text-xs font-semibold tracking-wider text-gold uppercase">
            Get My Cash Offer
          </p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-cream">
            Want a straightforward cash offer for your Philadelphia home?
          </h3>
          <p className="mt-2 text-sm text-bone">
            No repairs, no commissions, and no obligation. Receive a written
            offer within 24 hours.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#offer-form"
              className="btn-gold group inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-semibold"
            >
              <span>Get My Free Cash Offer</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={siteConfig.contact.phoneHref}
              className="btn-outline-gold inline-flex items-center justify-center gap-2 rounded-[2px] px-5 py-3 text-sm font-semibold"
            >
              <Phone className="h-4 w-4 text-gold" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
