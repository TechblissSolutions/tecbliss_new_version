import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { microsoft365BusinessPremiumData } from "@/content/pages/microsoft-365/microsoft-365-business-premium";

export const Route = createFileRoute("/microsoft-365/microsoft-365-business-premium")({
  head: () => {
    const { meta } = microsoft365BusinessPremiumData;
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
  component: Microsoft365BusinessPremiumPage,
});

function Microsoft365BusinessPremiumPage() {
  return <LandingPage data={microsoft365BusinessPremiumData} ctaKey="Microsoft 365 Business Premium" />;
}
