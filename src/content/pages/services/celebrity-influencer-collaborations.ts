/**
 * Service hub content for /celebrity-influencer-collaborations
 * Source: techbliss_v1/assets/data/services/celebrity-influencer-collaborations.json
 * Legacy canonical: https://techbliss.in/celebrity-influencer-collaborations.html
 * New canonical:    https://techbliss.in/celebrity-influencer-collaborations
 */
import type { LandingPageData } from "@/types/landing";

export const celebrityInfluencerCollaborationsData: LandingPageData = {
  meta: {
    title: "Celebrity Influencer Collaborations | TechBliss",
    description: "Boost brand reach with TechBliss's celebrity and influencer collaborations — tailored partnerships and sponsored campaigns that drive engagement.",
    canonical: "https://techbliss.in/celebrity-influencer-collaborations",
    ogImage: "/assets/img/gallery/celebrity-endosment.webp",
    ogTitle: "Celebrity Influencer Collaborations | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Celebrity Influencer Collaborations | TechBliss",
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
        name: "Celebrity Influencer Collaborations | TechBliss",
        url: "https://techbliss.in/celebrity-influencer-collaborations",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do you select the right influencers or celebrities for my brand?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Audience overlap with your actual target customer is the first filter, ahead of follower count — a smaller, relevant audience typically outperforms a large but disconnected one.",
            },
          },
          {
            "@type": "Question",
            name: "Which platforms are best for influencer collaborations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Depends entirely on where your specific audience already spends time — Instagram and YouTube suit different campaign types than LinkedIn does.",
            },
          },
          {
            "@type": "Question",
            name: "How do you measure the success of influencer collaborations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Engagement and reach matter, but conversions and actual attributable traffic are weighted more heavily, since a high-reach post that drives no action isn't the goal.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Celebrity & Influencer Collaborations",
      href: "/celebrity-influencer-collaborations",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Where our Social Media Marketing service builds your brand's own audience over time, this is about borrowing someone else's — a well-matched influencer or public figure lending their existing trust to your brand for a specific campaign. The match matters more than follower count: an influencer with a smaller but highly relevant audience usually converts better than a huge account with no real connection to your industry.",
    "additionalInfo": "We vet fit before reach — an endorsement from someone whose audience doesn't actually overlap with your target customer looks impressive in a report but rarely drives real business results. Relevance to your specific audience is the filter we apply first.",
    "keyFeatures": [
      "Influencer & Celebrity Partnerships",
      "Sponsored Social Media Campaigns",
      "Live Streams, Webinars, & Product Launches",
      "Brand Endorsements & Collaborations",
      "Performance Tracking & ROI Analysis"
    ]
  },
  hero: {
    image: "/assets/img/gallery/celebrity-endosment.webp",
    imageAlt: "Celebrity & Influencer Collaborations - TechBliss",
    eyebrow: "Celebrity & Influencer Collaborations by TechBliss",
    titleHtml: "Celebrity & Influencer Collaborations",
    subheading: "TechBliss delivers end-to-end Celebrity & Influencer Collaborations — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Celebrity & Influencer Collaborations Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Authentic Brand Storytelling",
        text: "Leverage influencer credibility to create relatable and engaging brand narratives.",
      },
      {
        icon: "fas fa-headset",
        title: "High-Impact Campaigns",
        text: "Strategically designed influencer collaborations to maximize brand exposure and sales.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Celebrity & Influencer Collaborations?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Massive Reach",
        text: "Massive Reach – Tap into a celebrity's or influencer’s audience to expand brand visibility.",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Credibility",
        text: "Enhanced Credibility – Build trust with endorsements from trusted public figures.",
      },
      {
        icon: "fas fa-sync",
        title: "High Engagement",
        text: "High Engagement – Drive audience interaction and conversions through influencer content.",
      },
      {
        icon: "fas fa-users",
        title: "Multi-Platform Exposure",
        text: "Multi-Platform Exposure – Leverage Instagram, YouTube, TikTok, and more.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Targeted Campaigns",
        text: "Targeted Campaigns – Connect with the right audience through relevant influencers.",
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
    title: "Frequently Asked Questions about Celebrity & Influencer Collaborations",
    items: [
      {
        question: "How do you select the right influencers or celebrities for my brand?",
        answer: "Audience overlap with your actual target customer is the first filter, ahead of follower count — a smaller, relevant audience typically outperforms a large but disconnected one.",
      },
      {
        question: "Which platforms are best for influencer collaborations?",
        answer: "Depends entirely on where your specific audience already spends time — Instagram and YouTube suit different campaign types than LinkedIn does.",
      },
      {
        question: "How do you measure the success of influencer collaborations?",
        answer: "Engagement and reach matter, but conversions and actual attributable traffic are weighted more heavily, since a high-reach post that drives no action isn't the goal.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Celebrity & Influencer Collaborations Journey Today",
    text: "Let our certified experts handle your Celebrity & Influencer Collaborations implementation end-to-end.",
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
