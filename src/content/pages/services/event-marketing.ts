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
    ogImage: "/assets/img/gallery/event-marketing.png",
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
  variant: 'hub',
  serviceDetails: {
    "overview": "A product launch or corporate conference lives or dies on details that are easy to overlook until they go wrong — the registration flow, the run-of-show timing, whether the promotion actually reaches the audience you want in the room. We plan the full event from concept through execution: audience targeting and promotion beforehand, on-the-ground coordination during, and follow-up outreach to attendees after, rather than treating the event day itself as the entire scope.",
    "additionalInfo": "The value of an event compounds after it ends if the follow-up is handled properly — attendee contact information and engagement data are worth little sitting unused, so we build a post-event retargeting and outreach plan into the event strategy from the start, not as an afterthought once it's over.",
    "keyFeatures": [
      "Event Planning & Strategy",
      "Brand Activation & Live Experiences",
      "Social Media & Influencer Marketing",
      "Real-Time Audience Engagement",
      "Post-Event Analysis & Retargeting"
    ]
  },
  hero: {
    image: "/assets/img/gallery/event-marketing.png",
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
        text: "Increased Brand Awareness – Boost visibility through dynamic event marketing strategies.",
      },
      {
        icon: "fas fa-cloud",
        title: "Audience Engagement",
        text: "Audience Engagement – Captivate and interact with attendees effectively.",
      },
      {
        icon: "fas fa-sync",
        title: "Data-Driven Approach",
        text: "Data-Driven Approach – Utilize analytics to measure event success and ROI.",
      },
      {
        icon: "fas fa-users",
        title: "Seamless Execution",
        text: "Seamless Execution – End-to-end event marketing solutions tailored to your goals.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Innovative Promotion Techniques",
        text: "Innovative Promotion Techniques – Leverage social media, email campaigns, and influencer marketing.",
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
        text: "Google Workspace",
        href: "/google-workspace",
        icon: "fas fa-th",
      },
      {
        text: "Microsoft 365",
        href: "/microsoft-365",
        icon: "fab fa-microsoft",
      },
      {
        text: "AWS Cloud",
        href: "/aws",
        icon: "fab fa-aws",
      },
      {
        text: "Managed Support",
        href: "/managed-support",
        icon: "fas fa-headset",
      },
    ],
  },
};
