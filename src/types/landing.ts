/**
 * Shared TypeScript types for the landing/service page data format.
 * Mirrors the JSON schema used by landing-render.js and p-s-m.js in v1.
 *
 * Usage:
 *   import type { LandingPageData } from "@/types/landing";
 *   export const myPageData: LandingPageData = { ... };
 *
 * See DESIGN.md § Schema requirements for which JSON-LD schemas each page needs.
 */

/** Call-to-action button — text label, destination href, optional icon class */
export interface LrCta { text: string; href: string; icon?: string }
/** Icon + text item used in trust bars, tools lists, etc. */
export interface LrIcon { icon: string; text: string; href?: string }

/** Hero section — above-the-fold banner with headline, subtitle, and primary CTA */
export interface LrHero {
  bgImage?: string
  badgeIcon?: string
  eyebrow: string
  titleHtml: string
  subheading: string
  trustBadges?: { icon: string; text: string }[]
  stats?: { value: string; label: string }[]
  primaryCta: LrCta
  secondaryCta?: LrCta
  videoRef?: string   // legacy: poster image shown at bottom below hero copy
  image?: string      // right-column hero media image (desktop right, mobile below CTA)
  imageAlt?: string   // alt text for hero.image
  videoUrl?: string   // playable video URL — play button shown over hero.image when set
}

/** Single card inside the intro / overview section */
export interface LrIntroCard { icon: string; title: string; text: string }
/** Short intro / overview blurb, optionally with feature cards */
export interface LrIntro {
  eyebrow?: string
  title: string
  text: string
  cards?: LrIntroCard[]
}

/** Single service item in the services grid */
export interface LrServiceItem { icon: string; title: string; text: string }
/** Services section — grid or light-row layout */
export interface LrServices {
  eyebrow?: string
  title: string
  items: LrServiceItem[]
  layout?: 'grid' | 'light'  // 'grid' = dark card grid (default); 'light' = light background rows
}

/** Single pricing plan card — name, price, feature list, optional highlight */
export interface LrPlan {
  name: string
  price: string
  listPrice?: string      // struck-through original price, e.g. "₹150"
  discountLabel?: string  // discount badge text, e.g. "Save 9%"
  priceMonthly?: string
  period?: string
  desc?: string
  features: string[]
  featured?: boolean
  featuredLabel?: string
  cta: LrCta
}
/** Pricing section — heading + array of plan cards */
export interface LrPricing {
  eyebrow?: string
  title: string
  text?: string
  plans: LrPlan[]
}

/** Single stat/achievement item — big value + short label */
export interface LrAchievement { value: string; label: string }
/** Achievement/stats section — numeric highlights like "500+ clients" */
export interface LrAchievements {
  eyebrow?: string
  title: string
  items: LrAchievement[]
}

/** Tools/integrations grid — logo icons with labels */
export interface LrTools {
  eyebrow?: string
  title: string
  items: { icon: string; text: string }[]
}

/** Single differentiator in the "Why Choose Us" section */
export interface LrWhyChooseItem { icon: string; title: string; text: string }
/** "Why Choose Us" section — heading, optional text, differentiator list, optional CTA */
export interface LrWhyChoose {
  eyebrow?: string
  title: string
  text?: string
  cta?: LrCta
  items: LrWhyChooseItem[]
}

/** Single numbered step in the process/how-it-works section */
export interface LrProcessStep { title: string; text: string }
/** Process / how-it-works section — ordered steps */
export interface LrProcess {
  eyebrow?: string
  title: string
  steps: LrProcessStep[]
}

/** Industries/verticals served section — icon + label chips */
export interface LrIndustries {
  eyebrow?: string
  title: string
  items: { icon: string; text: string }[]
}

/** Single customer testimonial — quote, author, optional star rating */
export interface LrTestimonial {
  quote: string
  name: string
  role: string
  company?: string
  city?: string
  stars?: number  // 1-5, default 5
}
/** Testimonials section — heading + customer quote cards */
export interface LrTestimonials {
  eyebrow?: string
  title: string
  items: LrTestimonial[]
}

/** Single FAQ item — question + answer text */
export interface LrFaqItem { question: string; answer: string }
/** FAQ accordion section — optional heading + list of Q&A pairs */
export interface LrFaqs {
  title?: string
  items: LrFaqItem[]
}

/** Bottom-of-page CTA section — headline, optional subtext, primary + secondary actions */
export interface LrFinalCta {
  title: string
  text?: string
  primaryCta: LrCta
  secondaryCta?: LrCta
}

/** Single related-service link — icon, label text, destination href */
export interface LrRelatedItem { icon: string; text: string; href: string }
/** Related services section — links to neighbouring service/landing pages */
export interface LrRelated {
  title: string
  items: LrRelatedItem[]
}

export interface LrCityDirectory {
  title: string
  description?: string
  items: Pick<LrRelatedItem, 'href' | 'text'>[]
}

// --- Hub / service-page format (p-s-m.js style) ---
/** Single benefit card for the hub page (icon, title, description) */
export interface PsmBenefit { icon: string; title: string; text: string }
/** Comparison table data — header row + body rows as 2-D string array */
export interface PsmComparisonTable { headers: string[]; rows: string[][] }

/** Single badge in the trust bar (Google Partner, ISO cert, client count, etc.) */
export interface LrTrustBadge { label: string; icon?: string }
/** Trust bar — strip immediately below hero with partner/cert/stat badges */
export interface LrTrustBar {
  prefix?: string   // "Trusted by 500+ businesses across India"
  badges: LrTrustBadge[]
}

/** City-specific proof section — used only on city landing pages (variant: 'city') */
export interface LrLocalCity {
  cityName: string
  headline: string
  subtext?: string
  coverageAreas?: string[]  // ["Koramangala", "Whitefield", "Electronic City"]
  stats?: { value: string; label: string }[]
  cta?: LrCta
}

/** Mid-page CTA strip — narrow banner between process and testimonials */
export interface LrMidCta {
  title: string
  text?: string
  cta?: LrCta          // preferred field name
  primaryCta?: LrCta   // alias used by migrated service content files
}

/**
 * Root page data object — passed directly to `<LandingPage data={…} />`.
 * All section keys are optional; the renderer skips any that are undefined.
 * `meta` and `breadcrumbs` are always required.
 */
export interface LandingPageData {
  // SEO (all required)
  meta: {
    title: string
    description: string
    canonical: string
    ogImage?: string
    keywords?: string
    ogTitle?: string
    jsonLd?: Record<string, unknown>[]
  }
  breadcrumbs: { label: string; href?: string }[]
  variant?: 'hub' | 'city' | 'pricing' | 'comparison'

  // Landing format (from landing-render.js / JSON files in assets/data/landing/)
  hero?: LrHero
  trustBar?: LrTrustBar
  intro?: LrIntro
  services?: LrServices
  pricing?: LrPricing | undefined
  pricingLink?: LrCta
  cityDirectory?: LrCityDirectory
  achievements?: LrAchievements
  tools?: LrTools
  whyChoose?: LrWhyChoose
  process?: LrProcess
  localCity?: LrLocalCity
  industries?: LrIndustries
  testimonials?: LrTestimonials
  faqs?: LrFaqs
  midCta?: LrMidCta
  finalCta?: LrFinalCta
  cta?: LrFinalCta
  related?: LrRelated
  serviceDetails?: {
    overview?: string
    additionalInfo?: string
    keyFeatures?: string[]
    comparisonTable?: PsmComparisonTable
    lastUpdated?: string
  }

  // Hub / service-page format (p-s-m.js / assets/data/services/)
  serviceHub?: {
    h1: string
    overview: string
    overviewShort?: string  // 2-3 line hero summary; falls back to overview if absent
    image?: string       // right-column poster image (desktop right, mobile below CTA)
    imageAlt?: string
    videoUrl?: string    // playable video — play button shown over image when set
    additionalInfo?: string
    lastUpdated?: string
    comparisonLastUpdated?: string  // shown below comparison table (data-driven)
    comparisonTable?: PsmComparisonTable
    keyBenefits?: string[]
    keyFeatures?: string[]
    benefitsWithProduct?: PsmBenefit[]
    faqs?: LrFaqItem[]
    trustStrip?: LrTrustBar
    serviceVideo?: { url: string; posterUrl?: string; caption?: string }
    whyChoose?: LrWhyChoose
    process?: LrProcess
    cityDirectory?: LrCityDirectory
    testimonials?: LrTestimonials
    proofLink?: LrCta
  }
}
