import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/home/Header";
import { Hero } from "@/components/home/HeroSwitcher";
import { HeroV3 } from "@/components/home/HeroVariants";
import { TrustMarquee, WhatWeDo, HowItWorks, ChooseSuite, Growth, Proof, Faq, FinalCta, Footer } from "@/components/home/Sections";
import { BrandVideo } from "@/components/home/BrandVideo";
import { LeadModal } from "@/components/home/LeadModal";

const title = "TechBliss | Google Workspace & Microsoft 365 Reseller in Delhi NCR";
const description = "Buy Google Workspace & Microsoft 365 in INR, migrate with zero downtime, get 24/7 support, then grow with ads, CRM and AI calling.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-x-clip">
      <Header />
      <Hero />
      <HeroV3 />
      <TrustMarquee />
      <BrandVideo />
      <WhatWeDo />
      <HowItWorks />
      <ChooseSuite />
      <Growth />
      <Proof />
      <Faq />
      <FinalCta />
      <Footer />
      <LeadModal />
    </main>
  );
}
