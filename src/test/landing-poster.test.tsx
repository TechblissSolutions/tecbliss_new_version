import { renderToStaticMarkup } from "react-dom/server";
import { createMemoryHistory, createRootRoute, createRouter, RouterContextProvider } from "@tanstack/react-router";
import { expect, it } from "vitest";
import { LandingPage } from "@/components/page/LandingPage";
import type { LandingPageData } from "@/types/landing";

it("renders the landing poster without playback controls when videoUrl is empty", () => {
  const data: LandingPageData = {
    variant: "city",
    meta: { title: "Poster test", description: "Poster fixture", canonical: "https://techbliss.in/poster-test" },
    breadcrumbs: [],
    hero: {
      eyebrow: "Google Workspace",
      titleHtml: "Workspace setup",
      subheading: "Sample page for the poster fallback.",
      primaryCta: { text: "Get a quote", href: "#contact" },
      image: "/gws-hub-poster.jpg",
      imageAlt: "Google Workspace poster",
      videoUrl: "",
    },
  };
  const router = createRouter({ routeTree: createRootRoute(), history: createMemoryHistory() });
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(
    <RouterContextProvider router={router}>
      <LandingPage data={data} ctaKey="Poster fixture" />
    </RouterContextProvider>,
  );
  const hero = container.querySelector('[data-page-section="hero"]');
  expect(hero?.querySelector("img[alt='Google Workspace poster']")).toHaveAttribute("src", "/gws-hub-poster.jpg");
  expect(hero?.querySelector('video, iframe, button[aria-label="Play video"]')).toBeNull();
});
