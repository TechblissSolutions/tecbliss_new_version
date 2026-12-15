import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { googleWorkspaceResellerShivamoggaData } from "@/content/pages/google-workspace/google-workspace-reseller-shivamogga";

export const Route = createFileRoute("/google-workspace/google-workspace-reseller-shivamogga")({
  head: () => {
    const { meta } = googleWorkspaceResellerShivamoggaData;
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
  return <LandingPage data={googleWorkspaceResellerShivamoggaData} ctaKey="GW Reseller City" />;
}
