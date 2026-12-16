import { createFileRoute } from "@tanstack/react-router";
import { WorkspacePricingPage, workspacePricingFaqs } from "@/components/gws/WorkspacePricingPage";
import { buildFaqLd } from "@/utils/json-ld";

export const Route = createFileRoute("/google-workspace/pricing")({
  head: () => ({
    meta: [
      { title: "Google Workspace Pricing in India | INR Plans | TechBliss Solutions" },
      {
        name: "description",
        content:
          "Compare Google Workspace pricing plans in India — Business Starter ₹136, Standard ₹736, Plus ₹1,380 per user/month. All prices in INR. Setup, migration and 24/7 support included.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      { property: "og:title", content: "Google Workspace Pricing India | TechBliss Solutions" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/google-workspace/pricing" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify(buildFaqLd(workspacePricingFaqs.map(({ q, a }) => ({ question: q, answer: a })))),
    }],
  }),
  component: () => <WorkspacePricingPage />,
});
