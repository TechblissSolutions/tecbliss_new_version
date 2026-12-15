/**
 * Service hub content for /amazon-web-services
 * Source: techbliss_v1/assets/data/services/amazon-web-services.json
 * Legacy canonical: https://techbliss.in/amazon-web-services.html
 * New canonical:    https://techbliss.in/amazon-web-services
 */
import type { LandingPageData } from "@/types/landing";

export const amazonWebServicesData: LandingPageData = {
    meta: {
      title: "Amazon Web Services | TechBliss",
      canonical: "https://techbliss.in/amazon-web-services",
      ogImage: "assets/img/products/amazon-web-services.jpeg",
      ogTitle: "Amazon Web Services",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Amazon Web Services",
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
          name: "Amazon Web Services",
          url: "https://techbliss.in/amazon-web-services",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How can AWS benefit my business?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "AWS's breadth of services means infrastructure can be built precisely to match workload patterns — auto-scaling compute for variable traffic, serverless functions for event-driven jobs — instead of paying for capacity that sits idle most of the time.",
              },
            },
            {
              "@type": "Question",
              name: "Can you migrate our existing infrastructure to AWS?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — migration is planned around your current architecture, with IAM permissions scoped tightly from the start rather than granting broad access and narrowing it later.",
              },
            },
            {
              "@type": "Question",
              name: "Do you provide ongoing support for AWS services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, including cost and security review — AWS's granular pricing and permission model both reward regular review rather than a set-and-forget approach.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Amazon Web Services",
        href: "/amazon-web-services",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Amazon Web Services | TechBliss",
      body: "A W S",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Amazon Web Services Services",
      items: [
        {
          icon: "cog",
          title: "AWS Cloud Migration & Infrastructure Deployment",
          body: "AWS Cloud Migration & Infrastructure Deployment",
        },
        {
          icon: "cog",
          title: "Elastic Compute Cloud (EC2) & Lambda Serverless Computing",
          body: "Elastic Compute Cloud (EC2) & Lambda Serverless Computing",
        },
        {
          icon: "cog",
          title: "AWS S3 Storage & Database Management (RDS, DynamoDB, Redshift)",
          body: "AWS S3 Storage & Database Management (RDS, DynamoDB, Redshift)",
        },
        {
          icon: "cog",
          title: "Security & Compliance Implementation (IAM, WAF, CloudTrail)",
          body: "Security & Compliance Implementation (IAM, WAF, CloudTrail)",
        },
        {
          icon: "cog",
          title: "24/7 AWS Monitoring & Support",
          body: "24/7 AWS Monitoring & Support",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Amazon Web Services?",
      items: [
        {
          icon: "check",
          title: "Scalable & High-Performance",
          body: "Scalable & High-Performance – Auto-scaling and reliable cloud infrastructure",
        },
        {
          icon: "check",
          title: "Enterprise-Grade Security",
          body: "Enterprise-Grade Security – Advanced encryption, IAM policies, and compliance",
        },
        {
          icon: "check",
          title: "AI & Machine Learning",
          body: "AI & Machine Learning – Leverage AWS AI tools like SageMaker for business insights",
        },
        {
          icon: "check",
          title: "Cost Optimization",
          body: "Cost Optimization – Reduce operational costs with AWS cost management solutions",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How can AWS benefit my business?",
          answer: "AWS's breadth of services means infrastructure can be built precisely to match workload patterns — auto-scaling compute for variable traffic, serverless functions for event-driven jobs — instead of paying for capacity that sits idle most of the time.",
        },
        {
          question: "Can you migrate our existing infrastructure to AWS?",
          answer: "Yes — migration is planned around your current architecture, with IAM permissions scoped tightly from the start rather than granting broad access and narrowing it later.",
        },
        {
          question: "Do you provide ongoing support for AWS services?",
          answer: "Yes, including cost and security review — AWS's granular pricing and permission model both reward regular review rather than a set-and-forget approach.",
        },
      ],
    },
  };
