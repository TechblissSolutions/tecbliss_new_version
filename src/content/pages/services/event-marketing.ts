/**
 * Service hub content for /event-marketing
 * Source: techbliss_v1/assets/data/services/event-marketing.json
 * Legacy canonical: https://techbliss.in/event-marketing.html
 * New canonical:    https://techbliss.in/event-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const eventMarketingData: LandingPageData = {
  meta: {
    title: "Event Marketing Services | TechBliss",
    description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
    canonical: "https://techbliss.in/event-marketing",
    keywords: "event marketing, corporate events, product launches, event branding, digital event promotion, live audience engagement, influencer collaborations, TechBliss events",
    ogImage: "assets/img/products/event-marketing.jpeg",
    ogTitle: "Event Marketing Services | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Event Marketing Services | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Event Marketing Services | TechBliss Solution",
        url: "https://techbliss.in/event-marketing",
        description: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of events do you specialize in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Corporate conferences, product launches, and brand activations — for trade show and exhibition booths specifically, see our dedicated Exhibition Marketing service.",
            },
          },
          {
            "@type": "Question",
            name: "How can event marketing help my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A well-run event generates both immediate engagement and a list of genuinely interested contacts to follow up with afterward — the follow-up is where a lot of the actual value gets realized.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide post-event analytics?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, attendance, engagement, and conversion tracking feed directly into the post-event outreach plan rather than sitting in a report nobody acts on.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Event Marketing",
      href: "/event-marketing",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/event-marketing.jpeg",
    imageAlt: "Event Marketing - TechBliss",
    eyebrow: "Event Marketing by TechBliss",
    titleHtml: "Event Marketing",
    subheading: "Create unforgettable brand experiences with TechBliss's Event Marketing — strategic planning, branding, and live engagement for conferences and launches.",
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
    title: "Event Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Targeted Event Campaigns",
        text: "Ensure your brand reaches the right audience with customized marketing strategies.",
      },
      {
        icon: "fas fa-headset",
        title: "Full-Service Event Management",
        text: "From concept to execution, we manage all aspects of your event marketing.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Event Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Increased Brand Awareness",
        body: "Increased Brand Awareness – Boost visibility through dynamic event marketing strategies.",
      },
      {
        icon: "fas fa-cloud",
        title: "Audience Engagement",
        body: "Audience Engagement – Captivate and interact with attendees effectively.",
      },
      {
        icon: "fas fa-sync",
        title: "Data-Driven Approach",
        body: "Data-Driven Approach – Utilize analytics to measure event success and ROI.",
      },
      {
        icon: "fas fa-users",
        title: "Seamless Execution",
        body: "Seamless Execution – End-to-end event marketing solutions tailored to your goals.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Innovative Promotion Techniques",
        body: "Innovative Promotion Techniques – Leverage social media, email campaigns, and influencer marketing.",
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
        text: "TechBliss handled our Event Marketing rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Event Marketing saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Event Marketing",
    items: [
      {
        question: "What types of events do you specialize in?",
        answer: "Corporate conferences, product launches, and brand activations — for trade show and exhibition booths specifically, see our dedicated Exhibition Marketing service.",
      },
      {
        question: "How can event marketing help my business?",
        answer: "A well-run event generates both immediate engagement and a list of genuinely interested contacts to follow up with afterward — the follow-up is where a lot of the actual value gets realized.",
      },
      {
        question: "Do you provide post-event analytics?",
        answer: "Yes, attendance, engagement, and conversion tracking feed directly into the post-event outreach plan rather than sitting in a report nobody acts on.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Event Marketing Journey Today",
    text: "Let our certified experts handle your Event Marketing implementation end-to-end.",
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
