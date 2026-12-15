/**
 * Service hub content for /inbound-content-marketing
 * Source: techbliss_v1/assets/data/services/inbound-content-marketing.json
 * Legacy canonical: https://techbliss.in/inbound-content-marketing.html
 * New canonical:    https://techbliss.in/inbound-content-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const inboundContentMarketingData: LandingPageData = {
  meta: {
    title: "Inbound Content Marketing | TechBliss",
    canonical: "https://techbliss.in/inbound-content-marketing",
    ogImage: "assets/img/products/inbound-content-marketing.jpeg",
    ogTitle: "Inbound Content Marketing | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Inbound Content Marketing | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Inbound Content Marketing | TechBliss",
        url: "https://techbliss.in/inbound-content-marketing",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does inbound content marketing drive business growth?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "By answering the questions your prospective customers are already searching for, content builds trust and organic traffic that compounds over time rather than disappearing the moment a campaign budget runs out.",
            },
          },
          {
            "@type": "Question",
            name: "What types of content do you create?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Blog articles, guides, whitepapers, and lead magnets — the format depends on which best demonstrates real expertise on a given topic rather than defaulting to one content type across everything.",
            },
          },
          {
            "@type": "Question",
            name: "Can inbound content marketing help with lead generation?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — well-targeted content is one of the more efficient lead-generation channels precisely because it earns attention rather than interrupting for it, though it works on a longer timeline than paid campaigns.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Inbound Content Marketing",
      href: "/inbound-content-marketing",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/inbound-content-marketing.jpeg",
    imageAlt: "Inbound Content Marketing - TechBliss",
    eyebrow: "Inbound Content Marketing by TechBliss",
    titleHtml: "Inbound Content Marketing",
    subheading: "TechBliss delivers end-to-end Inbound Content Marketing — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
    trustBadges: [
      {
        icon: "fas fa-check-circle",
        text: "Certified Experts",
      },
      {
        icon: "fas fa-headset",
        text: "24/7 Support",
      },
      {
        icon: "fas fa-shield-alt",
        text: "Secure & Compliant",
      },
      {
        icon: "fas fa-bolt",
        text: "Fast Deployment",
      },
    ],
    primaryCta: {
      text: "Get a Free Consultation",
      href: "#contact",
      icon: "fas fa-comments",
    },
    secondaryCta: {
      text: "View All Services",
      href: "/services",
      icon: "fas fa-th",
    },
  },
  trustBar: {
    prefix: "Trusted by 500+ businesses across India",
    badges: [
      {
        label: "Certified Partner",
        icon: "fas fa-award",
      },
      {
        label: "13+ Years Experience",
        icon: "fas fa-clock",
      },
      {
        label: "500+ Clients Served",
        icon: "fas fa-users",
      },
      {
        label: "24/7 Support",
        icon: "fas fa-headset",
      },
      {
        label: "Pan-India Coverage",
        icon: "fas fa-map-marker-alt",
      },
    ],
  },
  services: {
    eyebrow: "What We Provide",
    title: "Inbound Content Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Content That Converts",
        text: "Engage your audience with valuable content that builds trust and drives sales.",
      },
      {
        icon: "fas fa-headset",
        title: "Scalable & Evergreen Marketing",
        text: "Create high-impact content that continues to attract and convert leads over time.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Inbound Content Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Increased Organic Traffic",
        body: "Increased Organic Traffic – SEO-optimized content that ranks higher in search engines.",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Brand Authority",
        body: "Enhanced Brand Authority – Position your brand as a thought leader in your industry.",
      },
      {
        icon: "fas fa-sync",
        title: "Lead Nurturing & Engagement",
        body: "Lead Nurturing & Engagement – Convert visitors into loyal customers with valuable content.",
      },
      {
        icon: "fas fa-users",
        title: "Multi-Platform Reach",
        body: "Multi-Platform Reach – Distribute content across blogs, social media, email, and more.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Data-Driven Optimization",
        body: "Data-Driven Optimization – Improve content strategy with performance analytics and insights.",
      },
    ],
  },
  process: {
    eyebrow: "How It Works",
    title: "Our Proven Delivery Process",
    steps: [
      {
        number: "01",
        title: "Discovery & Assessment",
        text: "We evaluate your current setup, business goals, and technical requirements to design the right solution.",
      },
      {
        number: "02",
        title: "Solution Design",
        text: "Our architects create a tailored plan covering deployment, security, integrations, and training.",
      },
      {
        number: "03",
        title: "Implementation",
        text: "We deploy, configure, and test everything — with zero disruption to your ongoing operations.",
      },
      {
        number: "04",
        title: "Support & Optimization",
        text: "Post-launch, our team is available 24/7 to handle issues and continuously optimize your setup.",
      },
    ],
  },
  testimonials: {
    eyebrow: "What Our Clients Say",
    title: "Trusted Across India",
    items: [
      {
        name: "Rajesh M.",
        company: "Manufacturing Co., Pune",
        text: "TechBliss handled our Inbound Content Marketing rollout without any downtime. Highly recommended.",
        rating: 5,
      },
      {
        name: "Priya S.",
        company: "SaaS Startup, Bangalore",
        text: "Professional team, fast deployment, and excellent post-sales support. TechBliss is our go-to partner.",
        rating: 5,
      },
      {
        name: "Amit K.",
        company: "Logistics Firm, Delhi",
        text: "Their expertise in Inbound Content Marketing saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Inbound Content Marketing",
    items: [
      {
        question: "How does inbound content marketing drive business growth?",
        answer: "By answering the questions your prospective customers are already searching for, content builds trust and organic traffic that compounds over time rather than disappearing the moment a campaign budget runs out.",
      },
      {
        question: "What types of content do you create?",
        answer: "Blog articles, guides, whitepapers, and lead magnets — the format depends on which best demonstrates real expertise on a given topic rather than defaulting to one content type across everything.",
      },
      {
        question: "Can inbound content marketing help with lead generation?",
        answer: "Yes — well-targeted content is one of the more efficient lead-generation channels precisely because it earns attention rather than interrupting for it, though it works on a longer timeline than paid campaigns.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Inbound Content Marketing Journey Today",
    text: "Let our certified experts handle your Inbound Content Marketing implementation end-to-end.",
    primaryCta: {
      text: "Book a Free Consultation",
      href: "#contact",
      icon: "fas fa-calendar-check",
    },
    secondaryCta: {
      text: "Call Us Now",
      href: "tel:+919311002702",
      icon: "fas fa-phone",
    },
  },
  finalCta: {
    eyebrow: "Get in Touch",
    title: "Talk to a TechBliss Expert",
    text: "Our team is available Monday–Saturday, 9am–7pm IST. Reach us by phone, email, or the form below.",
    primaryCta: {
      text: "Contact Us Now",
      href: "#contact",
      icon: "fas fa-envelope",
    },
  },
  related: {
    title: "Related Services",
    items: [
      {
        title: "Google Workspace",
        href: "/google-workspace",
        icon: "fas fa-th",
      },
      {
        title: "Microsoft 365",
        href: "/microsoft-365",
        icon: "fab fa-microsoft",
      },
      {
        title: "AWS Cloud",
        href: "/aws",
        icon: "fab fa-aws",
      },
      {
        title: "Managed Support",
        href: "/managed-support",
        icon: "fas fa-headset",
      },
    ],
  },
};
