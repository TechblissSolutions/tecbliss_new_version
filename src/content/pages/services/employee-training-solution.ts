/**
 * Service hub content for /employee-training-solution
 * Source: techbliss_v1/assets/data/services/employee-training-solution.json
 * Legacy canonical: https://techbliss.in/employee-training-solution.html
 * New canonical:    https://techbliss.in/employee-training-solution
 */
import type { LandingPageData } from "@/types/landing";

export const employeeTrainingSolutionData: LandingPageData = {
    meta: {
      title: "Employee Training Solution | TechBliss",
      canonical: "https://techbliss.in/employee-training-solution",
      ogImage: "assets/img/products/employee-training.jpeg",
      ogTitle: "Employee Training Solution",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Employee Training Solution",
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
          name: "Employee Training Solution",
          url: "https://techbliss.in/employee-training-solution",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "What types of employee training programs do you offer?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "General technology onboarding, cybersecurity awareness, and cloud tool adoption — for Google Workspace-specific training in depth, see our dedicated G-Suite Training service below.",
              },
            },
            {
              "@type": "Question",
              name: "Is your training suitable for all employee levels?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — sessions are scoped by role and existing familiarity, since training a team that's never used cloud tools before looks different from upskilling staff who already have the basics down.",
              },
            },
            {
              "@type": "Question",
              name: "Can training be customized for our company's needs?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, training is built around the specific tools and workflows your business actually uses, not a fixed generic curriculum.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Employee Training Solution",
        href: "/employee-training-solution",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Employee Training Solution | TechBliss",
      body: "B u y",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Employee Training Solution Services",
      items: [
        {
          icon: "cog",
          title: "Google Workspace & Microsoft 365 Training",
          body: "Google Workspace & Microsoft 365 Training – 60+ Modules",
        },
        {
          icon: "cog",
          title: "Cybersecurity Awareness & IT Best Practices",
          body: "Cybersecurity Awareness & IT Best Practices",
        },
        {
          icon: "cog",
          title: "Cloud Computing & Digital Transformation Training",
          body: "Cloud Computing & Digital Transformation Training",
        },
        {
          icon: "cog",
          title: "Customized Training Programs for Businesses",
          body: "Customized Training Programs for Businesses",
        },
        {
          icon: "cog",
          title: "24/7 Support & Training Assistance",
          body: "24/7 Support & Training Assistance",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Employee Training Solution?",
      items: [
        {
          icon: "check",
          title: "Enhanced Productivity",
          body: "Enhanced Productivity – Equip employees with the latest digital skills and tools.",
        },
        {
          icon: "check",
          title: "Customized Training Modules",
          body: "Customized Training Modules – Tailored courses based on your business needs.",
        },
        {
          icon: "check",
          title: "Cybersecurity Awareness",
          body: "Cybersecurity Awareness – Train employees to protect data and prevent cyber threats.",
        },
        {
          icon: "check",
          title: "Cloud & IT Training",
          body: "Cloud & IT Training – Improve adoption of cloud solutions like Google Workspace and Microsoft 365.",
        },
        {
          icon: "check",
          title: "Flexible Learning",
          body: "Flexible Learning – Online, on-premise, and hybrid training options available.",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "What types of employee training programs do you offer?",
          answer: "General technology onboarding, cybersecurity awareness, and cloud tool adoption — for Google Workspace-specific training in depth, see our dedicated G-Suite Training service below.",
        },
        {
          question: "Is your training suitable for all employee levels?",
          answer: "Yes — sessions are scoped by role and existing familiarity, since training a team that's never used cloud tools before looks different from upskilling staff who already have the basics down.",
        },
        {
          question: "Can training be customized for our company's needs?",
          answer: "Yes, training is built around the specific tools and workflows your business actually uses, not a fixed generic curriculum.",
        },
      ],
    },
  };
