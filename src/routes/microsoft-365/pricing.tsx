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

export const Route = createFileRoute("/microsoft-365/pricing")({
  head: () => ({
    meta: [
      { title: "Microsoft 365 Pricing in India | INR Plans | TechBliss Solutions" },
      {
        name: "description",
        content:
          "Compare Microsoft 365 pricing plans in India — Business Basic, Standard, Premium and Enterprise in Indian Rupees. Setup, migration and 24/7 support included.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      { property: "og:title", content: "Microsoft 365 Pricing India | TechBliss Solutions" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/microsoft-365/pricing" }],
  }),
  component: M365PricingPage,
});

// ── data ─────────────────────────────────────────────────────────────────────

const PLANS = [
  {
    name: "Business Basic",
    price: "₹167",
    period: "/user/month",
    desc: "Web and mobile Office apps with Exchange, Teams, and SharePoint.",
    features: [
      "Web & mobile Office apps",
      "Exchange Online mailbox",
      "Microsoft Teams chat & meetings",
      "1 TB OneDrive per user",
      "SharePoint site access",
    ],
    cta: "Get Basic",
    popular: false,
    enterprise: false,
  },
  {
    name: "Business Standard",
    price: "₹843",
    period: "/user/month",
    desc: "Fully installed desktop Office apps for teams that need them.",
    features: [
      "Desktop Word, Excel, PowerPoint, Outlook",
      "Microsoft Teams with recording",
      "1 TB OneDrive per user",
      "Microsoft Loop & Clipchamp",
      "Up to 300 users",
    ],
    cta: "Get Standard",
    popular: true,
    enterprise: false,
  },
  {
    name: "Business Premium",
    price: "Contact Us",
    period: "",
    desc: "Desktop apps plus Intune, Defender for Business, and Entra ID P1.",
    features: [
      "Intune device management (MDM/MAM)",
      "Defender for Business endpoint protection",
      "Entra ID P1 conditional access",
      "Windows 11 Pro upgrade rights",
      "Capped at 300 users",
    ],
    cta: "Talk to Us",
    popular: false,
    enterprise: false,
  },
  {
    name: "Enterprise E3",
    price: "Contact Us",
    period: "",
    desc: "Unlimited scale with compliance, DLP, and advanced archiving.",
    features: [
      "No user cap",
      "Unlimited mailbox archiving",
      "Data Loss Prevention (DLP)",
      "Microsoft Purview compliance",
      "Advanced eDiscovery",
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
    title: "Apps & Core Services",
    rows: [
      { name: "Exchange Online (business email)", values: [true, true, true, true] },
      { name: "Desktop Office apps (Word, Excel, etc.)", values: ["Web only", true, true, true] },
      { name: "Microsoft Teams chat & meetings", values: [true, true, true, true] },
      { name: "SharePoint & OneDrive", values: [true, true, true, true] },
      { name: "OneDrive storage per user", values: ["1 TB", "1 TB", "1 TB", "Unlimited"] },
      { name: "Microsoft Loop", values: [false, true, true, true] },
      { name: "Clipchamp video editor", values: [false, true, true, true] },
    ],
  },
  {
    title: "Meetings & Collaboration",
    rows: [
      { name: "Teams meeting recording", values: [true, true, true, true] },
      { name: "Webinar hosting", values: [false, true, true, true] },
      { name: "Max meeting participants", values: ["300", "300", "300", "1,000"] },
      { name: "Live captions in Teams", values: [true, true, true, true] },
    ],
  },
  {
    title: "Security & Device Management",
    rows: [
      { name: "Multi-factor authentication (MFA)", values: [true, true, true, true] },
      { name: "Microsoft Intune (MDM/MAM)", values: [false, false, true, true] },
      { name: "Defender for Business", values: [false, false, true, true] },
      { name: "Entra ID P1 conditional access", values: [false, false, true, true] },
      { name: "Windows 11 Pro upgrade rights", values: [false, false, true, true] },
      { name: "Data Loss Prevention (DLP)", values: [false, false, false, true] },
      { name: "Unlimited mailbox archiving", values: [false, false, false, true] },
    ],
  },
  {
    title: "TechBliss Reseller Benefits",
    rows: [
      { name: "Setup & domain configuration", values: [true, true, true, true] },
      { name: "Email & data migration", values: [true, true, true, true] },
      { name: "Teams & SharePoint rollout", values: [true, true, true, true] },
      { name: "24/7 technical support", values: [true, true, true, true] },
      { name: "Intune & Defender configuration", values: [false, false, true, true] },
      { name: "Dedicated account manager", values: [false, false, false, true] },
    ],
  },
];

const FAQS = [
  {
    q: "How much does Microsoft 365 Business Basic cost in India?",
    a: "Microsoft 365 Business Basic starts at ₹167 per user per month (annual billing). Business Standard is ₹843/user/month. Business Premium and Enterprise E3 are contact-us pricing based on headcount.",
  },
  {
    q: "What is the difference between Business Basic and Business Standard?",
    a: "Business Basic includes only web and mobile versions of Office apps. Business Standard adds fully installed desktop Word, Excel, PowerPoint, and Outlook, plus Teams recording, Microsoft Loop, and Clipchamp.",
  },
  {
    q: "Does Business Premium include device management?",
    a: "Yes — Business Premium includes Microsoft Intune for mobile device and app management, Defender for Business for endpoint protection, and Entra ID P1 for conditional access policies.",
  },
  {
    q: "Is there a user limit on Business plans?",
    a: "Yes, all Business tier plans (Basic, Standard, Premium) are capped at 300 users per tenant. For more than 300 users, Enterprise E1, E3, or E5 is the right choice.",
  },
  {
    q: "Does the price include setup and migration?",
    a: "Yes — when you purchase through TechBliss, domain setup, DNS configuration, mailbox migration, and Teams rollout are included at no extra charge.",
  },
  {
    q: "Can you configure Intune and Defender, or just sell the licence?",
    a: "We configure both fully — device enrolment, app protection policies, and Defender for Business alert routing — not just licence provisioning.",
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

function M365PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <PageWrapper>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-surface py-[clamp(72px,8vw,120px)]">
        <MeshBg tone="mix" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-sm font-semibold text-primary mb-6">
              Authorised Microsoft 365 Reseller · India
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-heading text-[clamp(30px,4.5vw,54px)] font-extrabold text-ink leading-[1.1] tracking-tight">
              Microsoft 365 Pricing in India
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
              <Magnetic variant="primary" onClick={() => openLead("M365 Pricing")}>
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
              Choose the right Microsoft 365 plan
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
                          plan.enterprise || plan.price === "Contact Us"
                            ? "text-2xl text-primary"
                            : "text-3xl text-primary"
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
                    onClick={() => openLead("M365 Pricing")}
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
              * Prices shown are indicative annual billing rates (ex-GST). Business Premium and
              Enterprise pricing on request. Contact us for exact reseller pricing and volume
              discounts. Last updated: December 2026.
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
              Compare every plan, side by side
            </h2>
          </Reveal>

          <Reveal>
            <div className="overflow-x-auto rounded-2xl border border-primary/15 shadow-soft">
              <table className="w-full min-w-[600px] border-collapse text-sm">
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
                    <tr className="bg-primary/[0.06]">
                      <td
                        colSpan={5}
                        className="px-5 py-3 font-heading text-[11px] font-bold uppercase tracking-widest text-primary"
                      >
                        {group.title}
                      </td>
                    </tr>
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
              <Magnetic variant="primary" onClick={() => openLead("M365 Pricing Compare")}>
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
              Microsoft 365 Pricing FAQs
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
              Ready for a clear Microsoft 365 pricing quote?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Get a free, all-in pricing breakdown for your team size — no obligation, no hidden
              line items.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("M365 Pricing CTA")}>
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
