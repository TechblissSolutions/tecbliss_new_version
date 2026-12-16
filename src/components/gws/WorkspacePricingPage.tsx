import { useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
import { GWSComparisonTable } from "@/components/gws/ComparisonTable";
import { PageWrapper } from "@/components/page/PageWrapper";
import { Reveal, Eyebrow, Magnetic, MeshBg, EASE } from "@/components/home/ui";
import { openLead } from "@/content/home";
import { WHATSAPP_HREF } from "@/content/home";

import type { LandingPageData } from "@/types/landing";

type Billing = "annual" | "monthly";
type PriceCardPlan = {
  name: string;
  priceAnnual: string;
  priceMonthly: string;
  period: string;
  desc: string;
  features: readonly string[];
  cta: string;
  popular: boolean;
  enterprise: boolean;
};

const PLAN_COLORS = ["#10b981", "#2563eb", "#8b5cf6", "#f59e0b"] as const;

const PLANS = [
  {
    name: "Business Starter",
    priceAnnual: "₹136",
    priceMonthly: "₹170",
    period: "/user/month",
    desc: "For small teams getting started with a custom business email.",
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
    priceAnnual: "₹736",
    priceMonthly: "₹920",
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
    priceAnnual: "₹1,380",
    priceMonthly: "₹1,730",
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
    priceAnnual: "Custom",
    priceMonthly: "Custom",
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


export const workspacePricingFaqs = [
  {
    q: "How much does Google Workspace cost per user in India?",
    a: "Google Workspace starts at ₹136 per user per month for Business Starter (billed annually) or ₹170 billed monthly. Standard is ₹736/user/month annually (₹920 monthly). Plus is ₹1,380/user/month annually (₹1,730 monthly). Enterprise pricing is custom — contact TechBliss for a quote.",
  },
  {
    q: "Can I buy Google Workspace in India in Indian Rupees?",
    a: "Yes. As an authorised Google Workspace reseller, TechBliss bills entirely in INR (Indian Rupees) with GST-compliant invoices. No dollar conversion, no hidden forex charges.",
  },
  {
    q: "What is included in Google Workspace Business Starter?",
    a: "Business Starter includes Gmail with a custom domain, 30 GB Drive storage per user, Google Meet for up to 100 participants, Docs, Sheets, Slides, Calendar, Chat, and admin console. When you buy through TechBliss, domain setup, DNS configuration, and email migration are also included at no extra cost.",
  },
  {
    q: "What is the difference between annual and monthly billing?",
    a: "Annual billing saves roughly 20% compared to paying month-to-month. For example, Business Starter is ₹136/user/month on annual vs ₹170/user/month on monthly. Annual is better value for teams with steady headcount; monthly suits short-term projects or seasonal hiring.",
  },
  {
    q: "Does the Google Workspace price include setup and migration?",
    a: "Yes — when you purchase through TechBliss. We include domain and DNS setup, MX record configuration, and full email migration from your existing provider (G Suite legacy, Microsoft Exchange, cPanel, Zoho, etc.) at no extra charge for every plan.",
  },
  {
    q: "Can I add or remove users anytime?",
    a: "Yes. You can add users at any time and billing adjusts on a pro-rata basis. Removing users takes effect from the next billing cycle. TechBliss handles all licence changes — just send us a message.",
  },
  {
    q: "What is the difference between Business Standard and Business Plus?",
    a: "Business Plus adds 5 TB storage per user (vs 2 TB), Google Vault for eDiscovery and archiving, advanced endpoint management, up to 500 Meet participants (vs 150), and attendance tracking. Standard suits most growing teams; Plus is for teams with legal, compliance or HR requirements.",
  },
  {
    q: "Is Google Workspace worth it for a small business in India?",
    a: "Yes, for most businesses with a custom domain. It eliminates spam-prone free Gmail, provides shared Drives for team collaboration, and grows with you. The Business Starter plan at ₹136/user/month is cost-effective even for 2-person teams.",
  },
  {
    q: "How does Google Workspace compare to Microsoft 365 for Indian businesses?",
    a: "Google Workspace is typically better value for teams that prefer browser-based collaboration (Docs, Sheets, Slides). Microsoft 365 is stronger if your team relies on desktop Office apps (Word, Excel, PowerPoint) or Windows-centric IT. TechBliss is an authorised reseller for both — we can help you choose.",
  },
  {
    q: "What is the minimum number of users for Google Workspace in India?",
    a: "There is no minimum. You can buy a single-seat licence. TechBliss handles individual and small-team purchases with the same full setup and support as larger enterprise accounts.",
  },
  {
    q: "Can I try Google Workspace free before buying?",
    a: "Google offers a 14-day free trial. TechBliss sets it up for you — including domain configuration — so you can test with your real domain and team before committing to a paid plan.",
  },
  {
    q: "Are there volume discounts for Google Workspace in India?",
    a: "Yes. For teams of 50 seats or more, TechBliss negotiates volume pricing. For 300+ seats, enterprise pricing with a dedicated account manager applies. Contact us for a custom quote tailored to your team size.",
  },
];

// ── sub-components ────────────────────────────────────────────────────────────

function GwIcon({ size = 24, muted = false }: { size?: number; muted?: boolean }) {
  const a = muted ? "0.55" : "1";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Google Workspace" fill="none">
      <rect x="0.5" y="0.5" width="10" height="10" rx="1.5" fill={`rgba(66,133,244,${a})`} />
      <rect x="13.5" y="0.5" width="10" height="10" rx="1.5" fill={`rgba(234,67,53,${a})`} />
      <rect x="0.5" y="13.5" width="10" height="10" rx="1.5" fill={`rgba(52,168,83,${a})`} />
      <rect x="13.5" y="13.5" width="10" height="10" rx="1.5" fill={`rgba(251,188,5,${a})`} />
    </svg>
  );
}

function BillingToggle({
  billing,
  onChange,
}: {
  billing: Billing;
  onChange: (b: Billing) => void;
}) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <div className="flex items-center justify-center gap-3 mb-4">
      <div className="relative flex items-center rounded-full border border-primary/20 bg-surface p-1 gap-1">
        {(["annual", "monthly"] as Billing[]).map((opt) => (
          <button
            key={opt}
            onClick={() => onChange(opt)}
            className={`relative z-10 flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-200 ${
              billing === opt ? "text-white" : "text-muted-foreground hover:text-ink"
            }`}
          >
            {billing === opt && (
              <motion.span
                layoutId="gw-billing-pill"
                className="absolute inset-0 rounded-full bg-primary"
                {...(shouldReduceMotion ? {} : { transition: { duration: 0.25, ease: EASE } })}
              />
            )}
            <span className="relative z-10 capitalize">{opt}</span>
            {opt === "annual" && (
              <span
                className={`relative z-10 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  billing === "annual" ? "bg-amber/20 text-amber" : "bg-amber/10 text-amber/70"
                }`}
              >
                Save 20%
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

function UserCalculator({
  count,
  onChange,
}: {
  count: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-center gap-3 mb-10">
      <span className="text-sm font-medium text-muted-foreground hidden sm:block">
        Your team size:
      </span>
      <div className="flex items-center rounded-full border border-primary/25 bg-surface overflow-hidden shadow-sm">
        <button
          onClick={() => onChange(Math.max(1, count - 1))}
          className="w-11 h-11 flex items-center justify-center text-deep hover:bg-primary/[0.08] font-bold text-xl transition-colors leading-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deep"
          aria-label="Decrease users"
        >
          −
        </button>
        <input
          type="number"
          aria-label="Team size in users"
          value={count}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            if (!isNaN(v) && v >= 1 && v <= 10000) onChange(v);
          }}
          className="h-11 w-16 text-center font-bold text-ink bg-transparent text-base focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deep [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          min={1}
          max={10000}
        />
        <button
          onClick={() => onChange(Math.min(10000, count + 1))}
          className="w-11 h-11 flex items-center justify-center text-deep hover:bg-primary/[0.08] font-bold text-xl transition-colors leading-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-deep"
          aria-label="Increase users"
        >
          +
        </button>
      </div>
      <span className="text-sm font-medium text-muted-foreground">
        {count === 1 ? "user" : "users"}
      </span>
    </div>
  );
}

function PriceDisplay({
  plan,
  billing,
  userCount,
  accentColor,
}: {
  plan: PriceCardPlan;
  billing: Billing;
  userCount: number;
  accentColor: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const price = billing === "annual" ? plan.priceAnnual : plan.priceMonthly;
  const isContact = price === "Custom";
  const numericPrice = isContact ? null : parseInt(price.replace(/[₹,]/g, ""));
  const totalMonthly = numericPrice !== null ? numericPrice * userCount : null;

  return (
    <div className="mt-4 pb-4 border-b border-primary/8">
      <div className="flex items-baseline gap-1.5">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${plan.name}-${billing}`}
            className={`font-heading font-extrabold leading-none ${
              isContact ? "text-2xl" : "text-[2.5rem]"
            }`}
            style={{ color: accentColor }}
            initial={shouldReduceMotion ? {} : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? {} : { opacity: 0, y: 10 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            {price}
          </motion.span>
        </AnimatePresence>
        {plan.period && (
          <span className="text-[11px] text-muted-foreground leading-tight">
            /user
            <br />
            per month
          </span>
        )}
      </div>
      <div className="mt-2 min-h-[1.25rem]">
        {totalMonthly !== null && (
          <AnimatePresence mode="wait">
            <motion.p
              key={`total-${plan.name}-${billing}-${userCount}`}
              className="text-xs text-muted-foreground"
              initial={shouldReduceMotion ? {} : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={shouldReduceMotion ? {} : { opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {userCount > 1
                ? `₹${totalMonthly.toLocaleString("en-IN")}/month for ${userCount} users`
                : `₹${totalMonthly.toLocaleString("en-IN")}/month`}
              {billing === "annual" ? " · billed annually" : " · billed monthly"}
            </motion.p>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}

// ── page ─────────────────────────────────────────────────────────────────────

function PricingDetails({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="mt-5 rounded-xl border bg-background px-4 py-3 text-left text-sm leading-relaxed text-muted-foreground">
      <summary className="cursor-pointer font-heading font-semibold text-ink focus-visible:outline-2 focus-visible:outline-primary">{title}</summary>
      <div className="mt-3 space-y-3">{children}</div>
    </details>
  );
}

export function WorkspacePricingPage({ legacyPage }: { legacyPage?: LandingPageData } = {}) {
  const [billing, setBilling] = useState<Billing>("annual");
  const [userCount, setUserCount] = useState<number>(5);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const legacyHero = legacyPage?.hero;
  const legacyPlans = legacyPage?.pricing;
  const legacyFaqs = legacyPage?.faqs;
  const legacyCta = legacyPage?.finalCta ?? legacyPage?.cta;
  const legacyIntro = legacyPage?.intro;
  const legacyServices = legacyPage?.services;
  const legacyTools = legacyPage?.tools;
  const legacyWhy = legacyPage?.whyChoose;
  const legacyProcess = legacyPage?.process;
  const plans: readonly PriceCardPlan[] = legacyPlans?.plans.map((plan) => ({
    name: plan.name,
    priceAnnual: plan.price,
    priceMonthly: plan.priceMonthly ?? plan.price,
    period: plan.period ? `/${plan.period.replace(/^\//, "")}` : "",
    desc: plan.desc ?? "",
    features: plan.features,
    cta: plan.cta.text,
    popular: Boolean(plan.featured),
    enterprise: plan.price === "Custom",
  })) ?? PLANS;
  const legacyPrices = legacyPlans && Object.fromEntries(legacyPlans.plans.map((plan) => [plan.name, plan.price]));

  return (
    <PageWrapper template="pricing">
      {/* ── Hero ── */}
      <section data-page-section="hero" className="relative overflow-hidden bg-surface py-[clamp(72px,8vw,120px)]">
        <MeshBg tone="mix" />
        <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-sm font-semibold text-primary mb-6">
              {legacyHero?.eyebrow ?? "Authorised Google Workspace Reseller · India"}
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-heading text-[clamp(30px,4.5vw,54px)] font-extrabold text-ink leading-[1.1] tracking-tight">
              {legacyHero?.titleHtml.replace(/<[^>]+>/g, "") ?? "Google Workspace Pricing in India"}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-5 mx-auto max-w-2xl text-base text-muted-foreground leading-relaxed">
              {legacyHero?.subheading ?? "All prices in Indian Rupees (INR). Setup, migration, training, and 24/7 support included with every TechBliss plan — no hidden charges."}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing")}>
                {legacyHero?.primaryCta.text ?? "Get a Free Quote"} <ArrowRight size={15} />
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

      {/* ── Billing toggle + User calculator + Pricing cards ── */}
      <section data-page-section="pricing" className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <Eyebrow>{legacyPlans?.eyebrow ?? "Current Plans"}</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,38px)] font-bold text-ink mt-3 mb-8">
              {legacyPlans?.title ?? "Choose the right plan for your team"}
            </h2>
            {legacyPlans?.text && <p className="mb-5 max-w-3xl text-muted-foreground">{legacyPlans.text}</p>}
          </Reveal>

          <Reveal delay={0.05}>
            {(!legacyPlans || legacyPlans.plans.some((plan) => plan.priceMonthly)) && <BillingToggle billing={billing} onChange={setBilling} />}
            <UserCalculator count={userCount} onChange={setUserCount} />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {plans.map((plan, i) => {
              const accent = PLAN_COLORS[i] ?? "#2563eb";
              return (
                <Reveal key={plan.name} delay={i * 0.07}>
                  <div
                    className={`relative flex flex-col rounded-2xl overflow-hidden h-full transition-all duration-300 ${
                      plan.popular
                        ? "shadow-xl ring-2 ring-primary/30"
                        : "border border-primary/10 bg-background hover:shadow-lg hover:-translate-y-0.5"
                    }`}
                  >
                    {/* Colored accent top bar */}
                    <div className="h-1 w-full shrink-0" style={{ background: accent }} />

                    {/* Popular plan — tinted header */}
                    {plan.popular ? (
                      <>
                        <div className="bg-primary px-5 pt-4 pb-4">
                          <GwIcon size={28} muted />
                          <div className="flex items-center justify-between mb-1 mt-2">
                            <h3 className="font-heading text-base font-bold text-white">
                              {plan.name}
                            </h3>
                            <span className="rounded-full bg-amber px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wide">
                              Popular
                            </span>
                          </div>
                          <p className="text-xs text-white/60 leading-relaxed mb-3">{plan.desc}</p>
                          {/* Price in popular header */}
                          <div className="pb-3 border-b border-white/15">
                            <div className="flex items-baseline gap-1.5">
                              <AnimatePresence mode="wait">
                                <motion.span
                                  key={`${plan.name}-${billing}`}
                                  className="font-heading font-extrabold leading-none text-[2.5rem] text-white"
                                  initial={{ opacity: 0, y: -10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 10 }}
                                  transition={{ duration: 0.18, ease: EASE }}
                                >
                                  {billing === "annual" ? plan.priceAnnual : plan.priceMonthly}
                                </motion.span>
                              </AnimatePresence>
                              <span className="text-[11px] text-white/50 leading-tight">
                                /user
                                <br />
                                per month
                              </span>
                            </div>
                            {(() => {
                              const price =
                                billing === "annual" ? plan.priceAnnual : plan.priceMonthly;
                              const numeric = parseInt(price.replace(/[₹,]/g, ""));
                              const total = numeric * userCount;
                              return !isNaN(total) ? (
                                <AnimatePresence mode="wait">
                                  <motion.p
                                    key={`total-pop-${billing}-${userCount}`}
                                    className="mt-1.5 text-xs text-white/50"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.15 }}
                                  >
                                    {userCount > 1
                                      ? `₹${total.toLocaleString("en-IN")}/month for ${userCount} users`
                                      : `₹${total.toLocaleString("en-IN")}/month`}
                                    {billing === "annual" ? " · annually" : " · monthly"}
                                  </motion.p>
                                </AnimatePresence>
                              ) : null;
                            })()}
                          </div>
                        </div>
                        {/* Features below header */}
                        <div className="flex-1 flex flex-col px-5 pb-5 pt-4 bg-primary/[0.03]">
                          <ul className="flex-1 space-y-2">
                            {plan.features.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-xs text-ink/80">
                                <span className="mt-0.5 shrink-0 inline-flex h-4 w-4 items-center justify-center rounded-full bg-primary/15">
                                  <Check size={10} className="text-primary" />
                                </span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          <button
                            onClick={() => openLead("GW Pricing")}
                            className="mt-5 w-full rounded-xl py-2.5 text-sm font-semibold bg-primary text-white hover:bg-primary/90 transition-colors"
                          >
                            {plan.cta}
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="px-5 pt-4">
                          <GwIcon size={28} />
                          <h3 className="font-heading text-base font-bold text-ink mt-2">
                            {plan.name}
                          </h3>
                          <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                            {plan.desc}
                          </p>
                          <PriceDisplay
                            plan={plan}
                            billing={billing}
                            userCount={userCount}
                            accentColor={accent}
                          />
                        </div>
                        <div className="flex-1 flex flex-col px-5 pb-5 pt-4">
                          <ul className="flex-1 space-y-2">
                            {plan.features.map((f) => (
                              <li key={f} className="flex items-start gap-2 text-xs text-ink/80">
                                <span
                                  className="mt-0.5 shrink-0 inline-flex h-4 w-4 items-center justify-center rounded-full"
                                  style={{ background: `${accent}20` }}
                                >
                                  <Check size={10} style={{ color: accent }} />
                                </span>
                                {f}
                              </li>
                            ))}
                          </ul>
                          <button
                            onClick={() => openLead("GW Pricing")}
                            className="mt-5 w-full rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 border"
                            style={{ borderColor: `${accent}50`, color: accent }}
                            onMouseEnter={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.backgroundColor =
                                accent;
                              (e.currentTarget as HTMLButtonElement).style.color = "white";
                            }}
                            onMouseLeave={(e) => {
                              (e.currentTarget as HTMLButtonElement).style.backgroundColor = "";
                              (e.currentTarget as HTMLButtonElement).style.color = accent;
                            }}
                          >
                            {plan.cta}
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal>
            <p className="mt-5 text-xs text-muted-foreground">
              {legacyPlans ? "Contact us for exact reseller pricing and volume discounts." : "* Prices shown are indicative rates (ex-GST). Annual billing saves ~20% vs monthly. Contact us for exact reseller pricing and volume discounts. Last updated: July 2026."}
            </p>
          </Reveal>
          {legacyIntro && (
            <PricingDetails title={legacyIntro.title}>
              <p>{legacyIntro.text}</p>
              {legacyIntro.cards?.map((card) => <p key={card.title}><strong className="text-ink">{card.title}</strong> {card.text}</p>)}
            </PricingDetails>
          )}
        </div>
      </section>

      {/* ── Feature comparison table ── */}
      <section
        id="comparison"
        data-page-section="comparison"
        className="relative overflow-hidden py-[clamp(64px,8vw,112px)] bg-surface"
      >
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <Eyebrow>Full Comparison</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,38px)] font-bold text-ink mt-3 mb-8">
              Compare all Google Workspace features
            </h2>
          </Reveal>
          <GWSComparisonTable {...(legacyPrices && { planPrices: legacyPrices })} />
          {legacyServices && (
            <PricingDetails title={legacyServices.title}>
              {legacyServices.items.map((item) => <p key={item.title}><strong className="text-ink">{item.title}</strong> {item.text}</p>)}
            </PricingDetails>
          )}
          {legacyTools && (
            <PricingDetails title={legacyTools.title}>
              <ul className="flex flex-wrap gap-2">{legacyTools.items.map((item) => <li className="rounded-full bg-surface px-3 py-1" key={item.text}>{item.text}</li>)}</ul>
            </PricingDetails>
          )}
          <Reveal>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing Compare")}>
                Get a Quote for Your Team <ArrowRight size={15} />
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section data-page-section="faqs" className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mt-3 mb-8 text-center">
              {legacyFaqs?.title ?? "Google Workspace Pricing Questions"}
            </h2>
          </Reveal>
          <div className="space-y-3">
            {legacyFaqs ? legacyFaqs.items.map((faq, i) => (
              <Reveal key={faq.question} delay={i * 0.03}>
                <details className="group overflow-hidden rounded-2xl border bg-background open:shadow-soft">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-left font-heading text-sm font-semibold text-ink transition-colors hover:bg-surface/50 focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                    {faq.question}<ChevronDown aria-hidden="true" size={16} className="shrink-0 text-primary transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="border-t px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                </details>
              </Reveal>
            )) : workspacePricingFaqs.map((faq, i) => (
              <Reveal key={i} delay={i * 0.03}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-background ${
                    openFaq === i ? "shadow-soft" : ""
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-heading text-sm font-semibold text-ink hover:bg-surface/50 transition-colors"
                    aria-expanded={openFaq === i}
                    aria-controls={`workspace-pricing-faq-${i}`}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-primary transition-transform duration-300 ${
                        openFaq === i ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <motion.div
                    id={`workspace-pricing-faq-${i}`}
                    aria-hidden={openFaq !== i}
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="overflow-hidden"
                  >
                    <p className="border-t px-6 pb-5 pt-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                  </motion.div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section id="contact" data-page-section="final-cta" className="relative overflow-hidden py-[clamp(64px,8vw,100px)] bg-surface">
        <MeshBg tone="mix" />
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <Reveal>
            <h2 className="font-heading text-[clamp(24px,3vw,40px)] font-bold text-ink mb-4">
              {legacyCta?.title ?? "Ready for a clear Google Workspace pricing quote?"}
            </h2>
            <p className="mb-8 text-muted-foreground">
              {legacyCta?.text ?? "Get a free, all-in pricing breakdown for your team size — no obligation, no hidden line items. We respond within 2 business hours."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing CTA")}>
                {legacyCta?.primaryCta.text ?? "Get My Free Quote"} <ArrowRight size={15} />
              </Magnetic>
              <a
                href={WHATSAPP_HREF}
                className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.06] px-5 py-3 text-sm font-medium text-[#1a9e4a] hover:bg-[#25D366]/[0.12] transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              {legacyCta?.secondaryCta && (
                <a className="inline-flex items-center justify-center rounded-xl border px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary/5" href={legacyCta.secondaryCta.href}>
                  {legacyCta.secondaryCta.text}
                </a>
              )}
            </div>
            {legacyWhy && (
              <PricingDetails title={legacyWhy.title}>
                {legacyWhy.text && <p>{legacyWhy.text}</p>}
                {legacyWhy.items.map((item) => <p key={item.title}><strong className="text-ink">{item.title}</strong> {item.text}</p>)}
              </PricingDetails>
            )}
            {legacyProcess && (
              <PricingDetails title={legacyProcess.title}>
                <ol className="list-decimal space-y-2 pl-5">
                  {legacyProcess.steps.map((step) => <li key={step.title}><strong className="text-ink">{step.title}</strong> {step.text}</li>)}
                </ol>
              </PricingDetails>
            )}
          </Reveal>
        </div>
      </section>
    </PageWrapper>
  );
}
