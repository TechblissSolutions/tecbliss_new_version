import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { exhibitionMarketingData } from "@/content/pages/services/exhibition-marketing";

export const Route = createFileRoute("/exhibition-marketing")({
  head: () => {
    const { meta } = exhibitionMarketingData;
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
  component: ExhibitionMarketingPage,
});

function ExhibitionMarketingPage() {
  return <LandingPage data={exhibitionMarketingData} ctaKey="Exhibition Marketing" />;
}
