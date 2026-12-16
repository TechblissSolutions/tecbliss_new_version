import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { restoredPageHead } from "@/components/page/RestoredPage";
import { cloudTelephonySolutionData } from "@/content/pages/services/cloud-telephony-solution";

const canonical = "https://techbliss.in/ivr";
const heading = "Cloud Telephony (IVR)";
const meta = cloudTelephonySolutionData.meta;
const page = {
  title: "Cloud Telephony (IVR) Solutions | TechBliss",
  description: meta.description,
  canonical,
  heading,
  schema: meta.jsonLd?.map((entry) => entry["@type"] === "WebPage" ? { ...entry, name: heading, url: canonical } : entry) ?? [],
};

export const Route = createFileRoute("/ivr")({
  head: () => restoredPageHead(page),
  component: () => (
    <LandingPage
      data={{
        ...cloudTelephonySolutionData,
        meta: { ...meta, canonical },
        breadcrumbs: [{ label: heading }],
        ...(cloudTelephonySolutionData.hero && { hero: { ...cloudTelephonySolutionData.hero, titleHtml: heading } }),
      }}
      ctaKey="Cloud Telephony (IVR)"
    />
  ),
});
