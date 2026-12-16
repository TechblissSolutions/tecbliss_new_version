import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  Asset,
  useTags,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { v1CanonicalUrl } from "@/content/v1-canonicals";
import { LeadModal } from "@/components/home/LeadModal";

const leadConnectorWidgetId = "6985afb7e64c736555927eea";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "TechBliss Solutions" },
      { name: "description", content: "Google Workspace & Microsoft 365 reseller, support and growth partner in Delhi NCR." },
      { name: "author", content: "TechBliss Solutions" },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "TechBliss Solutions" },
      { property: "og:description", content: "Google Workspace & Microsoft 365 reseller, support and growth partner in Delhi NCR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Barlow:wght@500;600;700;800&family=Roboto:wght@400;500&display=optional" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <SiteHead />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function SiteHead() {
  const tags = useTags();
  const nonce = useRouter().options.ssr?.nonce;
  const current = tags.find((tag) => tag.tag === "link" && tag.attrs?.["rel"] === "canonical")?.attrs?.["href"];
  const canonical = typeof current === "string" ? v1CanonicalUrl(current) : undefined;

  return tags.map((tag) => {
    const isCanonical = tag.tag === "link" && tag.attrs?.["rel"] === "canonical";
    if (canonical === null && isCanonical) return null;

    if (canonical && canonical !== current) {
      if (isCanonical) tag = { ...tag, attrs: { ...tag.attrs, href: canonical } };
      if (tag.tag === "meta" && tag.attrs?.["property"] === "og:url") {
        tag = { ...tag, attrs: { ...tag.attrs, content: canonical } };
      }
      if (tag.tag === "script" && tag.attrs?.["type"] === "application/ld+json" && typeof current === "string") {
        // Keep the URL and fragment IDs of the canonical page aligned with its JSON-LD.
        const children = tag.children?.replaceAll(JSON.stringify(current), JSON.stringify(canonical))
          .replaceAll(`${JSON.stringify(current).slice(0, -1)}#`, `${JSON.stringify(canonical).slice(0, -1)}#`);
        if (children) tag = { ...tag, children };
      }
    }
    return <Asset {...tag} key={`tsr-meta-${JSON.stringify(tag)}`} {...(nonce && { nonce })} />;
  });
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    if (document.querySelector(`script[data-widget-id="${leadConnectorWidgetId}"]`)) return;

    const script = document.createElement("script");
    script.src = "https://widgets.leadconnectorhq.com/loader.js";
    script.async = true;
    script.setAttribute("data-resources-url", "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
    script.setAttribute("data-widget-id", leadConnectorWidgetId);
    document.body.append(script);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <LeadModal />
    </QueryClientProvider>
  );
}
