/**
 * Service hub content for /commercial-corporate-videos
 * Source: techbliss_v1/assets/data/services/commercial-corporate-videos.json
 * Legacy canonical: https://techbliss.in/commercial-corporate-videos.html
 * New canonical:    https://techbliss.in/commercial-corporate-videos
 */
import type { LandingPageData } from "@/types/landing";

export const commercialCorporateVideosData: LandingPageData = {
  meta: {
    title: "Commercial Corporate Videos | TechBliss",
    description: "Elevate your brand with TechBliss's commercial & corporate video production — promotional ads, company profiles, and product-launch videos.",
    canonical: "https://techbliss.in/commercial-corporate-videos",
    ogImage: "/assets/img/gallery/corporate-video.jpeg",
    ogTitle: "Commercial Corporate Videos | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Commercial Corporate Videos | TechBliss",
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
        name: "Commercial Corporate Videos | TechBliss",
        url: "https://techbliss.in/commercial-corporate-videos",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What types of corporate videos do you produce?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Company profiles, training and onboarding videos, testimonials, and event coverage — the structure and tone are built around who's actually watching each one.",
            },
          },
          {
            "@type": "Question",
            name: "Can you help with video scriptwriting and concept development?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — script and structure come before filming, since a well-organized script does more for a corporate video's effectiveness than production polish alone.",
            },
          },
          {
            "@type": "Question",
            name: "How can commercial videos benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A clear, well-produced video communicates faster than a written document for things like company profiles or training material, which is where this format earns its cost.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Commercial & Corporate Videos",
      href: "/commercial-corporate-videos",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "Not every video needs to be a viral social clip or a cinematic brand film — a company profile for a sales deck, an internal training video, or client testimonial footage all serve a specific business purpose that just needs to look professional and communicate clearly. We produce that category of video with the audience and goal in mind: an investor pitch video and an onboarding training video have different pacing and tone needs, even though both fall under corporate video.",
    "additionalInfo": "Scriptwriting and structure matter more than visual flourish for this kind of video — a training video that's disorganized wastes the viewer's time regardless of how well it's shot. We plan the content structure before filming, not as an edit-stage afterthought.",
    "keyFeatures": [
      "Corporate Branding & Promotional Videos",
      "Product Launch & Explainer Videos",
      "Training & Internal Communication Videos",
      "Testimonial & Case Study Videos",
      "Cinematic Video Production & Editing"
    ]
  },
  hero: {
    image: "/assets/img/gallery/corporate-video.jpeg",
    imageAlt: "Commercial & Corporate Videos - TechBliss",
    eyebrow: "Commercial & Corporate Videos by TechBliss",
    titleHtml: "Commercial & Corporate Videos",
    subheading: "TechBliss delivers end-to-end Commercial & Corporate Videos — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Commercial & Corporate Videos Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "High-Quality Production",
        text: "We deliver professionally shot and edited videos with cinematic storytelling techniques.",
      },
      {
        icon: "fas fa-headset",
        title: "Custom Video Strategies",
        text: "Tailored video content designed to meet your specific business goals and target audience.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Commercial & Corporate Videos?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Professional Brand Image",
        text: "Professional Brand Image – Elevate your brand with high-quality corporate storytelling.",
      },
      {
        icon: "fas fa-cloud",
        title: "Engaging & Impactful",
        text: "Engaging & Impactful – Capture audience attention with dynamic video content.",
      },
      {
        icon: "fas fa-sync",
        title: "Versatile Use",
        text: "Versatile Use – Perfect for marketing, training, recruitment, and corporate presentations.",
      },
      {
        icon: "fas fa-users",
        title: "Multi-Platform Optimization",
        text: "Multi-Platform Optimization – Tailored videos for websites, social media, and business presentations.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "High Conversion Rates",
        text: "High Conversion Rates – Videos drive higher engagement and customer trust.",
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
    title: "Frequently Asked Questions about Commercial & Corporate Videos",
    items: [
      {
        question: "What types of corporate videos do you produce?",
        answer: "Company profiles, training and onboarding videos, testimonials, and event coverage — the structure and tone are built around who's actually watching each one.",
      },
      {
        question: "Can you help with video scriptwriting and concept development?",
        answer: "Yes — script and structure come before filming, since a well-organized script does more for a corporate video's effectiveness than production polish alone.",
      },
      {
        question: "How can commercial videos benefit my business?",
        answer: "A clear, well-produced video communicates faster than a written document for things like company profiles or training material, which is where this format earns its cost.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Commercial & Corporate Videos Journey Today",
    text: "Let our certified experts handle your Commercial & Corporate Videos implementation end-to-end.",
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
