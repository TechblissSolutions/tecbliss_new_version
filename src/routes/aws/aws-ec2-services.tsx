import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { awsEc2ServicesData } from "@/content/pages/aws/aws-ec2-services";

export const Route = createFileRoute("/aws/aws-ec2-services")({
  head: () => {
    const { meta } = awsEc2ServicesData;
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
  component: AwsEc2ServicesPage,
});

function AwsEc2ServicesPage() {
  return <LandingPage data={awsEc2ServicesData} ctaKey="Aws Ec2 Services" />;
}
