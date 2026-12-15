/**
 * Service hub content for /zoho-mail
 * Source: techbliss_v1/assets/data/services/zoho-mail.json
 * Legacy canonical: https://techbliss.in/zoho-mail.html
 * New canonical:    https://techbliss.in/zoho-mail
 */
import type { LandingPageData } from "@/types/landing";

export const zohoMailData: LandingPageData = {
    meta: {
      title: "Zoho Mail Solutions | TechBliss",
      description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
      canonical: "https://techbliss.in/zoho-mail",
      keywords: "Zoho Mail, Business Email, Zoho Mail Setup, Zoho Migration, Zoho Mail Security, Zoho Workplace, TechBliss Solutions, Corporate Email, Email Hosting, Zoho Mail Training",
      ogImage: "assets/img/products/zoho-mail.jpeg",
      ogTitle: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Service",
          serviceType: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
          provider: {
            "@type": "Organization",
            name: "TechBliss Solutions",
            url: "https://techbliss.in/",
            logo: "https://techbliss.in/assets/images/2.png",
          },
          areaServed: "India",
          description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
        },
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Zoho Mail Solutions | Business Email Setup & Migration - TechBliss",
          url: "https://techbliss.in/zoho-mail",
          description: "Secure your business communication with Zoho Mail. TechBliss offers domain setup, data migration, and email security for professional email.",
        },
        {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "How is Zoho Mail different from other email services?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Unlike ad-supported free email, Zoho Mail runs on a paid, ad-free model built specifically for business use — custom domains, admin-level control over mailboxes, and native integration with the rest of Zoho Workplace instead of relying on third-party add-ons.",
              },
            },
            {
              "@type": "Question",
              name: "Can you migrate our existing emails to Zoho Mail?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes — we migrate existing mail, contacts, and folder structure from your current provider, and confirm mail delivery is working correctly before considering the switch complete.",
              },
            },
            {
              "@type": "Question",
              name: "Do you offer technical support for Zoho Mail?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our team is reachable for mailbox setup, delivery troubleshooting, and admin panel configuration after the initial rollout.",
              },
            },
          ],
        },
      ],
    },
    breadcrumbs: [
      {
        label: "Zoho Mail",
        href: "/zoho-mail",
      },
    ],
    variant: "hub",
    intro: {
      eyebrow: "Overview",
      title: "Zoho Mail Solutions | TechBliss",
      body: "Z o h",
    },
    services: {
      eyebrow: "What We Offer",
      title: "Zoho Mail Services",
      items: [
        {
          icon: "cog",
          title: "Custom Domain Email Setup & Migration",
          body: "Custom Domain Email Setup & Migration",
        },
        {
          icon: "cog",
          title: "Zoho Mail Admin Panel & Security Configuration",
          body: "Zoho Mail Admin Panel & Security Configuration",
        },
        {
          icon: "cog",
          title: "Integration with Zoho Workplace & Third-Party Apps",
          body: "Integration with Zoho Workplace & Third-Party Apps",
        },
        {
          icon: "cog",
          title: "Advanced Spam Filtering & Email Archiving",
          body: "Advanced Spam Filtering & Email Archiving",
        },
        {
          icon: "cog",
          title: "24/7 Support & Zoho Mail Training",
          body: "24/7 Support & Zoho Mail Training",
        },
      ],
    },
    whyChoose: {
      eyebrow: "Why TechBliss",
      title: "Why Choose TechBliss for Zoho Mail?",
      items: [
        {
          icon: "check",
          title: "Ad-Free Email",
          body: "Ad-Free Email – Secure, encrypted, and professional email experience",
        },
        {
          icon: "check",
          title: "Seamless Collaboration",
          body: "Seamless Collaboration – Integrated with Zoho Workplace apps for productivity",
        },
        {
          icon: "check",
          title: "Advanced Security",
          body: "Advanced Security – Two-factor authentication, encryption, and anti-spam filters",
        },
        {
          icon: "check",
          title: "Mobile & Web Access",
          body: "Mobile & Web Access – Work from any device with a cloud-based interface",
        },
      ],
    },
    faqs: {
      eyebrow: "FAQs",
      title: "Frequently Asked Questions",
      items: [
        {
          question: "How is Zoho Mail different from other email services?",
          answer: "Unlike ad-supported free email, Zoho Mail runs on a paid, ad-free model built specifically for business use — custom domains, admin-level control over mailboxes, and native integration with the rest of Zoho Workplace instead of relying on third-party add-ons.",
        },
        {
          question: "Can you migrate our existing emails to Zoho Mail?",
          answer: "Yes — we migrate existing mail, contacts, and folder structure from your current provider, and confirm mail delivery is working correctly before considering the switch complete.",
        },
        {
          question: "Do you offer technical support for Zoho Mail?",
          answer: "Yes, our team is reachable for mailbox setup, delivery troubleshooting, and admin panel configuration after the initial rollout.",
        },
      ],
    },
  };
