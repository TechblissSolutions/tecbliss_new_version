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
    ogTitle: "Employee Training Solution | TechBliss",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Employee Training Solution | TechBliss",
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
        name: "Employee Training Solution | TechBliss",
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
      label: "Employee Training",
      href: "/employee-training-solution",
    },
  ],
  variant: "hub",
  hero: {
    image: "assets/img/products/employee-training.jpeg",
    imageAlt: "Employee Training - TechBliss",
    eyebrow: "Employee Training by TechBliss",
    titleHtml: "Employee Training",
    subheading: "TechBliss delivers end-to-end Employee Training — from initial setup to ongoing support — so your team can focus on results, not infrastructure.",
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
    title: "Employee Training Services",
    items: [
      {
        icon: "fas fa-cogs",
        title: "Skill Enhancement",
        text: "Upskill employees with the latest technology and best industry practices.",
      },
      {
        icon: "fas fa-headset",
        title: "Increased Efficiency",
        text: "Boost workplace productivity with structured and practical training programs.",
      },
    ],
  },
  whyChoose: {
    eyebrow: "Why TechBliss",
    title: "Why Choose TechBliss for Employee Training?",
    items: [
      {
        icon: "fas fa-shield-alt",
        title: "Enhanced Productivity",
        body: "Enhanced Productivity – Equip employees with the latest digital skills and tools.",
      },
      {
        icon: "fas fa-cloud",
        title: "Customized Training Modules",
        body: "Customized Training Modules – Tailored courses based on your business needs.",
      },
      {
        icon: "fas fa-sync",
        title: "Cybersecurity Awareness",
        body: "Cybersecurity Awareness – Train employees to protect data and prevent cyber threats.",
      },
      {
        icon: "fas fa-users",
        title: "Cloud & IT Training",
        body: "Cloud & IT Training – Improve adoption of cloud solutions like Google Workspace and Microsoft 365.",
      },
      {
        icon: "fas fa-chart-bar",
        title: "Flexible Learning",
        body: "Flexible Learning – Online, on-premise, and hybrid training options available.",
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
        text: "TechBliss handled our Employee Training rollout without any downtime. Highly recommended.",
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
        text: "Their expertise in Employee Training saved us weeks of setup time and significantly reduced our IT costs.",
        rating: 5,
      },
    ],
  },
  faqs: {
    eyebrow: "FAQs",
    title: "Frequently Asked Questions about Employee Training",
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
  midCta: {
    eyebrow: "Ready to Get Started?",
    title: "Start Your Employee Training Journey Today",
    text: "Let our certified experts handle your Employee Training implementation end-to-end.",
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
