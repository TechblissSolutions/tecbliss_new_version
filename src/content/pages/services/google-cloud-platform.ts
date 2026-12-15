/**
 * Service hub content for /google-cloud-platform
 * Source: techbliss_v1/assets/data/services/google-cloud-platform.json
 * Legacy canonical: https://techbliss.in/google-cloud-platform.html
 * New canonical:    https://techbliss.in/google-cloud-platform
 */
import type { LandingPageData } from "@/types/landing";

export const googleCloudPlatformData: LandingPageData = {
  meta: {
    title: "Google Cloud Platform (GCP) Services | TechBliss",
    description: "Unlock Google Cloud with TechBliss — cloud migration, infrastructure setup, cost optimization, and security for seamless GCP operations.",
    canonical: "https://techbliss.in/google-cloud-platform",
    keywords: "Google Cloud Platform, GCP services, cloud migration, cloud infrastructure, cloud security, cloud optimization, GCP partner, TechBliss cloud services",
    ogImage: "assets/img/products/google-cloud-platform.jpeg",
    ogTitle: "Google Cloud Platform (GCP) Services | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Google Cloud Platform (GCP) Services | TechBliss",
        provider: {
          "@type": "Organization",
          name: "TechBliss Solutions",
          url: "https://techbliss.in/",
          logo: "https://techbliss.in/assets/images/2.png",
        },
        areaServed: "India",
        description: "Unlock Google Cloud with TechBliss — cloud migration, infrastructure setup, cost optimization, and security for seamless GCP operations.",
      },
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Google Cloud Platform (GCP) Services | TechBliss",
        url: "https://techbliss.in/google-cloud-platform",
        description: "Unlock Google Cloud with TechBliss — cloud migration, infrastructure setup, cost optimization, and security for seamless GCP operations.",
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How can Google Cloud Platform benefit my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "It's a strong fit if your business already relies on data analysis or needs to run containerized applications that scale automatically — BigQuery and GKE are the two services businesses most often move to GCP specifically for.",
            },
          },
          {
            "@type": "Question",
            name: "Can you migrate our existing infrastructure to Google Cloud?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — we plan the migration around your existing workloads and cut over with a rollback plan in place, rather than moving everything at once with no fallback.",
            },
          },
          {
            "@type": "Question",
            name: "Do you provide ongoing support for GCP services?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, including periodic cost review — GCP's granular, pay-per-use pricing needs active monitoring, or costs drift upward from unused resources nobody's tracking.",
            },
          },
        ],
      },
    ],
  },
  breadcrumbs: [
    {
      label: "Google Cloud Platform (GCP)",
      href: "/google-cloud-platform",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/google-cloud-platform.jpeg",
    imageAlt: "Google Cloud Platform (GCP) - TechBliss",
    eyebrow: "Google Cloud Platform (GCP) by TechBliss",
    titleHtml: "Google Cloud Platform (GCP)",
    subheading: "Unlock Google Cloud with TechBliss — cloud migration, infrastructure setup, cost optimization, and security for seamless GCP operations.",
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
    title: "Google Cloud Platform (GCP) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Cloud Transformation",
        text: "Efficiently migrate and optimize your business operations on Google Cloud.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 Cloud Support",
        text: "Expert assistance to ensure smooth cloud operations and security compliance.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Google Cloud Platform (GCP)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Scalability & Performance",
        body: "Scalability & Performance – Easily scale infrastructure with high-performance cloud computing",
      },
      {
        icon: "fas fa-cloud",
        title: "Secure Cloud Environment",
        body: "Secure Cloud Environment – Advanced security features, encryption, and compliance solutions",
      },
      {
        icon: "fas fa-sync",
        title: "AI & Machine Learning",
        body: "AI & Machine Learning – Harness AI-driven insights with GCP’s advanced ML tools",
      },
      {
        icon: "fas fa-users",
        title: "Cost Optimization",
        body: "Cost Optimization – Efficient cloud resource management to reduce operational costs",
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
        text: "TechBliss handled our Google Cloud Platform (GCP) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Google Cloud Platform (GCP) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Google Cloud Platform (GCP)",
    items: [
      {
        question: "How can Google Cloud Platform benefit my business?",
        answer: "It's a strong fit if your business already relies on data analysis or needs to run containerized applications that scale automatically — BigQuery and GKE are the two services businesses most often move to GCP specifically for.",
      },
      {
        question: "Can you migrate our existing infrastructure to Google Cloud?",
        answer: "Yes — we plan the migration around your existing workloads and cut over with a rollback plan in place, rather than moving everything at once with no fallback.",
      },
      {
        question: "Do you provide ongoing support for GCP services?",
        answer: "Yes, including periodic cost review — GCP's granular, pay-per-use pricing needs active monitoring, or costs drift upward from unused resources nobody's tracking.",
      },
    ],
  },
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Google Cloud Platform (GCP) Journey Today",
    text: "Let our certified experts handle your Google Cloud Platform (GCP) implementation end-to-end.",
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
