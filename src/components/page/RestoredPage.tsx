import type { LandingPageData } from "@/types/landing";
import { LandingPage } from "./LandingPage";
import { PageWrapper } from "./PageWrapper";

export interface RestoredPageData {
  title: string;
  description: string;
  canonical: string;
  heading: string;
  intro?: string;
  html?: string;
  pricingHtml?: string;
  robots?: string;
  keywords?: string;
  schema?: Record<string, unknown>[];
  landing?: Omit<LandingPageData, "meta" | "breadcrumbs" | "variant">;
  variant?: LandingPageData["variant"];
}

export function restoredPageHead(page: RestoredPageData) {
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { name: "robots", content: page.robots ?? "index, follow" },
      ...(page.keywords ? [{ name: "keywords", content: page.keywords }] : []),
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: page.canonical },
    ],
    links: [{ rel: "canonical", href: page.canonical }],
    scripts: (page.schema ?? []).map((entry) => ({ type: "application/ld+json", children: JSON.stringify(entry) })),
  };
}

export function RestoredContent({ html }: { html: string }) {
  return <div className="restored-content mx-auto max-w-6xl px-5 py-12 text-ink" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function RestoredPage({ page }: { page: RestoredPageData }) {
  const content = page.html && <RestoredContent html={page.html} />;
  if (page.variant) {
    const data: LandingPageData = {
      meta: { title: page.title, description: page.description, canonical: page.canonical },
      breadcrumbs: [{ label: page.heading }],
      variant: page.variant,
      hero: {
        eyebrow: "TechBliss Solutions",
        titleHtml: page.heading.replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
        subheading: page.intro ?? page.description,
        primaryCta: { text: "Talk to TechBliss", href: "/contact" },
      },
      ...page.landing,
    };
    return (
      <LandingPage
        data={data}
        ctaKey={page.heading}
        pricingContent={page.pricingHtml && <RestoredContent html={page.pricingHtml} />}
      >
        {content}
      </LandingPage>
    );
  }

  return (
    <PageWrapper>
      <div className="bg-surface px-5 pb-12 pt-32">
        <div className="mx-auto max-w-6xl">
          <h1 className="font-heading text-4xl font-bold text-ink md:text-6xl">{page.heading}</h1>
          {page.intro && <p className="mt-4 max-w-3xl text-muted-foreground">{page.intro}</p>}
        </div>
      </div>
      {content}
    </PageWrapper>
  );
}
