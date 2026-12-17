import { createFileRoute } from "@tanstack/react-router";
import { PageWrapper } from "@/components/page/PageWrapper";
import { Hero } from "@/components/home/HeroSwitcher";
import { HeroV3 } from "@/components/home/HeroVariants";
import { BrandVideo } from "@/components/home/BrandVideo";
import { TrustMarquee, WhatWeDo, HowItWorks, ChooseSuite, Proof, BlogPreview, Faq, FinalCta } from "@/components/home/Sections";
import { v1SchemaScripts } from "@/content/legacy-schema";
import { faqs } from "@/content/home";
import { buildFaqLd } from "@/utils/json-ld";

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
    links: [{ rel: "canonical", href: "https://techbliss.in/" }],
    scripts: [
      ...v1SchemaScripts("/").filter(({ children }) => JSON.parse(children)["@type"] !== "FAQPage"),
      { type: "application/ld+json", children: JSON.stringify(buildFaqLd(faqs.map(({ q, a }) => ({ question: q, answer: a })))) },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <PageWrapper>
      <h1 className="sr-only">Google Workspace &amp; Microsoft 365 Reseller &amp; AI Automation Partner in Delhi NCR</h1>
      <Hero />
      <TrustMarquee />
      <ChooseSuite />
      <HeroV3 />
      <WhatWeDo />
      <HowItWorks />
      <BrandVideo homepage />
      <Proof />
      <BlogPreview />
      <Faq />
      <FinalCta />
    </PageWrapper>
  );
}
