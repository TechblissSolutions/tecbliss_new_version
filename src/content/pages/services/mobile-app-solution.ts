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
    description: "Unlock the potential of mobile app development with TechBliss — efficient, innovative solutions that drive engagement and growth.",
    canonical: "https://techbliss.in/mobile-app-solution",
    ogImage: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
    ogTitle: "Mobile App Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Mobile App Solution | TechBliss",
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
        name: "Mobile App Solution | TechBliss",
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
  variant: 'hub',
  serviceDetails: {
    "overview": "Not every business idea that sounds like an app actually needs to be one — a lot of use cases are served just as well by a fast, mobile-optimized website, at a fraction of the cost and without the App Store approval cycle. Where a native or cross-platform app genuinely is the right call — offline functionality, push notifications, device features a browser can't access — we build for Android and iOS with that specific need driving the technical decisions, rather than defaulting to 'build an app' because that's what got asked for.",
    "additionalInfo": "App development doesn't end at launch — app store review changes, OS updates break things that worked fine last month, and users expect bug fixes fast. We stay involved past deployment for exactly that reason, since an abandoned app quietly stops working within a year or two as the platforms underneath it change.",
    "keyFeatures": [
      "Custom Android & iOS App Development",
      "UI/UX Design & Prototyping",
      "API & Third-Party Integrations",
      "App Security & Performance Optimization",
      "24/7 App Maintenance & Support"
    ]
  },
  hero: {
    image: "/assets/img/gallery/SOFTWARE-DEVELOPMENT-1920-X-1080.png",
    imageAlt: "Mobile App Solution - TechBliss",
    eyebrow: "Mobile App Solution by TechBliss",
    titleHtml: "Where Efficiency Meets Innovation",
    subheading: "TechBliss delivers end-to-end Mobile App Solution — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Mobile App Solution Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Innovative & Scalable Solutions",
        text: "Develop high-performance mobile apps tailored to your business goals.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Technical Support",
        text: "Ensure your app runs smoothly with round-the-clock assistance and updates.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Mobile App Solution?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Cross-Platform Compatibility",
        text: "Cross-Platform Compatibility – Develop apps for Android, iOS, or both",
      },
      {
        icon: "fas fa-cloud",
        title: "User-Centric UI/UX",
        text: "User-Centric UI/UX – Intuitive designs for better user engagement",
      },
      {
        icon: "fas fa-sync",
        title: "Scalability",
        text: "Scalability – Apps built to grow with your business needs",
      },
      {
        icon: "fas fa-users",
        title: "Seamless Integration",
        text: "Seamless Integration – API and third-party service integration",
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
    title: "Frequently Asked Questions about Mobile App Solution",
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
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Mobile App Solution Journey Today",
    text: "Let our certified experts handle your Mobile App Solution implementation end-to-end.",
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
