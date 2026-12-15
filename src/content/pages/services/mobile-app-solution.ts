/**
 * Service hub content for /mobile-app-solution
 * Source: techbliss_v1/assets/data/services/mobile-app-solution.json
 * Legacy canonical: https://techbliss.in/mobile-app-solution.html
 * New canonical:    https://techbliss.in/mobile-app-solution
 */
import type { LandingPageData } from "@/types/landing";

export const mobileAppSolutionData: LandingPageData = {
    meta: {
      title: "Mobile App Solution | TechBliss",
      canonical: "https://techbliss.in/mobile-app-solution",
      ogImage: "assets/img/products/mobile-app-solution.jpeg",
      ogTitle: "Mobile App Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Mobile App Solution",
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
          name: "Mobile App Solution",
          url: "https://techbliss.in/mobile-app-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of mobile apps do you develop?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Business, e-commerce, and on-demand service apps for Android and iOS — though we'll also tell you honestly if your use case would work just as well as a mobile website, since that's often the cheaper and faster path.",
              },
            },
            {
              "@type": "Question",
              name: "Can you integrate third-party services into our app?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — payment gateways, CRM, and other APIs get integrated based on what the app actually needs to do, not bundled in by default.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide ongoing maintenance and updates?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, and this matters more for apps than most other software — OS updates from Apple and Google routinely break things that worked fine the version before, so ongoing maintenance isn't optional if the app needs to keep working.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Mobile App Solution",
        href: "/mobile-app-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Mobile App Solution | TechBliss",
      body: "N o t",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Mobile App Solution Services",
      items: [
        {
          icon: "cog",
          title: "Custom Android & iOS App Development",
          body: "Custom Android & iOS App Development",
        },
        {
          icon: "cog",
          title: "UI/UX Design & Prototyping",
          body: "UI/UX Design & Prototyping",
        },
        {
          icon: "cog",
          title: "API & Third-Party Integrations",
          body: "API & Third-Party Integrations",
        },
        {
          icon: "cog",
          title: "App Security & Performance Optimization",
          body: "App Security & Performance Optimization",
        },
        {
          icon: "cog",
          title: "24/7 App Maintenance & Support",
          body: "24/7 App Maintenance & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Mobile App Solution?",
      items: [
        {
          icon: "check",
          title: "Cross-Platform Compatibility",
          body: "Cross-Platform Compatibility – Develop apps for Android, iOS, or both",
        },
        {
          icon: "check",
          title: "User-Centric UI/UX",
          body: "User-Centric UI/UX – Intuitive designs for better user engagement",
        },
        {
          icon: "check",
          title: "Scalability",
          body: "Scalability – Apps built to grow with your business needs",
        },
        {
          icon: "check",
          title: "Seamless Integration",
          body: "Seamless Integration – API and third-party service integration",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of mobile apps do you develop?",
          answer: "Business, e-commerce, and on-demand service apps for Android and iOS — though we'll also tell you honestly if your use case would work just as well as a mobile website, since that's often the cheaper and faster path.",
        },
        {
          question: "Can you integrate third-party services into our app?",
          answer: "Yes — payment gateways, CRM, and other APIs get integrated based on what the app actually needs to do, not bundled in by default.",
        },
        {
          question: "Do you provide ongoing maintenance and updates?",
          answer: "Yes, and this matters more for apps than most other software — OS updates from Apple and Google routinely break things that worked fine the version before, so ongoing maintenance isn't optional if the app needs to keep working.",
        },
      ],
    },
  };
