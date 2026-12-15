import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { microsoft365ResellerEastDelhiData } from "@/content/pages/microsoft-365/microsoft-365-reseller-east-delhi";

export const Route = createFileRoute("/microsoft-365/microsoft-365-reseller-east-delhi")({
  head: () => {
    const { meta } = microsoft365ResellerEastDelhiData;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "keywords", content: meta.keywords ?? "" },
        { name: "robots", content: "INDEX,FOLLOW" },
        { property: "og:title", content: meta.title },
        { property: "og:description", content: meta.description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: meta.canonical },
        { property: "og:image", content: meta.ogImage ?? "" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: meta.title },
        { name: "twitter:description", content: meta.description },
      ],
      links: [{ rel: "canonical", href: meta.canonical }],
      scripts: (meta.jsonLd ?? []).map((ld) => ({
        type: "application/ld+json",
        children: JSON.stringify(ld),
      })),
    };
  },
  component: PageComponent,
});

function PageComponent() {
  return <LandingPage data={microsoft365ResellerEastDelhiData} ctaKey="M365 Reseller City" />;
}
