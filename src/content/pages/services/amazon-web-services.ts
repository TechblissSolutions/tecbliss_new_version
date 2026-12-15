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
    ogTitle: "Amazon Web Services | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Amazon Web Services | TechBliss",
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
        name: "Amazon Web Services | TechBliss",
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
      label: "Amazon Web Services (AWS)",
      href: "/amazon-web-services",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/amazon-web-services.jpeg",
    imageAlt: "Amazon Web Services (AWS) - TechBliss",
    eyebrow: "Amazon Web Services (AWS) by TechBliss",
    titleHtml: "Amazon Web Services (AWS)",
    subheading: "TechBliss delivers end-to-end Amazon Web Services (AWS) — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Amazon Web Services (AWS) Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Seamless Cloud Transformation",
        text: "Efficient migration and optimization of workloads on AWS for improved performance.",
      },
      {
        icon: "fas fa-headset",
        title: "24/7 AWS Support",
        text: "Expert assistance for cloud operations, security, and cost management.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Amazon Web Services (AWS)?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Scalable & High-Performance",
        body: "Scalable & High-Performance – Auto-scaling and reliable cloud infrastructure",
      },
      {
        icon: "fas fa-cloud",
        title: "Enterprise-Grade Security",
        body: "Enterprise-Grade Security – Advanced encryption, IAM policies, and compliance",
      },
      {
        icon: "fas fa-sync",
        title: "AI & Machine Learning",
        body: "AI & Machine Learning – Leverage AWS AI tools like SageMaker for business insights",
      },
      {
        icon: "fas fa-users",
        title: "Cost Optimization",
        body: "Cost Optimization – Reduce operational costs with AWS cost management solutions",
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
        text: "TechBliss handled our Amazon Web Services (AWS) rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Amazon Web Services (AWS) saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Amazon Web Services (AWS)",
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
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Amazon Web Services (AWS) Journey Today",
    text: "Let our certified experts handle your Amazon Web Services (AWS) implementation end-to-end.",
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
