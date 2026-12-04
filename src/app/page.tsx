import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { WhatWeBuySection } from "@/components/WhatWeBuySection";
import { AsIsSection } from "@/components/AsIsSection";
import { ComparisonSection } from "@/components/ComparisonSection";
import { WhereWeBuySection } from "@/components/WhereWeBuySection";
import { LeadFormSection } from "@/components/LeadFormSection";
import { FaqSection } from "@/components/FaqSection";
import { GuidesAndBlogSection } from "@/components/GuidesAndBlogSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen pb-16 md:pb-0">
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <WhatWeBuySection />
        <AsIsSection />
        <ComparisonSection />
        <WhereWeBuySection />
        <LeadFormSection />
        <FaqSection />
        <GuidesAndBlogSection />
      </main>
      <Footer />
    </div>
  );
}
