import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { articlesAndGuides } from "@/config/contentData";

export const metadata = {
  title: "Philadelphia Home Seller Guides & Blog | Liberty Cash Offer LLC",
  description:
    "Practical guides and articles on selling a house for cash in Philadelphia, PA—probate, foreclosure, L&I violations, and more.",
};

export default function BlogIndexPage() {
  const guides = articlesAndGuides.filter((a) => a.type === "guide");
  const articles = articlesAndGuides.filter((a) => a.type === "article");

  return (
    <div className="min-h-screen bg-cream text-ink pb-16 md:pb-0">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wider text-gold uppercase">
          Resources &amp; Guides
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-navy sm:text-5xl">
          Philadelphia-specific answers.
        </h1>
        <p className="mt-3 max-w-2xl text-base text-ink-muted">
          Straightforward guides on selling inherited homes, handling L&amp;I
          violations, stopping foreclosure, and comparing cash offers.
        </p>

        <h2 className="mt-12 font-display text-2xl font-semibold text-navy">
          Seller Guides
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/blog/${guide.slug}`}
              className="group flex flex-col justify-between rounded-sm border border-cream-deep bg-white p-6 transition-colors hover:border-gold"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gold uppercase">
                  <BookOpen className="h-4 w-4" />
                  <span>
                    {guide.category} · {guide.readTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-navy transition-colors group-hover:text-gold">
                  {guide.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{guide.excerpt}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-navy uppercase group-hover:text-gold">
                <span>Read guide</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <h2 className="mt-14 font-display text-2xl font-semibold text-navy">
          From The Blog
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group flex flex-col justify-between rounded-sm border border-cream-deep bg-white p-6 transition-colors hover:border-gold"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider text-gold uppercase">
                  {post.category} · {post.readTime}
                </p>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-navy transition-colors group-hover:text-gold">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{post.excerpt}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted group-hover:text-navy">
                <span>Read article</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
