import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Phone, Building2, Handshake, TrendingUp, Award } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { PHONE, PHONE_HREF, openLead } from "@/content/home";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";

export const Route = createFileRoute("/partner")({
  component: PartnerPage,
  head: () => ({
    meta: [
      { title: "Our Technology Partners | TechBliss Solutions" },
      {
        name: "description",
        content:
          "Explore TechBliss's global technology partnerships with leading cloud, cybersecurity, and automation providers for digital transformation.",
      },
      {
        name: "keywords",
        content:
          "technology partners, cloud computing partners, cybersecurity alliances, digital transformation partners, TechBliss partnerships, IT services collaboration, enterprise security solutions",
      },
      { name: "robots", content: "index,follow" },
      {
        property: "og:title",
        content: "Our Technology Partners | TechBliss Solutions",
      },
      {
        property: "og:description",
        content:
          "See how TechBliss Solution collaborates with top global technology brands to deliver scalable cloud, security, and automation services.",
      },
      { property: "og:url", content: "https://techbliss.in/partner" },
      {
        property: "og:image",
        content: "https://techbliss.in/assets/images/partners-og.jpg",
      },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/partner" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildLocalBusinessLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbLd([{ label: "Partners", href: "/partner" }])
        ),
      },
    ],
  }),
});

const VENDOR_PARTNERS = [
  {
    name: "Google",
    category: "Cloud & Productivity",
    description: "Authorised Google Workspace reseller — licences, migration, and 24/7 support.",
  },
  {
    name: "Microsoft",
    category: "Cloud & Productivity",
    description: "Microsoft 365 CSP partner delivering licences, Teams rollout, and security.",
  },
  {
    name: "Zoho",
    category: "CRM & Automation",
    description: "Zoho One and suite implementation partner for CRM, HR, and finance.",
  },
  {
    name: "Redington",
    category: "Distribution",
    description: "Pan-India authorised distributor ensuring genuine licences and fast fulfilment.",
  },
  {
    name: "Ingram Micro",
    category: "Distribution",
    description: "Global technology distributor — hardware, software, and cloud solutions.",
  },
  {
    name: "Crayon",
    category: "Cloud Commerce",
    description: "Cloud software and services platform enabling multi-vendor licensing.",
  },
  {
    name: "Tata Tele Services",
    category: "Connectivity",
    description: "Enterprise connectivity and cloud telephony for unified communications.",
  },
];

const RESELLER_BENEFITS = [
  {
    icon: TrendingUp,
    title: "Competitive Margins",
    desc: "Best-in-class reseller margins on Google Workspace, Microsoft 365, and Zoho.",
  },
  {
    icon: Award,
    title: "Partner Certifications",
    desc: "Co-brand your offerings with our authorised partner credentials.",
  },
  {
    icon: Handshake,
    title: "Deal Registration",
    desc: "Protect your pipeline with deal registration and funnel transparency.",
  },
  {
    icon: Building2,
    title: "Dedicated Account Manager",
    desc: "A single point of contact for quotes, renewals, and technical escalations.",
  },
];

const RESELLER_STEPS = [
  "Fill in the partner enquiry form",
  "Our team reviews your profile within 24 hours",
  "Sign the partner agreement and receive credentials",
  "Start selling with full back-office support",
];

function PartnerPage() {
  return (
    <PageWrapper>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <Breadcrumbs items={[{ label: "Partners" }]} className="mb-3 text-primary-foreground" />
          <h1 className="font-heading text-4xl font-bold text-primary-foreground md:text-5xl">
            Our Technology <span className="text-[oklch(0.77_0.17_66)]">Partners</span>
          </h1>
          <p className="mt-4 text-blue-100 max-w-2xl text-lg">
            Meet the cloud, security and automation providers we work with.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#technology-partners" className="inline-flex min-h-11 items-center rounded-xl bg-background px-4 font-semibold text-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">View technology partners</a>
            <a href="#reseller-programme" className="inline-flex min-h-11 items-center rounded-xl border border-primary-foreground/60 px-4 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">Reseller programme</a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">TechBliss Solutions</h2>
            <p className="text-slate-600 text-lg">
              We work with technology partners on cloud computing, digital transformation, IT services and cybersecurity. These partnerships support the automation, security and cloud services we provide to businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Vendor showcase */}
      <section id="technology-partners" tabIndex={-1} className="scroll-mt-[var(--site-header-clearance)] bg-slate-50 py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">Our Trusted Partners</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {VENDOR_PARTNERS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <span className="text-xs font-semibold uppercase tracking-wide text-[oklch(0.77_0.17_66)]">{p.category}</span>
                <h3 className="text-xl font-bold text-slate-900 mt-1 mb-2">{p.name}</h3>
                <p className="text-slate-500 text-sm">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reseller programme */}
      <section id="reseller-programme" tabIndex={-1} className="scroll-mt-[var(--site-header-clearance)] bg-white py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-[oklch(0.77_0.17_66)]">Reseller Programme</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">
                Become a TechBliss Reseller
              </h2>
              <p className="text-slate-600 mb-8">
                Grow your IT business by reselling Google Workspace, Microsoft 365, and Zoho through TechBliss. We handle the back-office so you can focus on closing deals.
              </p>
              <div className="grid gap-4">
                {RESELLER_BENEFITS.map((b) => (
                  <div key={b.title} className="flex items-start gap-4 p-4 rounded-xl bg-blue-50">
                    <b.icon className="text-[oklch(0.6_0.16_245)] mt-0.5 shrink-0" size={22} />
                    <div>
                      <p className="font-semibold text-slate-800">{b.title}</p>
                      <p className="text-sm text-slate-500">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">How It Works</h3>
              <div className="flex flex-col gap-4 mb-8">
                {RESELLER_STEPS.map((step, idx) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold">
                      {idx + 1}
                    </span>
                    <p className="text-blue-100 text-sm">{step}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => openLead("Partner Page - Reseller Enquiry")}
                  className="w-full bg-[oklch(0.77_0.17_66)] text-slate-900 font-semibold py-3 rounded-xl hover:brightness-110 transition-all"
                >
                  Enquire About Reseller Partnership
                </button>
                <div className="flex items-center justify-center gap-2 text-blue-100 text-sm">
                  <CheckCircle2 size={14} />
                  No upfront fees · Respond within 24 hours
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">Questions About Our Partnerships?</h2>
          <p className="text-slate-500 mb-8">
            Whether you want to know more about our vendor alliances or join our reseller network, our team is happy to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => openLead("Partner Page - Contact")}
              className="bg-[oklch(0.6_0.16_245)] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors"
            >
              Ask about partnerships
            </button>
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 border-2 border-[oklch(0.6_0.16_245)] text-[oklch(0.6_0.16_245)] font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              <Phone size={18} />
              {PHONE}
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
