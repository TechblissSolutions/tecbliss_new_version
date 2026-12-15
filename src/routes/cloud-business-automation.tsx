import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { cloudBusinessAutomationData } from "@/content/pages/root/cloud-business-automation";

export const Route = createFileRoute("/cloud-business-automation")({
  head: () => {
    const { meta } = cloudBusinessAutomationData;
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
  component: CloudBusinessAutomationPage,
});

function CloudBusinessAutomationPage() {
  return <LandingPage data={cloudBusinessAutomationData} ctaKey="Cloud Business Automation" />;
}
