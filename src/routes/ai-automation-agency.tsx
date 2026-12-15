import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { aiAutomationAgencyData } from "@/content/pages/root/ai-automation-agency";

export const Route = createFileRoute("/ai-automation-agency")({
  head: () => {
    const { meta } = aiAutomationAgencyData;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "keywords", content: meta.keywords },
        { name: "robots", content: "index, follow" },
        { property: "og:title", content: meta.ogTitle || meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: meta.canonical },
        { property: "og:image", content: meta.ogImage },
      ],
      links: [{ rel: "canonical", href: meta.canonical }],
      scripts: meta.jsonLd
        ? meta.jsonLd.map((schema) => ({
            type: "application/ld+json",
            children: JSON.stringify(schema),
          }))
        : [],
    };
  },
  component: AiAutomationAgencyPage,
});

function AiAutomationAgencyPage() {
  return <LandingPage data={aiAutomationAgencyData} ctaKey="Ai Automation Agency" />;
}
