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
  videoRef?: string // poster image path — play button shown only when playable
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
}

export interface LrPlan {
  name: string
  price: string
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

export interface LrTestimonial { quote: string; name: string; role: string }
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

  // Landing format (from landing-render.js / JSON files in assets/data/landing/)
  hero?: LrHero
  intro?: LrIntro
  services?: LrServices
  pricing?: LrPricing
  achievements?: LrAchievements
  tools?: LrTools
  whyChoose?: LrWhyChoose
  process?: LrProcess
  industries?: LrIndustries
  testimonials?: LrTestimonials
  faqs?: LrFaqs
  finalCta?: LrFinalCta
  related?: LrRelated

  // Hub / service-page format (p-s-m.js / assets/data/services/)
  serviceHub?: {
    h1: string
    overview: string
    additionalInfo?: string
    lastUpdated?: string
    comparisonTable?: PsmComparisonTable
    keyBenefits?: string[]
    keyFeatures?: string[]
    benefitsWithProduct?: PsmBenefit[]
    faqs?: LrFaqItem[]
  }
}
