import { createFileRoute } from "@tanstack/react-router";
import { RestoredPage, restoredPageHead, type RestoredPageData } from "@/components/page/RestoredPage";
import { restoredPages } from "@/content/restored-pages";
import { microsoft365Data } from "@/content/pages/services/microsoft365";

const source = restoredPages["/microsoft-365"];
const { serviceDetails, services, whyChoose, faqs } = microsoft365Data;
const page: RestoredPageData = {
  ...source,
  landing: {
    hero: {
      eyebrow: "Microsoft 365",
      titleHtml: source.heading,
      subheading: source.description,
      image: "/assets/img/gallery/microsoft-365-solutions.png",
      imageAlt: "Microsoft 365 apps and services",
      primaryCta: { text: "Talk to TechBliss", href: "#contact" },
    },
    ...(serviceDetails && { serviceDetails }),
    ...(services && { services }),
    ...(whyChoose && { whyChoose }),
    ...(faqs && { faqs }),
    pricingLink: { text: "Microsoft 365 Price", href: "/microsoft-365/pricing" },
    cityDirectory: {
      title: "Microsoft 365 resellers by city",
      items: [
        ["Noida", "noida"], ["Gurgaon", "gurgaon"], ["Ghaziabad", "ghaziabad"], ["East Delhi", "east-delhi"],
        ["Delhi", "delhi"], ["Mumbai", "mumbai"], ["Bangalore", "bangalore"],
      ].map(([city, slug]) => ({ text: `Reseller in ${city}`, href: `/microsoft-365/microsoft-365-reseller-${slug}` })),
    },
    finalCta: {
      title: "Ready to Get Started With Microsoft 365?",
      text: "Get a free assessment from our team — no obligation, just a clear plan.",
      primaryCta: { text: "Talk to us", href: "#contact" },
      secondaryCta: { text: "Book a Free Assessment", href: "/contact" },
    },
    midCta: {
      title: "Download Brochure",
      primaryCta: { text: "DOWNLOAD PDF", href: "#contact" },
    },
    related: {
      title: "Explore Microsoft 365",
      items: [
        { icon: "arrow", text: "Pricing", href: "/microsoft-365/pricing" },
        { icon: "arrow", text: "Plan comparison", href: "/microsoft-365/comparison" },
        { icon: "award", text: "Microsoft 365 for Education", href: "/microsoft-365/education" },
      ],
    },
  },
};

export const Route = createFileRoute("/microsoft-365/")({
  head: () => restoredPageHead(page),
  component: () => <RestoredPage page={page} />,
});
