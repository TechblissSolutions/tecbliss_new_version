/**
 * Service hub content for /high-production-cinematic
 * Source: techbliss_v1/assets/data/services/high-production-cinematic.json
 * Legacy canonical: https://techbliss.in/high-production-cinematic.html
 * New canonical:    https://techbliss.in/high-production-cinematic
 */
import type { LandingPageData } from "@/types/landing";

export const highProductionCinematicData: LandingPageData = {
  meta: {
    title: "High Production Cinematic | TechBliss",
    description: "TechBliss specializes in high-production cinematic content — brand films and cinematic ads that create immersive, captivating visual experiences.",
    canonical: "https://techbliss.in/high-production-cinematic",
    ogImage: "/assets/img/gallery/high-production.jpg",
    ogTitle: "High Production Cinematic | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "High Production Cinematic | TechBliss",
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
        name: "High Production Cinematic | TechBliss",
        url: "https://techbliss.in/high-production-cinematic",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What industries benefit from high-production cinematic content?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Luxury, real estate, tourism, and flagship product launches tend to justify this investment most — categories where the emotional impression of premium visuals directly supports the brand's positioning.",
            },
          },
          {
            "@type": "Question",
            name: "Do you handle concept development and scripting?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, full creative development including scripting, storyboarding, and direction — the concept is developed before any filming happens, not improvised on set.",
            },
          },
          {
            "@type": "Question",
            name: "Can cinematic content be optimized for different platforms?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, though we'd flag upfront if a project's goals don't actually call for this level of production — matching the investment to the actual stakes matters more than defaulting to the most premium option.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "High-Production Cinematic Content",
      href: "/high-production-cinematic",
    },
  ],
  variant: 'hub',
  serviceDetails: {
    "overview": "This is the tier for a brand film or flagship advertisement where the production value itself is part of the message — a luxury property, a major product launch, a company's signature piece of content meant to run for years, not a quarter. Drone cinematography, color grading, and sound design get the time and budget that a routine promotional video wouldn't justify, because the goal here is a specific emotional impression, not just information delivery.",
    "additionalInfo": "This level of production isn't the right fit for every video need, and we'll say so directly — a routine product announcement doesn't need a cinematic brand film, and spending that budget there would be wasted. This service exists for the specific moments where the investment actually matches the stakes.",
    "keyFeatures": [
      "Cinematic Advertisements & Brand Films",
      "4K/8K Video Production & Drone Cinematography",
      "Advanced Motion Graphics & Visual Effects",
      "Storyboarding, Scriptwriting & Concept Development",
      "Post-Production Editing, Color Grading & Sound Design"
    ]
  },
  hero: {
    image: "/assets/img/gallery/high-production.jpg",
    imageAlt: "High-Production Cinematic Content - TechBliss",
    eyebrow: "High-Production Cinematic Content by TechBliss",
    titleHtml: "High-Production Cinematic Content",
    subheading: "TechBliss delivers end-to-end High-Production Cinematic Content — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "High-Production Cinematic Content Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Premium Visual Experience",
        text: "We craft high-definition, cinematic visuals that elevate your brand’s storytelling.",
      },
      {
        icon: "fas fa-headset",
        title: "Cutting-Edge Production Techniques",
        text: "Utilizing the latest filming, editing, and VFX technology to create breathtaking content.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for High-Production Cinematic Content?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Hollywood-Level Production",
        text: "Hollywood-Level Production – Stunning visuals with professional-grade equipment and techniques.",
      },
      {
        icon: "fas fa-cloud",
        title: "Compelling Storytelling",
        text: "Compelling Storytelling – Emotion-driven narratives that create lasting brand impressions.",
      },
      {
        icon: "fas fa-sync",
        title: "Multi-Platform Optimization",
        text: "Multi-Platform Optimization – Cinematic content tailored for web, social media, and broadcast.",
      },
      {
        icon: "fas fa-users",
        title: "Enhanced Brand Perception",
        text: "Enhanced Brand Perception – Elevate your brand’s identity with premium visual aesthetics.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "High Engagement & Conversion",
        text: "High Engagement & Conversion – Visually striking content that drives audience interaction.",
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
    title: "Frequently Asked Questions about High-Production Cinematic Content",
    items: [
      {
        question: "What industries benefit from high-production cinematic content?",
        answer: "Luxury, real estate, tourism, and flagship product launches tend to justify this investment most — categories where the emotional impression of premium visuals directly supports the brand's positioning.",
      },
      {
        question: "Do you handle concept development and scripting?",
        answer: "Yes, full creative development including scripting, storyboarding, and direction — the concept is developed before any filming happens, not improvised on set.",
      },
      {
        question: "Can cinematic content be optimized for different platforms?",
        answer: "Yes, though we'd flag upfront if a project's goals don't actually call for this level of production — matching the investment to the actual stakes matters more than defaulting to the most premium option.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your High-Production Cinematic Content Journey Today",
    text: "Let our certified experts handle your High-Production Cinematic Content implementation end-to-end.",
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
