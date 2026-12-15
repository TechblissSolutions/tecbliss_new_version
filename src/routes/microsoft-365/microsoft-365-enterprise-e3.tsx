import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { microsoft365EnterpriseE3Data } from "@/content/pages/microsoft-365/microsoft-365-enterprise-e3";

export const Route = createFileRoute("/microsoft-365/microsoft-365-enterprise-e3")({
  head: () => {
    const { meta } = microsoft365EnterpriseE3Data;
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
  component: Microsoft365EnterpriseE3Page,
});

function Microsoft365EnterpriseE3Page() {
  return <LandingPage data={microsoft365EnterpriseE3Data} ctaKey="Microsoft 365 Enterprise E3" />;
}
