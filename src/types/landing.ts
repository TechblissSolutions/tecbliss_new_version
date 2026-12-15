// Shared TypeScript types for the landing/service page data format.
// Mirrors the JSON schema used by landing-render.js and p-s-m.js in v1.

export interface LrCta { text: string; href: string; icon?: string }
export interface LrIcon { icon: string; text: string; href?: string }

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

export interface LrIntroCard { icon: string; title: string; text: string }
export interface LrIntro {
  eyebrow?: string
  title: string
  text: string
  cards?: LrIntroCard[]
}

export interface LrServiceItem { icon: string; title: string; text: string }
export interface LrServices {
  eyebrow?: string
  title: string
  items: LrServiceItem[]
  layout?: 'grid' | 'light'  // 'grid' = dark card grid (default); 'light' = light background rows
}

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
export interface LrPricing {
  eyebrow?: string
  title: string
  text?: string
  plans: LrPlan[]
}

export interface LrAchievement { value: string; label: string }
export interface LrAchievements {
  eyebrow?: string
  title: string
  items: LrAchievement[]
}

export interface LrTools {
  eyebrow?: string
  title: string
  items: { icon: string; text: string }[]
}

export interface LrWhyChooseItem { icon: string; title: string; text: string }
export interface LrWhyChoose {
  eyebrow?: string
  title: string
  text?: string
  cta?: LrCta
  items: LrWhyChooseItem[]
}

export interface LrProcessStep { title: string; text: string }
export interface LrProcess {
  eyebrow?: string
  title: string
  steps: LrProcessStep[]
}

export interface LrIndustries {
  eyebrow?: string
  title: string
  items: { icon: string; text: string }[]
}

export interface LrTestimonial {
  quote: string
  name: string
  role: string
  company?: string
  city?: string
  stars?: number  // 1-5, default 5
}
export interface LrTestimonials {
  eyebrow?: string
  title: string
  items: LrTestimonial[]
}

export interface LrFaqItem { question: string; answer: string }
export interface LrFaqs {
  title?: string
  items: LrFaqItem[]
}

export interface LrFinalCta {
  title: string
  text?: string
  primaryCta: LrCta
  secondaryCta?: LrCta
}

export interface LrRelatedItem { icon: string; text: string; href: string }
export interface LrRelated {
  title: string
  items: LrRelatedItem[]
}

// --- Hub / service-page format (p-s-m.js style) ---
export interface PsmBenefit { icon: string; title: string; text: string }
export interface PsmComparisonTable { headers: string[]; rows: string[][] }

// Trust bar — immediately below hero (Google Partner, certifications, client count)
export interface LrTrustBadge { label: string; icon?: string }
export interface LrTrustBar {
  prefix?: string   // "Trusted by 500+ businesses across India"
  badges: LrTrustBadge[]
}

// Local city signals — city-specific proof for city landing pages
export interface LrLocalCity {
  cityName: string
  headline: string
  subtext?: string
  coverageAreas?: string[]  // ["Koramangala", "Whitefield", "Electronic City"]
  stats?: { value: string; label: string }[]
  cta?: LrCta
}

// Mid-page CTA — narrow strip between process and testimonials
export interface LrMidCta {
  title: string
  text?: string
  cta: LrCta
}

// Unified page data — either shape can be present, sections are optional
export interface LandingPageData {
  // SEO (all required)
  meta: {
    title: string
    description: string
    canonical: string
    ogImage?: string
    keywords?: string
    jsonLd?: Record<string, unknown>[]
  }
  breadcrumbs: { label: string; href?: string }[]
  variant?: 'hub' | 'city'

  // Landing format (from landing-render.js / JSON files in assets/data/landing/)
  hero?: LrHero
  trustBar?: LrTrustBar
  intro?: LrIntro
  services?: LrServices
  pricing?: LrPricing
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
  related?: LrRelated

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
    cityDirectory?: { title: string; description?: string; items: { text: string; href: string }[] }
    testimonials?: LrTestimonials
  }
}
