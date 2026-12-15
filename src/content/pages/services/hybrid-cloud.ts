/**
 * Service hub content for /hybrid-cloud
 * Source: techbliss_v1/assets/data/services/hybrid-cloud.json
 * Legacy canonical: https://techbliss.in/hybrid-cloud.html
 * New canonical:    https://techbliss.in/hybrid-cloud
 */
import type { LandingPageData } from "@/types/landing";

export const hybridCloudData: LandingPageData = {
  meta: {
    title: "Hybrid Cloud Solutions | TechBliss",
    description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
    canonical: "https://techbliss.in/hybrid-cloud",
    keywords: "Hybrid Cloud, hybrid cloud solutions, cloud integration, workload management, hybrid cloud security, on-premises and cloud, TechBliss hybrid services, hybrid IT infrastructure",
    ogImage: "assets/img/products/hybrid-cloud.jpeg",
    ogTitle: "Hybrid Cloud Solutions | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Hybrid Cloud Solutions | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Hybrid Cloud Solutions | TechBliss",
        url: "https://techbliss.in/hybrid-cloud",
        description: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Hybrid Cloud, and how does it benefit businesses?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It means keeping certain workloads on private infrastructure — for compliance, cost, or technical reasons — while running others in the public cloud, so a business isn't forced into an all-or-nothing migration.",
            },
          },
          {
            "@type": "Question",
            name: "Can you integrate our existing infrastructure into a Hybrid Cloud model?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we assess which of your current workloads should move to public cloud versus stay on-premise, then build the connection and data synchronization between the two.",
            },
          },
          {
            "@type": "Question",
            name: "Do you offer ongoing support for Hybrid Cloud solutions?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, with particular attention to security consistency across both environments, since a hybrid setup is only as secure as its weaker half.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Hybrid Cloud",
      href: "/hybrid-cloud",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/hybrid-cloud.jpeg",
    imageAlt: "Hybrid Cloud - TechBliss",
    eyebrow: "Hybrid Cloud by TechBliss",
    titleHtml: "Hybrid Cloud",
    subheading: "Maximize flexibility with Hybrid Cloud solutions from TechBliss — cloud integration, workload management, and secure synchronization.",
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
    title: "Hybrid Cloud Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Flexible Cloud Deployment",
        text: "Combine the best of private and public cloud environments for optimal performance.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Hybrid Cloud Support",
        text: "Ensure smooth operations with continuous monitoring and expert assistance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Hybrid Cloud?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Scalability & Flexibility",
        body: "Scalability & Flexibility – Balance workloads between public and private clouds",
      },
      {
        icon: "fas fa-cloud",
        title: "Enhanced Security",
        body: "Enhanced Security – Keep sensitive data in private clouds while leveraging public cloud capabilities",
      },
      {
        icon: "fas fa-sync",
        title: "Cost Optimization",
        body: "Cost Optimization – Optimize infrastructure costs with a tailored hybrid strategy",
      },
      {
        icon: "fas fa-users",
        title: "Seamless Integration",
        body: "Seamless Integration – Connect on-premise systems with cloud environments",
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
        text: "TechBliss handled our Hybrid Cloud rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Hybrid Cloud saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Hybrid Cloud",
    items: [
      {
        question: "What is Hybrid Cloud, and how does it benefit businesses?",
        answer: "It means keeping certain workloads on private infrastructure — for compliance, cost, or technical reasons — while running others in the public cloud, so a business isn't forced into an all-or-nothing migration.",
      },
      {
        question: "Can you integrate our existing infrastructure into a Hybrid Cloud model?",
        answer: "Yes — we assess which of your current workloads should move to public cloud versus stay on-premise, then build the connection and data synchronization between the two.",
      },
      {
        question: "Do you offer ongoing support for Hybrid Cloud solutions?",
        answer: "Yes, with particular attention to security consistency across both environments, since a hybrid setup is only as secure as its weaker half.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Hybrid Cloud Journey Today",
    text: "Let our certified experts handle your Hybrid Cloud implementation end-to-end.",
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
