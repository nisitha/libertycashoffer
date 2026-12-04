import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { LeadFormSection } from "@/components/LeadFormSection";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/siteConfig";
import { toAreaSlug } from "@/config/contentData";

const allAreas = [
  ...siteConfig.counties.map((name) => ({ name, kind: "County" as const })),
  ...siteConfig.neighborhoods.map((name) => ({
    name,
    kind: "Neighborhood" as const,
  })),
];

export function generateStaticParams() {
  return allAreas.map((area) => ({ slug: toAreaSlug(area.name) }));
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = allAreas.find((a) => toAreaSlug(a.name) === slug);

  if (!area) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-cream text-ink pb-16 md:pb-0">
      <Navbar />
      <section className="bg-navy-deep py-16 text-cream">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#service-area"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-bone transition-colors hover:text-gold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All service areas</span>
          </Link>
          <div className="mt-6 flex items-center gap-2 text-xs font-semibold tracking-wider text-gold uppercase">
            <MapPin className="h-4 w-4" />
            <span>{area.kind} We Serve</span>
          </div>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            We Buy Houses in {area.name} for Cash
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-bone">
            Looking to sell a house fast in {area.name}?{" "}
            {siteConfig.brand.name} buys rowhomes, twins, duplexes, and
            single-family properties as-is—with zero commissions, no repairs,
            and a closing date you choose.
          </p>
        </div>
      </section>

      <LeadFormSection />
      <Footer />
    </div>
  );
}
