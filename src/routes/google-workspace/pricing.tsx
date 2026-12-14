import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Minus, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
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
          "Compare Google Workspace pricing plans in India — Business Starter ₹136, Standard ₹736, Plus ₹1,380 per user/month. All prices in INR. Setup, migration and 24/7 support included.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      { property: "og:title", content: "Google Workspace Pricing India | TechBliss Solutions" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/google-workspace/pricing" }],
  }),
  component: GwPricingPage,
});

// ── types & data ──────────────────────────────────────────────────────────────

type Billing = "annual" | "monthly";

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
    title: "Productivity & Core Apps",
    rows: [
      { name: "Gmail — custom business email", values: [true, true, true, true] },
      { name: "Google Docs, Sheets & Slides", values: [true, true, true, true] },
      { name: "Google Drive cloud storage", values: [true, true, true, true] },
      { name: "Google Calendar (shared calendars)", values: [true, true, true, true] },
      { name: "Google Chat & Spaces", values: [true, true, true, true] },
      { name: "Google Sites (intranet builder)", values: [true, true, true, true] },
      { name: "Google Forms & Surveys", values: [true, true, true, true] },
      { name: "Google Keep (notes)", values: [true, true, true, true] },
      { name: "AppSheet — no-code app builder", values: [true, true, true, true] },
      { name: "Gemini AI in Gmail, Docs & Meet", values: [true, true, true, true] },
    ],
  },
  {
    title: "Storage",
    rows: [
      { name: "Pooled storage per user", values: ["30 GB", "2 TB", "5 TB", "Custom"] },
      { name: "Shared Drives for teams", values: [false, true, true, true] },
      { name: "Drive label & classification", values: [false, false, true, true] },
      { name: "Storage management dashboard", values: [false, true, true, true] },
    ],
  },
  {
    title: "Google Meet & Video",
    rows: [
      { name: "Meet — max participants", values: ["100", "150", "500", "1,000"] },
      { name: "Meet recording to Drive", values: [false, true, true, true] },
      { name: "Noise cancellation", values: [false, true, true, true] },
      { name: "Breakout rooms", values: [false, true, true, true] },
      { name: "Q&A and polls in meetings", values: [false, true, true, true] },
      { name: "Attendance tracking", values: [false, false, true, true] },
      { name: "Companion mode (hybrid meetings)", values: [false, true, true, true] },
      { name: "Live streaming (viewers)", values: [false, false, false, "10,000"] },
    ],
  },
  {
    title: "Security & Compliance",
    rows: [
      { name: "2-Step Verification enforcement", values: [true, true, true, true] },
      { name: "Endpoint / device management", values: ["Basic", "Basic", "Advanced", "Enterprise"] },
      { name: "Google Vault — eDiscovery & archiving", values: [false, false, true, true] },
      { name: "Data Loss Prevention (DLP) for Drive & Gmail", values: [false, false, false, true] },
      { name: "Context-aware access", values: [false, false, true, true] },
      { name: "Security sandbox (threat defence)", values: [false, false, false, true] },
      { name: "S/MIME email encryption", values: [false, false, true, true] },
      { name: "Security investigation tool", values: [false, false, false, true] },
      { name: "Access transparency logs", values: [false, false, false, true] },
      { name: "Security health advisor", values: [true, true, true, true] },
    ],
  },
  {
    title: "Admin & Management",
    rows: [
      { name: "Admin console", values: [true, true, true, true] },
      { name: "99.9% uptime SLA", values: [true, true, true, true] },
      { name: "24/7 Google support", values: [true, true, true, true] },
      { name: "Usage reports & audit logs", values: [true, true, true, true] },
      { name: "Alert centre", values: [true, true, true, true] },
      { name: "BigQuery export for logs", values: [false, false, false, true] },
      { name: "Dedicated account manager (Google)", values: [false, false, false, true] },
    ],
  },
  {
    title: "TechBliss Reseller Benefits",
    rows: [
      { name: "Domain & DNS / MX setup", values: [true, true, true, true] },
      { name: "Email migration (Exchange, cPanel, Zoho…)", values: [true, true, true, true] },
      { name: "60+ module onboarding training", values: [true, true, true, true] },
      { name: "24/7 TechBliss technical support", values: [true, true, true, true] },
      { name: "INR billing + GST-compliant invoices", values: [true, true, true, true] },
      { name: "Volume pricing negotiation", values: [false, false, true, true] },
      { name: "Dedicated TechBliss account manager", values: [false, false, false, true] },
    ],
  },
];

const FAQS = [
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
          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/[0.08] font-bold text-xl transition-colors leading-none"
          aria-label="Decrease users"
        >
          −
        </button>
        <input
          type="number"
          value={count}
          onChange={(e) => {
            const v = parseInt(e.target.value);
            if (!isNaN(v) && v >= 1 && v <= 10000) onChange(v);
          }}
          className="w-16 text-center py-2 font-bold text-ink bg-transparent outline-none text-base [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          min={1}
          max={10000}
        />
        <button
          onClick={() => onChange(Math.min(10000, count + 1))}
          className="w-10 h-10 flex items-center justify-center text-primary hover:bg-primary/[0.08] font-bold text-xl transition-colors leading-none"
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
  plan: (typeof PLANS)[number];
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

function GwPricingPage() {
  const [billing, setBilling] = useState<Billing>("annual");
  const [userCount, setUserCount] = useState<number>(5);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobilePlan, setMobilePlan] = useState<number>(1); // 1 = Standard (popular)
  const [openGroup, setOpenGroup] = useState<number | null>(null);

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
              All prices in Indian Rupees (INR). Setup, migration, training, and 24/7 support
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

      {/* ── Billing toggle + User calculator + Pricing cards ── */}
      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <Eyebrow>Current Plans</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,38px)] font-bold text-ink mt-3 mb-8">
              Choose the right plan for your team
            </h2>
          </Reveal>

          <Reveal delay={0.05}>
            <BillingToggle billing={billing} onChange={setBilling} />
            <UserCalculator count={userCount} onChange={setUserCount} />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-start">
            {PLANS.map((plan, i) => {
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
              * Prices shown are indicative rates (ex-GST). Annual billing saves ~20% vs monthly.
              Contact us for exact reseller pricing and volume discounts. Last updated: July 2026.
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
              Compare all Google Workspace features
            </h2>
          </Reveal>

          {/* ── Mobile: plan-tab view ── */}
          <Reveal>
            <div className="block md:hidden">
              {/* Plan selector pills */}
              <div className="flex overflow-x-auto gap-2 pb-2 mb-5 no-scrollbar">
                {PLANS.map((p, i) => {
                  const accent = PLAN_COLORS[i] ?? "#2563eb";
                  return (
                    <button
                      key={p.name}
                      onClick={() => setMobilePlan(i)}
                      className={`shrink-0 flex flex-col items-center rounded-xl px-4 py-2.5 text-xs font-semibold transition-all border ${
                        mobilePlan === i
                          ? "text-white shadow-md border-transparent"
                          : "bg-background border-primary/15 text-muted-foreground hover:border-primary/30"
                      }`}
                      style={mobilePlan === i ? { background: accent, borderColor: accent } : {}}
                    >
                      <span>{p.name.replace("Business ", "")}</span>
                      <span
                        className="mt-0.5 font-bold"
                        style={mobilePlan === i ? { color: "rgba(255,255,255,0.85)" } : { color: accent }}
                      >
                        {billing === "annual" ? p.priceAnnual : p.priceMonthly}
                        {p.period ? "/mo" : ""}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Selected plan feature list */}
              <div className="rounded-2xl border border-primary/15 overflow-hidden">
                {/* Plan header */}
                <div
                  className="px-5 py-4 flex items-center justify-between"
                  style={{ background: PLAN_COLORS[mobilePlan] ?? "#2563eb" }}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <GwIcon size={20} muted />
                      <span className="font-heading font-bold text-white text-base">
                        {PLANS[mobilePlan]?.name}
                      </span>
                      {PLANS[mobilePlan]?.popular && (
                        <span className="rounded-full bg-amber px-2 py-0.5 text-[9px] font-bold text-white tracking-wide">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="text-white/70 text-xs mt-0.5">
                      {PLANS[mobilePlan]?.desc}
                    </div>
                  </div>
                  <button
                    onClick={() => openLead("GW Pricing Compare")}
                    className="shrink-0 rounded-lg bg-white/20 hover:bg-white/30 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors"
                  >
                    {PLANS[mobilePlan]?.cta}
                  </button>
                </div>

                {/* Feature groups */}
                {FEATURE_GROUPS.map((group, gi) => (
                  <div key={gi}>
                    <button
                      onClick={() => setOpenGroup(openGroup === gi ? null : gi)}
                      className="flex w-full items-center justify-between bg-primary/[0.06] px-5 py-3"
                    >
                      <span className="font-heading text-[11px] font-bold uppercase tracking-widest text-primary">
                        {group.title}
                      </span>
                      <ChevronDown
                        size={14}
                        className={`text-primary transition-transform duration-200 ${
                          openGroup === gi ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {openGroup === gi && (
                        <motion.div
                          key={`mg-${gi}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                        >
                          {group.rows.map((row, ri) => (
                            <div
                              key={ri}
                              className={`flex items-center justify-between px-5 py-3 border-b border-primary/5 ${
                                ri % 2 === 0 ? "bg-background" : "bg-surface/50"
                              }`}
                            >
                              <span className="text-sm text-ink/80 leading-snug pr-3">
                                {row.name}
                              </span>
                              <div className="shrink-0">
                                <FeatureCell v={row.values[mobilePlan] ?? false} />
                              </div>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Desktop: full table ── */}
          <Reveal>
            <div className="hidden md:block overflow-x-auto rounded-2xl border border-primary/15 shadow-soft">
              <table className="w-full min-w-[640px] border-collapse text-sm">
                <thead className="sticky top-14 z-20">
                  <tr className="bg-primary text-white">
                    <th className="w-[36%] px-5 py-4 text-left font-heading font-semibold rounded-tl-2xl">
                      Feature
                    </th>
                    {PLANS.map((p, pi) => (
                      <th
                        key={p.name}
                        className={`w-[16%] px-3 py-3 text-center font-heading font-semibold ${
                          p.popular ? "bg-primary/80" : ""
                        } ${pi === PLANS.length - 1 ? "rounded-tr-2xl" : ""}`}
                      >
                        <div className="text-[10px] font-bold tracking-wide opacity-75 leading-tight">
                          {p.name.replace("Business ", "")}
                        </div>
                        <div
                          className={`text-sm font-extrabold mt-0.5 ${
                            p.popular ? "text-amber" : "text-white"
                          }`}
                        >
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={`header-${p.name}-${billing}`}
                              initial={{ opacity: 0, y: -6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.15 }}
                              className="inline-block"
                            >
                              {billing === "annual" ? p.priceAnnual : p.priceMonthly}
                              {p.period ? "/mo" : ""}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                        <button
                          onClick={() => openLead("GW Pricing Compare")}
                          className="mt-1.5 inline-block rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1 text-[10px] font-semibold text-white transition-colors"
                        >
                          {p.cta}
                        </button>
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
              <Magnetic variant="primary" onClick={() => openLead("GW Pricing Compare")}>
                Get a Quote for Your Team <ArrowRight size={15} />
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-[clamp(64px,8vw,112px)]">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mt-3 mb-8 text-center">
              Google Workspace Pricing Questions
            </h2>
          </Reveal>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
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
              line items. We respond within 2 business hours.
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
