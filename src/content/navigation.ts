// V1 desktop menu from assets/js/layout.js, with V2 route destinations.
export interface NavigationItem {
  label: string;
  href?: string;
  children?: NavigationItem[];
}

export const navigation: NavigationItem[] = [
  {
    "label": "Company",
    "children": [
      {
        "label": "About Us",
        "href": "/about"
      },
      {
        "label": "Careers",
        "href": "/careers"
      },
      {
        "label": "Partners",
        "href": "/partner"
      },
      {
        "label": "Contact Us",
        "href": "/contact"
      }
    ]
  },
  {
    "label": "Product",
    "children": [
      {
        "label": "Communication",
        "children": [
          {
            "label": "Google Workspace",
            "href": "/google-workspace",
            "children": [
              {
                "label": "Compare Plans",
                "href": "/google-workspace/comparison"
              },
              {
                "label": "Pricing",
                "href": "/google-workspace/google-workspace-pricing"
              },
              {
                "label": "Education",
                "href": "/google-workspace/education"
              },
              {
                "label": "Business Standard",
                "href": "/google-workspace/google-workspace-business-standard"
              },
              {
                "label": "Business Plus",
                "href": "/google-workspace/google-workspace-business-plus"
              },
              {
                "label": "Cities",
                "children": [
                  {
                    "label": "Pan-India Reseller",
                    "href": "/google-workspace/india/google-workspace-reseller-india"
                  },
                  {
                    "label": "Delhi NCR Reseller",
                    "href": "/google-workspace/reseller"
                  },
                  {
                    "label": "Noida Reseller",
                    "href": "/google-workspace/google-workspace-reseller-noida"
                  },
                  {
                    "label": "Noida Renewal",
                    "href": "/google-workspace/google-workspace-renewal-noida"
                  },
                  {
                    "label": "Gurgaon Reseller",
                    "href": "/google-workspace/google-workspace-reseller-gurgaon"
                  },
                  {
                    "label": "Gurgaon Renewal",
                    "href": "/google-workspace/google-workspace-renewal-gurgaon"
                  },
                  {
                    "label": "Ghaziabad Reseller",
                    "href": "/google-workspace/google-workspace-reseller-ghaziabad"
                  },
                  {
                    "label": "Ghaziabad Renewal",
                    "href": "/google-workspace/google-workspace-renewal-ghaziabad"
                  },
                  {
                    "label": "East Delhi Reseller",
                    "href": "/google-workspace/google-workspace-reseller-east-delhi"
                  },
                  {
                    "label": "East Delhi Renewal",
                    "href": "/google-workspace/google-workspace-renewal-east-delhi"
                  },
                  {
                    "label": "Delhi Reseller",
                    "href": "/google-workspace/google-workspace-reseller-delhi"
                  },
                  {
                    "label": "Delhi Renewal",
                    "href": "/google-workspace/google-workspace-renewal-delhi"
                  },
                  {
                    "label": "Mumbai Reseller",
                    "href": "/google-workspace/google-workspace-reseller-mumbai"
                  },
                  {
                    "label": "Mumbai Renewal",
                    "href": "/google-workspace/google-workspace-renewal-mumbai"
                  },
                  {
                    "label": "Bangalore Reseller",
                    "href": "/google-workspace/google-workspace-reseller-bangalore"
                  },
                  {
                    "label": "Bangalore Renewal",
                    "href": "/google-workspace/google-workspace-renewal-bangalore"
                  }
                ]
              }
            ]
          },
          {
            "label": "Microsoft 365",
            "href": "/microsoft-365",
            "children": [
              {
                "label": "Compare Plans",
                "href": "/microsoft-365/comparison"
              },
              {
                "label": "Pricing",
                "href": "/microsoft-365/pricing"
              },
              {
                "label": "Business Standard",
                "href": "/microsoft-365/microsoft-365-business-standard"
              },
              {
                "label": "Education",
                "href": "/microsoft-365/education"
              },
              {
                "label": "Business Premium",
                "href": "/microsoft-365/microsoft-365-business-premium"
              },
              {
                "label": "Enterprise E3",
                "href": "/microsoft-365/microsoft-365-enterprise-e3"
              },
              {
                "label": "Cities",
                "children": [
                  {
                    "label": "Noida Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-noida"
                  },
                  {
                    "label": "Noida Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-noida"
                  },
                  {
                    "label": "Gurgaon Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-gurgaon"
                  },
                  {
                    "label": "Gurgaon Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-gurgaon"
                  },
                  {
                    "label": "Ghaziabad Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-ghaziabad"
                  },
                  {
                    "label": "Ghaziabad Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-ghaziabad"
                  },
                  {
                    "label": "East Delhi Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-east-delhi"
                  },
                  {
                    "label": "East Delhi Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-east-delhi"
                  },
                  {
                    "label": "Delhi Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-delhi"
                  },
                  {
                    "label": "Delhi Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-delhi"
                  },
                  {
                    "label": "Mumbai Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-mumbai"
                  },
                  {
                    "label": "Mumbai Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-mumbai"
                  },
                  {
                    "label": "Bangalore Reseller",
                    "href": "/microsoft-365/microsoft-365-reseller-bangalore"
                  },
                  {
                    "label": "Bangalore Renewal",
                    "href": "/microsoft-365/microsoft-365-renewal-bangalore"
                  }
                ]
              }
            ]
          },
          {
            "label": "Zoho Mail",
            "href": "/zoho-mail"
          },
          {
            "label": "Hybrid Mail",
            "href": "/hybrid-mail"
          }
        ]
      },
      {
        "label": "Security",
        "children": [
          {
            "label": "Cyber Security (end-point)",
            "href": "/cyber-security"
          },
          {
            "label": "Data Security",
            "href": "/data-security"
          },
          {
            "label": "Network Security",
            "href": "/network-security"
          },
          {
            "label": "Backup & Archiving",
            "href": "/backup-archiving"
          }
        ]
      },
      {
        "label": "Cloud",
        "children": [
          {
            "label": "Google Cloud Platform GCP",
            "href": "/google-cloud-platform"
          },
          {
            "label": "Microsoft Azure",
            "href": "/microsoft-azure"
          },
          {
            "label": "Amazon Web Services AWS",
            "href": "/aws"
          },
          {
            "label": "Hybrid Cloud",
            "href": "/hybrid-cloud"
          }
        ]
      },
      {
        "label": "Enterprise",
        "children": [
          {
            "label": "CRM",
            "href": "/crm"
          },
          {
            "label": "ERP Solutions",
            "href": "/erp-solution"
          },
          {
            "label": "SaaS Solutions",
            "href": "/saas-solution"
          },
          {
            "label": "AI Solutions",
            "href": "/ai-solution"
          }
        ]
      }
    ]
  },
  {
    "label": "Services",
    "children": [
      {
        "label": "Design & Develop",
        "children": [
          {
            "label": "Website",
            "href": "/website-solution"
          },
          {
            "label": "Graphics",
            "href": "/graphics-solution"
          },
          {
            "label": "Mobile App",
            "href": "/mobile-app-solution"
          },
          {
            "label": "E-Commerce Website",
            "href": "/ecommerce-solution"
          }
        ]
      },
      {
        "label": "Digital Marketing",
        "children": [
          {
            "label": "SEO",
            "href": "/seo-solution"
          },
          {
            "label": "Social Media Marketing",
            "href": "/social-media-marketing-solution"
          },
          {
            "label": "Performance Marketing",
            "href": "/performance-marketing-solution"
          },
          {
            "label": "E-commerce Marketing",
            "href": "/ecommerce-marketing-solution"
          }
        ]
      },
      {
        "label": "Technical Support",
        "children": [
          {
            "label": "Setup & Implementation",
            "href": "/setup-implementation-solution"
          },
          {
            "label": "Data Migration",
            "href": "/data-migration-solution"
          },
          {
            "label": "Managed Support",
            "href": "/managed-support"
          },
          {
            "label": "Employee Training",
            "href": "/employee-training-solution"
          }
        ]
      },
      {
        "label": "AI Automation",
        "children": [
          {
            "label": "ChatBot (AI & WhatsApp)",
            "href": "/chatbot-solution"
          },
          {
            "label": "AI Agents",
            "href": "/ai-agents-solution"
          },
          {
            "label": "AI Influencers",
            "href": "/ai-influencers-solution"
          },
          {
            "label": "Customise",
            "href": "/ai-generated-content"
          }
        ]
      }
    ]
  },
  {
    "label": "More",
    "children": [
      {
        "label": "Business Growth",
        "children": [
          {
            "label": "Lead Generation",
            "href": "/lead-generation-solution"
          },
          {
            "label": "Inbound Content Marketing",
            "href": "/inbound-content-marketing"
          },
          {
            "label": "CRO",
            "href": "/conversion-rate-optimization"
          },
          {
            "label": "End-to-End Support",
            "href": "/end-to-end-support"
          }
        ]
      },
      {
        "label": "Telecom",
        "children": [
          {
            "label": "Cloud Telephony (IVR)",
            "href": "/cloud-telephony-solution"
          },
          {
            "label": "Internet Lease Line (Guidelines)",
            "href": "/internet-leased-line-solution"
          },
          {
            "label": "SIP Trunk",
            "href": "/sip-trunk-solution"
          },
          {
            "label": "MPLS",
            "href": "/mpls-solution"
          }
        ]
      },
      {
        "label": "Public Relations",
        "children": [
          {
            "label": "Print Media Marketing",
            "href": "/print-media-marketing"
          },
          {
            "label": "Celebrity Endorsements",
            "href": "/celebrity-influencer-collaborations"
          },
          {
            "label": "Event Marketing",
            "href": "/event-marketing"
          },
          {
            "label": "Exhibition Marketing",
            "href": "/exhibition-marketing"
          }
        ]
      },
      {
        "label": "Video Production",
        "children": [
          {
            "label": "UGC & Social Media Videos",
            "href": "/ugc-social-media-videos"
          },
          {
            "label": "Commercial & Corporate Videos",
            "href": "/commercial-corporate-videos"
          },
          {
            "label": "High-Production Cinematic Content",
            "href": "/high-production-cinematic"
          },
          {
            "label": "E-Commerce & Product Videos",
            "href": "/ecommerce-product-videos"
          }
        ]
      }
    ]
  },
  {
    "label": "Resources",
    "children": [
      {
        "label": "Blog",
        "href": "/blog"
      }
    ]
  }
];
