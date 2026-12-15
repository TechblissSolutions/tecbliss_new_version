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
        label: "Google Cloud Platform",
        href: "/google-cloud-platform",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Google Cloud Platform (GCP) Services | TechBliss",
      body: "G C P",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Google Cloud Platform Services",
      items: [
        {
          icon: "cog",
          title: "Cloud Migration & Infrastructure Setup",
          body: "Cloud Migration & Infrastructure Setup",
        },
        {
          icon: "cog",
          title: "Google Kubernetes Engine (GKE) & Serverless Solutions",
          body: "Google Kubernetes Engine (GKE) & Serverless Solutions",
        },
        {
          icon: "cog",
          title: "Cloud Storage & Database Management (BigQuery, Firestore, Cloud SQL)",
          body: "Cloud Storage & Database Management (BigQuery, Firestore, Cloud SQL)",
        },
        {
          icon: "cog",
          title: "Security & Compliance Management",
          body: "Security & Compliance Management",
        },
        {
          icon: "cog",
          title: "24/7 Cloud Support & Monitoring",
          body: "24/7 Cloud Support & Monitoring",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Google Cloud Platform?",
      items: [
        {
          icon: "check",
          title: "Scalability & Performance",
          body: "Scalability & Performance – Easily scale infrastructure with high-performance cloud computing",
        },
        {
          icon: "check",
          title: "Secure Cloud Environment",
          body: "Secure Cloud Environment – Advanced security features, encryption, and compliance solutions",
        },
        {
          icon: "check",
          title: "AI & Machine Learning",
          body: "AI & Machine Learning – Harness AI-driven insights with GCP’s advanced ML tools",
        },
        {
          icon: "check",
          title: "Cost Optimization",
          body: "Cost Optimization – Efficient cloud resource management to reduce operational costs",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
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
  };
