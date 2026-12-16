/**
 * Service hub content for /outreach-campaign
 * Source: techbliss_v1/assets/data/services/outreach-campaign.json
 * Legacy canonical: https://techbliss.in/outreach-campaign.html
 * New canonical:    https://techbliss.in/outreach-campaign
 */
import type { LandingPageData } from "@/types/landing";

export const outreachCampaignData: LandingPageData = {
  meta: {
    title: "Outreach Campaign | TechBliss",
    description: "Boost your brand with TechBliss Ad Campaign Services — high-converting Google, Meta, and LinkedIn ads with expert targeting.",
    canonical: "https://techbliss.in/outreach-campaign",
    ogImage: "/assets/img/gallery/hero_18_2.jpg",
    ogTitle: "Outreach Campaign | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Outreach Campaign | TechBliss",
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
        name: "Outreach Campaign | TechBliss",
        url: "https://techbliss.in/outreach-campaign",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What industries can benefit from Outreach Campaigns?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "B2B businesses tend to see the strongest results, since outreach works best when there's a clearly defined target list of companies or roles worth reaching directly.",
            },
          },
          {
            "@type": "Question",
            name: "How do you ensure high engagement rates?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Segmented targeting and messaging relevant to each recipient's actual situation, paired with a structured follow-up sequence rather than a single message left to sink or swim on its own.",
            },
          },
          {
            "@type": "Question",
            name: "Can we track campaign performance in real-time?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, open rates, reply rates, and which messages are actually landing get tracked so the approach can be adjusted mid-campaign instead of only reviewed after it ends.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Outreach Campaign",
      href: "/outreach-campaign",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "This is the proactive counterpart to lead generation — instead of waiting for people to find you through a landing page, we reach out directly to a defined target list via email and LinkedIn. It only works if the messaging is genuinely personalized to the recipient, which is why campaigns are built around specific segments and relevant hooks rather than one generic message blasted to a purchased list.",
    "additionalInfo": "Response rates on cold outreach live and die on the follow-up sequence, not just the first message — most replies come from the second or third touch, not the initial email. Campaigns are structured with that in mind rather than treating outreach as a single send-and-hope effort.",
    "keyFeatures": [
      "Personalized Email & LinkedIn Outreach",
      "Influencer & Partnership Collaborations",
      "AI-Powered Lead Scoring & Targeting",
      "Automated Follow-Ups & Drip Campaigns",
      "Performance Analytics & Campaign Optimization"
    ]
  },
  hero: {
    image: "/assets/img/gallery/hero_18_2.jpg",
    imageAlt: "Outreach Campaign - TechBliss",
    eyebrow: "Outreach Campaign by TechBliss",
    titleHtml: "Grow Your Business with Ad Campaign",
    subheading: "TechBliss delivers end-to-end Outreach Campaign — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Outreach Campaign Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Highly Targeted Campaigns",
        text: "We craft customized outreach campaigns to engage your ideal audience effectively.",
      },
      {
        icon: "fas fa-headset",
        title: "Data-Driven Performance Tracking",
        text: "AI-powered insights help optimize outreach efforts for better results.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Outreach Campaign?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Targeted Engagement",
        text: "Targeted Engagement – Reach the right audience with personalized communication.",
      },
      {
        icon: "fas fa-cloud",
        title: "Multi-Channel Strategy",
        text: "Multi-Channel Strategy – Use email, social media, and influencer marketing effectively.",
      },
      {
        icon: "fas fa-sync",
        title: "Increased Lead Conversion",
        text: "Increased Lead Conversion – Generate high-quality leads with optimized outreach.",
      },
      {
        icon: "fas fa-users",
        title: "Brand Awareness Growth",
        text: "Brand Awareness Growth – Enhance visibility through strategic campaigns.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "AI-Driven Insights",
        text: "AI-Driven Insights – Improve results with analytics and performance tracking.",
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
    title: "Frequently Asked Questions about Outreach Campaign",
    items: [
      {
        question: "What industries can benefit from Outreach Campaigns?",
        answer: "B2B businesses tend to see the strongest results, since outreach works best when there's a clearly defined target list of companies or roles worth reaching directly.",
      },
      {
        question: "How do you ensure high engagement rates?",
        answer: "Segmented targeting and messaging relevant to each recipient's actual situation, paired with a structured follow-up sequence rather than a single message left to sink or swim on its own.",
      },
      {
        question: "Can we track campaign performance in real-time?",
        answer: "Yes, open rates, reply rates, and which messages are actually landing get tracked so the approach can be adjusted mid-campaign instead of only reviewed after it ends.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Outreach Campaign Journey Today",
    text: "Let our certified experts handle your Outreach Campaign implementation end-to-end.",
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
