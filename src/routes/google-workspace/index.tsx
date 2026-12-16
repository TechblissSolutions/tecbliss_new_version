import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { googleWorkspaceHubData } from "@/content/pages/google-workspace";
import { buildFaqLd } from "@/utils/json-ld";

export const Route = createFileRoute("/google-workspace/")({
  head: () => {
    const { meta, serviceHub } = googleWorkspaceHubData;
    const schema = [...(meta.jsonLd ?? [])];
    if (serviceHub?.faqs?.length) schema.push(buildFaqLd(serviceHub.faqs));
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
      scripts: schema.map((ld) => ({
        type: "application/ld+json",
        children: JSON.stringify(ld),
      })),
    };
  },
  component: GoogleWorkspacePage,
});

function GoogleWorkspacePage() {
  return <LandingPage data={googleWorkspaceHubData} ctaKey="GW Hub" />;
}
