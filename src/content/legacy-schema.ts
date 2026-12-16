// JSON-LD from the V1 homepage, contact page and Microsoft 365 buying pages.
const v1Schema = {
  "/": [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "TechBliss Solutions",
      "url": "https://techbliss.in/",
      "logo": "https://techbliss.in/assets/images/2.png",
      "sameAs": [
        "https://www.facebook.com/techbliss",
        "https://www.linkedin.com/company/techbliss",
        "https://twitter.com/techbliss"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 9716813099",
        "contactType": "customer support",
        "areaServed": "IN"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "url": "https://techbliss.in/"
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "TechBliss Solutions",
      "url": "https://techbliss.in/",
      "logo": "https://techbliss.in/assets/images/2.png",
      "telephone": "+91 9716813099",
      "email": "ansh@techbliss.in",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "East Delhi",
        "addressRegion": "Delhi",
        "addressCountry": "IN"
      },
      "areaServed": [
        "Ghaziabad",
        "Noida",
        "Delhi NCR",
        "India"
      ],
      "sameAs": [
        "https://www.facebook.com/techbliss",
        "https://www.linkedin.com/company/techbliss",
        "https://twitter.com/techbliss"
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://techbliss.in/#organization-reviews",
      "name": "TechBliss Solutions"
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What services does TechBliss Solutions provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "TechBliss Solutions is a technology services provider specializing in cloud computing, digital transformation, and managed IT services. Our core offerings include Google Workspace and Microsoft 365 setup, migration and management, cloud telephony (SIP trunks and virtual calling), AI solutions (chatbots, machine learning, workflow automation), AI-powered lead generation, and digital marketing (SEO, SMM, and video production)."
          }
        },
        {
          "@type": "Question",
          "name": "Is TechBliss an authorized partner for Google and Microsoft?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. TechBliss is a trusted partner for global technology brands including Google, Microsoft, and Zoho. We are authorized to provide setup, licensing, and 24/7 technical support for business email solutions like Google Workspace and Microsoft 365."
          }
        },
        {
          "@type": "Question",
          "name": "Can you help migrate my business from traditional servers to the cloud?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We specialize in cloud migrations with minimal downtime. Whether you're moving from on-premise servers or another email provider, our team handles the entire implementation and data migration process to ensure a smooth transition to platforms like Google Workspace or Azure."
          }
        },
        {
          "@type": "Question",
          "name": "What kind of AI and automation services do you offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We help businesses integrate AI into daily operations, including custom AI chatbots for customer support, predictive analytics for business insights, and automating repetitive manual workflows to improve operational efficiency."
          }
        },
        {
          "@type": "Question",
          "name": "Does TechBliss provide training for employees on new technologies?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, training is a key part of our service. We offer structured training programs covering over 60+ modules for Google Workspace and other cloud tools, so your team can maximize the productivity features of the software we implement."
          }
        },
        {
          "@type": "Question",
          "name": "How can I get technical support if I face an issue?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We provide 24/7 technical support for our clients, reachable via dedicated support email or phone. We offer both remote assistance and on-site support, depending on the service agreement, to resolve infrastructure or software issues promptly."
          }
        }
      ]
    }
  ],
  "/contact": [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      "name": "Contact TechBliss Solution",
      "url": "https://www.techbliss.in/contact",
      "description": "Contact page for TechBliss Solution, your partner in IT support, cloud services, and digital transformation.",
      "mainEntity": {
        "@type": "Organization",
        "name": "TechBliss Solution",
        "url": "https://www.techbliss.in",
        "logo": "https://www.techbliss.in/assets/images/2.png",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-9716813099",
          "email": "ansh@techbliss.in",
          "contactType": "customer support",
          "areaServed": "IN",
          "availableLanguage": "English"
        }
      }
    }
  ],
  "/microsoft-365/pricing": [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "name": "TechBliss Solutions",
      "url": "https://techbliss.in",
      "logo": "https://techbliss.in/assets/images/2.png",
      "sameAs": [
        "https://www.facebook.com/TechBlissSolutions",
        "https://twitter.com/TechBlissSol",
        "https://www.linkedin.com/company/techbliss-solutions"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+91 9716813099",
        "contactType": "Customer Service",
        "email": "ansh@techbliss.in",
        "areaServed": "IN"
      }
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Microsoft 365 Pricing - TechBliss Solutions",
      "provider": {
        "@type": "Organization",
        "name": "TechBliss Solutions",
        "url": "https://techbliss.in",
        "logo": "https://techbliss.in/assets/images/2.png"
      },
      "description": "Discover Microsoft 365 pricing plans for businesses. From Business Basic to Enterprise, TechBliss Solutions offers customizable Microsoft 365 packages for your team’s needs.",
      "areaServed": {
        "@type": "Country",
        "name": "India"
      },
      "url": "https://techbliss.in/microsoft-365-pricing"
    }
  ],
  "/microsoft-365/comparison": [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://techbliss.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Microsoft 365",
          "item": "https://techbliss.in/microsoft-365.html"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Comparison Matrix",
          "item": "https://techbliss.in/microsoft-365/comparison"
        }
      ]
    }
  ]
};

export function v1SchemaScripts(path: keyof typeof v1Schema) {
  return v1Schema[path].map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema) }));
}
