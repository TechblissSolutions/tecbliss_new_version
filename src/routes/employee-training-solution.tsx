import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/page/LandingPage";
import { employeeTrainingSolutionData } from "@/content/pages/services/employee-training-solution";

export const Route = createFileRoute("/employee-training-solution")({
  head: () => {
    const { meta } = employeeTrainingSolutionData;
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
  component: EmployeeTrainingSolutionPage,
});

function EmployeeTrainingSolutionPage() {
  return <LandingPage data={employeeTrainingSolutionData} ctaKey="Employee Training Solution" />;
}
