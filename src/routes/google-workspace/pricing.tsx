import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check, Minus, ArrowRight, MessageCircle, ChevronDown,
} from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { Reveal, Eyebrow, Magnetic, MeshBg, EASE } from "@/components/home/ui";
import { openLead } from "@/content/home";
import { WHATSAPP_HREF } from "@/content/home";

export const Route = createFileRoute("/google-workspace/pricing")({
  head: () => ({
    meta: [
      { title: "Google Workspace Pricing in India | INR Plans | TechBliss Solutions" },
      {
        name: "description",
        content:
          "Compare Google Workspace pricing plans in India — Business Starter, Standard, Plus and Enterprise in Indian Rupees. No hidden fees. Setup, migration and support included.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      { property: "og:title", content: "Google Workspace Pricing India | TechBliss Solutions" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/google-workspace/pricing" }],
  }),
  component: GwPricingPage,
});

// ── data ─────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    name: "Business Starter",
    price: "₹136",
    period: "/user/month",
    desc: "For small teams getting started with a custom business domain.",
    features: [
      "30 GB storage per user",
      "Gmail with custom domain",
      "Meet for 100 participants",
      "Google Chat & Calendar",
      "Standard admin console",
    ],
    cta: "Get Starter",
    popular: false,
    enterprise: false,
  },
  {
    name: "Business Standard",
    price: "₹736",
    period: "/user/month",
    desc: "For growing teams that need more storage and recording.",
    features: [
      "2 TB storage per user",
      "Meet recording included",
      "Up to 150 participants",
      "Shared Drives",
      "Noise cancellation in Meet",
    ],
    cta: "Get Standard",
    popular: true,
    enterprise: false,
  },
  {
    name: "Business Plus",
    price: "₹1,380",
    period: "/user/month",
    desc: "For teams that need enhanced security and eDiscovery.",
    features: [
      "5 TB storage per user",
      "Up to 500 Meet participants",
      "Vault — eDiscovery & archiving",
      "Advanced endpoint management",
      "Attendance tracking in Meet",
    ],
    cta: "Get Plus",
    popular: false,
    enterprise: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "For larger organisations needing enterprise-grade admin and security.",
    features: [
      "Unlimited storage",
      "Up to 1,000 Meet participants",
      "Data Loss Prevention (DLP)",
      "Dedicated account manager",
      "Enterprise security controls",
    ],
    cta: "Talk to Sales",
    popular: false,
    enterprise: true,
  },
] as const;

type FeatureValue = string | boolean;

interface FeatureRow {
  name: string;
  values: [FeatureValue, FeatureValue, FeatureValue, FeatureValue];
}

interface FeatureGroup {
  title: string;
  rows: FeatureRow[];
}

const FEATURE_GROUPS: FeatureGroup[] = [
  {
    title: "Core Apps & Collaboration",
    rows: [
      { name: "Gmail (custom domain)", values: [true, true, true, true] },
      { name: "Google Docs, Sheets & Slides", values: [true, true, true, true] },
      { name: "Google Drive", values: [true, true, true, true] },
      { name: "Google Meet participants", values: ["100", "150", "500", "1,000"] },
      { name: "Shared Drives", values: [false, true, true, true] },
      { name: "Google Chat & Spaces", values: [true, true, true, true] },
      { name: "Google Calendar", values: [true, true, true, true] },
      { name: "Google Sites", values: [true, true, true, true] },
    ],
  },
  {
    title: "Storage & Meeting",
    rows: [
      { name: "Storage per user", values: ["30 GB", "2 TB", "5 TB", "Custom"] },
      { name: "Meet recording", values: [false, true, true, true] },
      { name: "Noise cancellation in Meet", values: [false, true, true, true] },
      { name: "Attendance tracking in Meet", values: [false, false, true, true] },
    ],
  },
  {
    title: "Security & Compliance",
    rows: [
      { name: "2-step verification enforcement", values: [true, true, true, true] },
      { name: "Mobile device management", values: ["Basic", "Basic", "Advanced", "Enterprise"] },
      { name: "Vault — eDiscovery & archiving", values: [false, false, true, true] },
      { name: "Data Loss Prevention (DLP)", values: [false, false, false, true] },
      { name: "Security audit log", values: [true, true, true, true] },
    ],
  },
  {
    title: "TechBliss Reseller Benefits",
    rows: [
      { name: "Setup & domain configuration", values: [true, true, true, true] },
      { name: "Email migration included", values: [true, true, true, true] },
      { name: "60+ module onboarding training", values: [true, true, true, true] },
      { name: "24/7 technical support", values: [true, true, true, true] },
      { name: "Dedicated account manager", values: [false, false, false, true] },
      { name: "Annual billing discount", values: [true, true, true, true] },
    ],
  },
];

const FAQS = [
  {
    q: "How much does Google Workspace cost per user in India?",
    a: "Google Workspace starts at ₹136 per user per month for Business Starter (billed annually). Business Standard is ₹736/user/month, Business Plus is ₹1,380/user/month, and Enterprise is custom-priced based on team size.",
  },
  {
    q: "Does the price include setup and migration?",
    a: "Yes — when you buy through TechBliss, domain setup, DNS configuration, and email migration are included in every plan at no extra charge.",
  },
  {
    q: "Can I add or remove users after purchasing?",
    a: "Yes. You can add users anytime and billing adjusts accordingly. Removing users takes effect from the next billing cycle.",
  },
  {
    q: "What is the difference between Business Standard and Business Plus?",
    a: "Business Plus adds 5 TB storage (vs 2 TB), Vault for eDiscovery and archiving, advanced endpoint management, and attendance tracking in Meet. Standard suits most growing teams; Plus is for teams with compliance requirements.",
  },
  {
    q: "Is annual billing mandatory?",
    a: "No — monthly billing is available. Annual billing typically works out cheaper per user. The prices shown are annual billing rates.",
  },
  {
    q: "Are there any hidden charges?",
    a: "Not when quoted properly. The price you receive covers the licence, setup, migration, and support. We flag all-in pricing upfront so there is no surprise invoice.",
  },
];

// ── sub-components ────────────────────────────────────────────────────────────

function FeatureCell({ v }: { v: FeatureValue }) {
  if (v === true)
    return (
      <span className="flex justify-center">
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-primary/10">
          <Check size={12} className="text-primary" />
        </span>
      </span>
    );
  if (v === false)
    return (
      <span className="flex justify-center text-muted-foreground/35">
        <Minus size={14} />
      </span>
    );
  return (
    <span className="block text-center text-xs text-muted-foreground leading-snug">{v}</span>
  );
}

// ── page ─────────────────────────────────────────────────────────────────────

function GwPricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageWrapper>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-surface py-[clamp(72px,8vw,120px)]">
        <MeshBg tone="mix" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-sm font-semibold text-primary mb-6">
              Authorised Google Workspace Reseller · India
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-heading text-[clamp(30px,4.5vw,54px)] font-extrabold text-ink leading-[1.1] tracking-tight">
              Google Workspace Pricing in India
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 mx-auto max-w-2xl text-base text-muted-foreground leading-relaxed">
              All prices in Indian Rupees, billed annually. Setup, migration, and 24/7 support
              included with every TechBliss plan — no hidden charges.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing")}>
                Get a Free Quote <ArrowRight size={15} />
              </Magnetic>
              <a
                href={WHATSAPP_HREF}
                className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.06] px-5 py-3 text-sm font-medium text-[#1a9e4a] hover:bg-[#25D366]/[0.12] transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Pricing cards ── */}
      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <Eyebrow>Current Plans</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,38px)] font-bold text-ink mt-3 mb-10">
              Choose the right plan for your team
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {PLANS.map((plan, i) => (
              <Reveal key={plan.name} delay={i * 0.07}>
                <div
                  className={`relative flex flex-col rounded-2xl border p-6 h-full ${
                    plan.popular
                      ? "border-primary shadow-soft ring-2 ring-primary/20 bg-primary/[0.03]"
                      : "bg-background hover:shadow-soft transition-shadow"
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-amber px-3 py-1 text-[11px] font-bold text-white tracking-wide whitespace-nowrap">
                      Most Popular
                    </span>
                  )}
                  <div>
                    <h3 className="font-heading text-base font-bold text-ink">{plan.name}</h3>
                    <div className="mt-3 flex items-baseline gap-1">
                      <span
                        className={`font-heading font-extrabold leading-none ${
                          plan.enterprise ? "text-2xl text-primary" : "text-3xl text-primary"
                        }`}
                      >
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-xs text-muted-foreground">{plan.period}</span>
                      )}
                    </div>
                    <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{plan.desc}</p>
                  </div>

                  <ul className="mt-5 flex-1 space-y-2">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-ink/80">
                        <Check size={13} className="text-primary shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => openLead("GW Pricing")}
                    className={`mt-6 w-full rounded-xl py-2.5 text-sm font-semibold transition-colors ${
                      plan.popular
                        ? "bg-primary text-white hover:bg-primary/90"
                        : "border border-primary/25 text-primary hover:bg-primary/[0.07]"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-5 text-xs text-muted-foreground">
              * Prices shown are indicative annual billing rates (ex-GST). Contact us for exact
              reseller pricing and volume discounts. Last updated: July 2026.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Feature comparison table ── */}
      <section
        id="comparison"
        className="relative overflow-hidden py-[clamp(64px,8vw,112px)] bg-surface"
      >
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <Eyebrow>Full Comparison</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,38px)] font-bold text-ink mt-3 mb-8">
              Compare every feature, side by side
            </h2>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-primary/15 shadow-soft">
              <table className="w-full min-w-[600px] border-collapse text-sm">
                {/* sticky header — stays visible while scrolling the page */}
                <thead className="sticky top-16 z-20">
                  <tr className="bg-primary text-white">
                    <th className="w-[36%] px-5 py-4 text-left font-heading font-semibold">
                      Feature
                    </th>
                    {PLANS.map((p) => (
                      <th
                        key={p.name}
                        className={`w-[16%] px-4 py-4 text-center font-heading font-semibold ${
                          p.popular ? "bg-primary/80" : ""
                        }`}
                      >
                        <div className="text-[11px] font-bold tracking-wide opacity-80">
                          {p.name.replace("Business ", "")}
                        </div>
                        <div
                          className={`text-sm font-extrabold mt-0.5 ${
                            p.popular ? "text-amber" : "text-white"
                          }`}
                        >
                          {p.price}
                          {p.period ? "/mo" : ""}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {FEATURE_GROUPS.map((group, gi) => (
                  <tbody key={gi}>
                    {/* group header row */}
                    <tr className="bg-primary/[0.06]">
                      <td
                        colSpan={5}
                        className="px-5 py-3 font-heading text-[11px] font-bold uppercase tracking-widest text-primary"
                      >
                        {group.title}
                      </td>
                    </tr>
                    {/* feature rows */}
                    {group.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className={`border-b border-primary/5 transition-colors hover:bg-primary/5 ${
                          ri % 2 === 0 ? "bg-background" : "bg-surface/50"
                        }`}
                      >
                        <td className="px-5 py-3.5 text-sm font-medium text-ink">{row.name}</td>
                        {row.values.map((v, vi) => (
                          <td key={vi} className="px-4 py-3.5 text-center">
                            <FeatureCell v={v} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                ))}
              </table>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing Compare")}>
                Get a Quote <ArrowRight size={15} />
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mb-8 text-center">
              Google Workspace Pricing FAQs
            </h2>
          </Reveal>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <Reveal key={i} delay={i * 0.04}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-background ${
                    openFaq === i ? "shadow-soft" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-heading text-sm font-semibold text-ink hover:bg-surface/50 transition-colors"
                    aria-expanded={openFaq === i}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-primary transition-transform duration-300 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {openFaq === i && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: EASE }}
                      >
                        <p className="border-t px-6 pb-5 pt-4 text-sm text-muted-foreground leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="relative overflow-hidden py-[clamp(64px,8vw,100px)] bg-surface">
        <MeshBg tone="mix" />
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <h2 className="font-heading text-[clamp(24px,3vw,40px)] font-bold text-ink mb-4">
              Ready for a clear Google Workspace pricing quote?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Get a free, all-in pricing breakdown for your team size — no obligation, no hidden
              line items.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing CTA")}>
                Get My Free Quote <ArrowRight size={15} />
              </Magnetic>
              <a
                href={WHATSAPP_HREF}
                className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.06] px-5 py-3 text-sm font-medium text-[#1a9e4a] hover:bg-[#25D366]/[0.12] transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
