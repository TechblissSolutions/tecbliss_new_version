/**
 * Service hub content for /social-media-marketing-solution
 * Source: techbliss_v1/assets/data/services/social-media-marketing-solution.json
 * Legacy canonical: https://techbliss.in/social-media-marketing-solution.html
 * New canonical:    https://techbliss.in/social-media-marketing-solution
 */
import type { LandingPageData } from "@/types/landing";

export const socialMediaMarketingSolutionData: LandingPageData = {
  meta: {
    title: "Social Media Marketing Solution | TechBliss",
    description: "Grow your brand with TechBliss SMM services — content creation, paid ads, management, and analytics across Facebook, Instagram, LinkedIn.",
    canonical: "https://techbliss.in/social-media-marketing-solution",
    ogImage: "/assets/img/gallery/social-media-marketing.jpg",
    ogTitle: "Social Media Marketing Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Social Media Marketing Solution | TechBliss",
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
        name: "Social Media Marketing Solution | TechBliss",
        url: "https://techbliss.in/social-media-marketing-solution",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which social media platforms do you manage?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Facebook, Instagram, LinkedIn, Pinterest, and YouTube — though we'd rather run two platforms well than five poorly, so we start by narrowing to where your actual audience spends time.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide paid advertising services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Paid campaigns are handled under our Performance Marketing service specifically, since paid acquisition and organic content strategy need different metrics and different planning.",
            },
          },
          {
            "@type": "Question",
            name: "How do you measure social media success?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Engagement and follower growth matter, but we weight actual outcomes — website clicks, inquiries, saved posts — more heavily than vanity metrics that look good without driving anything.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Social Media Marketing (SMM)",
      href: "/social-media-marketing-solution",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "A business posting the same content across Instagram, LinkedIn, and Facebook usually gets mediocre results on all three, because each platform's audience expects something different — LinkedIn rewards industry insight, Instagram rewards visual storytelling, and treating them identically leaves both underperforming. We build a content approach specific to which platforms your actual audience uses, rather than spreading the same posts everywhere out of habit.",
    "additionalInfo": "Consistency matters more than volume — a steady, well-planned posting rhythm outperforms a burst of content followed by weeks of silence. We work from a content calendar built around your business's actual events and offerings, not generic filler posts scheduled just to keep the account active.",
    "keyFeatures": [
      "Social Media Account Setup & Management",
      "Content Creation (Posts, Graphics, Videos)",
      "Paid Advertising (Facebook, Instagram, LinkedIn, Twitter)",
      "Influencer & Community Engagement Strategies",
      "24/7 Monitoring & Performance Analytics"
    ]
  },
  hero: {
    image: "/assets/img/gallery/social-media-marketing.jpg",
    imageAlt: "Social Media Marketing (SMM) - TechBliss",
    eyebrow: "Social Media Marketing (SMM) by TechBliss",
    titleHtml: "Social Media Marketing (SMM)",
    subheading: "TechBliss delivers end-to-end Social Media Marketing (SMM) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Social Media Marketing (SMM) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Engaging & Impactful Campaigns",
        text: "Create compelling content and ads to captivate your audience.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Social Media Monitoring",
        text: "Ensure real-time engagement and reputation management with expert support.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Social Media Marketing (SMM)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Increased Brand Awareness",
        text: "Increased Brand Awareness – Expand your reach on social media platforms",
      },
      {
        icon: "fas fa-cloud",
        title: "Higher Engagement",
        text: "Higher Engagement – Build strong relationships with your target audience",
      },
      {
        icon: "fas fa-sync",
        title: "Lead Generation",
        text: "Lead Generation – Drive more sales and inquiries through targeted campaigns",
      },
      {
        icon: "fas fa-users",
        title: "Analytics & Optimization",
        text: "Analytics & Optimization – Track performance and improve results",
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
    title: "Frequently Asked Questions about Social Media Marketing (SMM)",
    items: [
      {
        question: "Which social media platforms do you manage?",
        answer: "Facebook, Instagram, LinkedIn, Pinterest, and YouTube — though we'd rather run two platforms well than five poorly, so we start by narrowing to where your actual audience spends time.",
      },
      {
        question: "Do you provide paid advertising services?",
        answer: "Paid campaigns are handled under our Performance Marketing service specifically, since paid acquisition and organic content strategy need different metrics and different planning.",
      },
      {
        question: "How do you measure social media success?",
        answer: "Engagement and follower growth matter, but we weight actual outcomes — website clicks, inquiries, saved posts — more heavily than vanity metrics that look good without driving anything.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Social Media Marketing (SMM) Journey Today",
    text: "Let our certified experts handle your Social Media Marketing (SMM) implementation end-to-end.",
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
