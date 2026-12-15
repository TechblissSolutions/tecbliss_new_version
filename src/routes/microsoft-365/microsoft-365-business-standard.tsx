import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { microsoft365BusinessStandardData } from "@/content/pages/microsoft-365/microsoft-365-business-standard";

export const Route = createFileRoute("/microsoft-365/microsoft-365-business-standard")({
  head: () => {
    const { meta } = microsoft365BusinessStandardData;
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
  component: Microsoft365BusinessStandardPage,
});

function Microsoft365BusinessStandardPage() {
  return <LandingPage data={microsoft365BusinessStandardData} ctaKey="Microsoft 365 Business Standard" />;
}
