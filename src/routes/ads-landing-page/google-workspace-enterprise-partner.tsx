import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { googleWorkspaceEnterprisePartnerAdsData } from "@/content/pages/ads-landing-page/google-workspace-enterprise-partner";

export const Route = createFileRoute("/ads-landing-page/google-workspace-enterprise-partner")({
  head: () => {
    const { meta } = googleWorkspaceEnterprisePartnerAdsData;
    return {
      meta: [
        { title: meta.title },
        { name: "description", content: meta.description },
        { name: "keywords", content: meta.keywords },
        { name: "robots", content: "noindex, nofollow" },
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
  component: AdsPage,
});

function AdsPage() {
  return <LandingPage data={googleWorkspaceEnterprisePartnerAdsData} ctaKey="Google Workspace" />;
}
