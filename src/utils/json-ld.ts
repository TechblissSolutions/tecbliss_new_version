/**
 * JSON-LD schema helpers for TechBliss V2 pages.
 *
 * Usage:
 *   import { buildLocalBusinessLd, buildFaqLd, buildBreadcrumbLd } from "@/utils/json-ld"
 *
 *   // Inside your page data file:
 *   jsonLd: [
 *     buildLocalBusinessLd(),
 *     buildBreadcrumbLd([
 *       { label: "Google Workspace", href: "/google-workspace/" },
 *       { label: "Reseller in Bangalore" },
 *     ]),
 *     buildFaqLd(faqs.items),
 *   ]
 *
 * See DESIGN.md § Schema requirements for which schemas each page type needs.
 */

const BASE_URL = "https://techbliss.in"

// ---------------------------------------------------------------------------
// LocalBusiness (sitewide — same data on every page)
// ---------------------------------------------------------------------------

export function buildLocalBusinessLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${BASE_URL}/#organization`,
    name: "TechBliss Solutions",
    url: BASE_URL,
    logo: `${BASE_URL}/assets/images/techbliss-logo.png`,
    image: `${BASE_URL}/assets/images/techbliss-og.jpg`,
    description:
      "Authorized Google Workspace and Microsoft 365 reseller in India. 500+ businesses served, 24/7 support.",
    foundingDate: "2016",
    email: "info@techbliss.in",
    telephone: "+91-9716813099",
    address: {
      "@type": "PostalAddress",
      addressCountry: "IN",
    },
    areaServed: ["IN"],
    sameAs: [
      "https://www.linkedin.com/company/techbliss-solutions",
    ],
  }
}

// ---------------------------------------------------------------------------
// BreadcrumbList
// ---------------------------------------------------------------------------

export function buildBreadcrumbLd(
  crumbs: { label: string; href?: string }[]
): Record<string, unknown> {
  const all = [{ label: "Home", href: "/" }, ...crumbs]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.label,
      ...(crumb.href ? { item: `${BASE_URL}${crumb.href}` } : {}),
    })),
  }
}

// ---------------------------------------------------------------------------
// FAQPage
// ---------------------------------------------------------------------------

export function buildFaqLd(
  items: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }
}

// ---------------------------------------------------------------------------
// Product (for pricing pages — one entry per plan)
// ---------------------------------------------------------------------------

export interface ProductLdInput {
  name: string
  description?: string
  price: string   // numeric string, e.g. "136"
  currency?: string
  url: string
}

export function buildProductLd(product: ProductLdInput): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    ...(product.description ? { description: product.description } : {}),
    brand: {
      "@type": "Brand",
      name: "TechBliss Solutions",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: product.currency ?? "INR",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${BASE_URL}${product.url}`,
      seller: { "@id": `${BASE_URL}/#organization` },
    },
  }
}

// ---------------------------------------------------------------------------
// Service (hub/city pages)
// ---------------------------------------------------------------------------

export function buildServiceLd(opts: {
  name: string
  description: string
  url: string
  areaServed?: string[]
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${BASE_URL}${opts.url}`,
    provider: { "@id": `${BASE_URL}/#organization` },
    ...(opts.areaServed ? { areaServed: opts.areaServed } : {}),
  }
}
