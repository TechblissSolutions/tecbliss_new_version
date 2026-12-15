/**
 * Service hub content for /exhibition-marketing
 * Source: techbliss_v1/assets/data/services/exhibition-marketing.json
 * Legacy canonical: https://techbliss.in/exhibition-marketing.html
 * New canonical:    https://techbliss.in/exhibition-marketing
 */
import type { LandingPageData } from "@/types/landing";

export const exhibitionMarketingData: LandingPageData = {
  meta: {
    title: "Exhibition & Trade Show Marketing | TechBliss",
    description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
    canonical: "https://techbliss.in/exhibition-marketing",
    keywords: "exhibition marketing, trade show marketing, expo booth design, booth branding, exhibition promotions, interactive booth experiences, lead generation, TechBliss exhibition services",
    ogImage: "assets/img/products/exhibition-marketing.jpeg",
    ogTitle: "Exhibition Marketing Services | TechBliss Solution",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Exhibition Marketing Services | TechBliss Solution",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Exhibition Marketing Services | TechBliss Solution",
        url: "https://techbliss.in/exhibition-marketing",
        description: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do you ensure a successful exhibition marketing campaign?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A booth design that stops the right people, plus a lead capture and follow-up process that actually gets used after the show — most exhibition marketing fails on the follow-up, not the booth itself.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer customized booth design services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, booth design is built around your specific brand and the space and budget available for a given show.",
            },
          },
          {
            "@type": "Question",
            name: "How do you measure the success of an exhibition marketing campaign?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Footfall and engagement matter, but qualified leads captured and follow-up conversion rate are the numbers that actually reflect ROI.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Exhibition Marketing",
      href: "/exhibition-marketing",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/exhibition-marketing.jpeg",
    imageAlt: "Exhibition Marketing - TechBliss",
    eyebrow: "Exhibition Marketing by TechBliss",
    titleHtml: "Exhibition Marketing",
    subheading: "Stand out at trade shows with TechBliss's Exhibition Marketing — booth design, branding, digital promos, and interactive experiences that drive leads.",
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
    title: "Exhibition Marketing Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Eye-Catching Booth Designs",
        text: "Attract visitors with innovative and visually compelling exhibition setups.",
      },
      {
        icon: "fas fa-headset",
        title: "Maximized Audience Interaction",
        text: "Utilize cutting-edge marketing tactics to engage attendees and convert them into leads.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Exhibition Marketing?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "High Visibility",
        body: "High Visibility – Get noticed with an impactful exhibition presence.",
      },
      {
        icon: "fas fa-cloud",
        title: "Lead Generation",
        body: "Lead Generation – Capture potential clients through strategic booth marketing.",
      },
      {
        icon: "fas fa-sync",
        title: "Immersive Experience",
        body: "Immersive Experience – Engage attendees with interactive displays and demos.",
      },
      {
        icon: "fas fa-users",
        title: "End-to-End Management",
        body: "End-to-End Management – From setup to post-event follow-ups, we handle it all.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Data-Driven Insights",
        body: "Data-Driven Insights – Optimize your exhibition marketing with performance tracking.",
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
        text: "TechBliss handled our Exhibition Marketing rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Exhibition Marketing saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Exhibition Marketing",
    items: [
      {
        question: "How do you ensure a successful exhibition marketing campaign?",
        answer: "A booth design that stops the right people, plus a lead capture and follow-up process that actually gets used after the show — most exhibition marketing fails on the follow-up, not the booth itself.",
      },
      {
        question: "Do you offer customized booth design services?",
        answer: "Yes, booth design is built around your specific brand and the space and budget available for a given show.",
      },
      {
        question: "How do you measure the success of an exhibition marketing campaign?",
        answer: "Footfall and engagement matter, but qualified leads captured and follow-up conversion rate are the numbers that actually reflect ROI.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Exhibition Marketing Journey Today",
    text: "Let our certified experts handle your Exhibition Marketing implementation end-to-end.",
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
