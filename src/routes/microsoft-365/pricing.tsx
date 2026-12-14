import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Check, Minus, ArrowRight, MessageCircle, ChevronDown } from "lucide-react";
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
          "Compare Microsoft 365 Business pricing plans in India — Basic ₹167, Standard ₹843 per user/month. All prices in INR. Setup, migration and 24/7 support included.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      {
        property: "og:title",
        content: "Microsoft 365 Pricing India | TechBliss Solutions",
      },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/microsoft-365/pricing" }],
  }),
  component: M365PricingPage,
});

// ── types & data ──────────────────────────────────────────────────────────────

type Billing = "annual" | "monthly";

const PLAN_COLORS = ["#0ea5e9", "#2563eb", "#7c3aed", "#f59e0b"] as const;

const PLANS = [
  {
    name: "Microsoft 365 Business Basic",
    shortName: "Basic",
    priceAnnual: "₹167",
    priceMonthly: "₹210",
    period: "/user/month",
    desc: "Web and mobile Office apps with business email and collaboration.",
    features: [
      "Business email (Outlook)",
      "Teams — chat, calls & meetings",
      "1 TB OneDrive storage",
      "Web & mobile Office apps",
      "SharePoint & Exchange",
    ],
    cta: "Get Basic",
    popular: false,
    enterprise: false,
  },
  {
    name: "Microsoft 365 Business Standard",
    shortName: "Standard",
    priceAnnual: "₹843",
    priceMonthly: "₹1,055",
    period: "/user/month",
    desc: "Full desktop Office apps plus advanced Teams & business tools.",
    features: [
      "Full desktop Office apps",
      "Teams Webinar hosting",
      "1 TB OneDrive per user",
      "Advanced meeting features",
      "MileIQ mileage tracking",
    ],
    cta: "Get Standard",
    popular: true,
    enterprise: false,
  },
  {
    name: "Microsoft 365 Business Premium",
    shortName: "Premium",
    priceAnnual: "Contact Us",
    priceMonthly: "Contact Us",
    period: "",
    desc: "Advanced security, compliance and device management for business.",
    features: [
      "Everything in Standard",
      "Azure AD Premium P1",
      "Intune device management",
      "Defender for Business",
      "Information protection",
    ],
    cta: "Get a Quote",
    popular: false,
    enterprise: false,
  },
  {
    name: "Microsoft 365 Enterprise E3",
    shortName: "Enterprise E3",
    priceAnnual: "Custom",
    priceMonthly: "Custom",
    period: "",
    desc: "Enterprise-grade compliance, security and advanced analytics.",
    features: [
      "Unlimited archive mailbox",
      "Advanced eDiscovery",
      "Teams Phone add-on ready",
      "Microsoft Purview compliance",
      "Dedicated account manager",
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
      { name: "Business email (Outlook)", values: [true, true, true, true] },
      { name: "Microsoft Teams (chat + calls)", values: [true, true, true, true] },
      { name: "SharePoint & Intranet", values: [true, true, true, true] },
      { name: "OneDrive storage", values: ["1 TB", "1 TB", "1 TB", "Unlimited"] },
      { name: "Desktop Office apps (Word, Excel, PowerPoint…)", values: [false, true, true, true] },
      { name: "Microsoft Publisher & Access (PC)", values: [false, true, true, true] },
      { name: "Microsoft Forms & Lists", values: [true, true, true, true] },
    ],
  },
  {
    title: "Meetings & Collaboration",
    rows: [
      { name: "Teams meeting recording", values: [true, true, true, true] },
      { name: "Teams Webinar hosting", values: [false, true, true, true] },
      { name: "Attendee capacity", values: ["300", "300", "300", "10,000"] },
      { name: "Microsoft Viva Engage (Yammer)", values: [true, true, true, true] },
      { name: "Microsoft Bookings", values: [false, true, true, true] },
    ],
  },
  {
    title: "Security & Device Management",
    rows: [
      { name: "Multi-factor authentication", values: [true, true, true, true] },
      { name: "Microsoft Intune (MDM)", values: [false, false, true, true] },
      { name: "Azure AD Premium P1", values: [false, false, true, true] },
      { name: "Microsoft Defender for Business", values: [false, false, true, true] },
      { name: "Microsoft Purview compliance", values: [false, false, false, true] },
      { name: "Unlimited email archiving", values: [false, false, false, true] },
      { name: "Advanced eDiscovery", values: [false, false, false, true] },
    ],
  },
  {
    title: "TechBliss Reseller Benefits",
    rows: [
      { name: "Domain & DNS setup", values: [true, true, true, true] },
      { name: "Email migration included", values: [true, true, true, true] },
      { name: "Teams onboarding & training", values: [true, true, true, true] },
      { name: "24/7 technical support", values: [true, true, true, true] },
      { name: "Dedicated account manager", values: [false, false, false, true] },
    ],
  },
];

const FAQS = [
  {
    q: "How much does Microsoft 365 cost per user in India?",
    a: "Microsoft 365 Business Basic starts at ₹167/user/month (annual) or ₹210/month. Business Standard is ₹843/user/month annually (₹1,055 monthly). Business Premium and Enterprise E3 are priced on request — contact TechBliss for a quote.",
  },
  {
    q: "Can I buy Microsoft 365 in India in Indian Rupees?",
    a: "Yes. TechBliss is an authorised Microsoft CSP (Cloud Solution Provider). We bill entirely in INR with GST-compliant invoices — no dollar conversion, no forex surcharges.",
  },
  {
    q: "What is the difference between Microsoft 365 Business Basic and Standard?",
    a: "Basic gives you web and mobile Office apps (Word, Excel, PowerPoint in the browser), business email, Teams, and 1 TB OneDrive. Standard adds full desktop Office apps (installed on up to 5 PCs/Macs), Teams Webinar hosting, Microsoft Bookings, and MileIQ. If your team needs desktop Word and Excel, Standard is the right choice.",
  },
  {
    q: "Does Microsoft 365 include Microsoft Teams?",
    a: "Yes, all Microsoft 365 Business plans include Teams for chat, voice calls, video meetings, and file collaboration. Business Standard and above also include Teams Webinar features for external events.",
  },
  {
    q: "Does the price include setup and migration?",
    a: "Yes — when you purchase through TechBliss. We include domain and DNS setup, MX record configuration, and email migration from your current provider (Google Workspace, cPanel, Zoho, etc.) at no extra charge for every plan.",
  },
  {
    q: "What is Microsoft 365 Business Premium good for?",
    a: "Business Premium adds enterprise-grade security on top of Standard: Intune for device management, Azure AD Premium P1 for conditional access, Microsoft Defender for Business, and information protection. It is ideal for businesses in regulated industries or handling sensitive client data.",
  },
  {
    q: "Can I add or remove users anytime?",
    a: "Yes. You can add users at any time and billing adjusts on a pro-rata basis. Removing users takes effect from the next billing cycle. TechBliss manages all licence changes for you.",
  },
  {
    q: "How does Microsoft 365 compare to Google Workspace in India?",
    a: "Microsoft 365 is stronger if your team relies on desktop Office apps (Word, Excel, PowerPoint) or Windows-centric IT. Google Workspace is typically more cost-effective for browser-based teams. TechBliss resells both — we can help you evaluate based on your workflow.",
  },
  {
    q: "What is the minimum number of users for Microsoft 365?",
    a: "There is no minimum. You can buy a single-seat licence. TechBliss handles individual and small-team purchases with the same full setup and support as large enterprise accounts.",
  },
  {
    q: "Can I try Microsoft 365 free before buying?",
    a: "Microsoft offers a 1-month free trial for Business plans. TechBliss sets it up for you — including domain and email configuration — so you can test with your real domain and team.",
  },
  {
    q: "Are there volume discounts for Microsoft 365 in India?",
    a: "Yes. For teams of 50 seats or more, TechBliss negotiates volume pricing. For 300+ seats, Microsoft Enterprise Agreement pricing may apply. Contact us for a custom quote.",
  },
  {
    q: "What is a Microsoft CSP and why does it matter?",
    a: "A CSP (Cloud Solution Provider) is an authorised Microsoft reseller. As a Microsoft CSP, TechBliss can provision licences, handle billing in INR, provide local support, and manage your tenant — all in one place with no need to deal with Microsoft directly.",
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

function M365Icon({ size = 24, muted = false }: { size?: number; muted?: boolean }) {
  const a = muted ? "0.55" : "1";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-label="Microsoft 365" fill="none">
      <rect x="0.5" y="0.5" width="10.5" height="10.5" fill={`rgba(242,80,34,${a})`} />
      <rect x="13" y="0.5" width="10.5" height="10.5" fill={`rgba(127,186,0,${a})`} />
      <rect x="0.5" y="13" width="10.5" height="10.5" fill={`rgba(0,164,239,${a})`} />
      <rect x="13" y="13" width="10.5" height="10.5" fill={`rgba(255,185,0,${a})`} />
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
                layoutId="m365-billing-pill"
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
  const isContact = price === "Custom" || price === "Contact Us";
  const numericPrice = isContact ? null : parseInt(price.replace(/[₹,]/g, ""));
  const totalMonthly = numericPrice !== null ? numericPrice * userCount : null;

  return (
    <div className="mt-4 pb-4 border-b border-primary/8">
      <div className="flex items-baseline gap-1.5">
        <AnimatePresence mode="wait">
          <motion.span
            key={`${plan.name}-${billing}`}
            className={`font-heading font-extrabold leading-none ${
              isContact ? "text-xl" : "text-[2.5rem]"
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

function M365PricingPage() {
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
              Authorised Microsoft CSP · India
            </span>
          </Reveal>
          <Reveal delay={0.06}>
            <h1 className="font-heading text-[clamp(30px,4.5vw,54px)] font-extrabold text-ink leading-[1.1] tracking-tight">
              Microsoft 365 Pricing in India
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

                    {plan.popular ? (
                      <>
                        <div className="bg-primary px-5 pt-4 pb-4">
                          <M365Icon size={28} muted />
                          <div className="flex items-center justify-between mb-1 mt-2">
                            <h3 className="font-heading text-base font-bold text-white">
                              {plan.shortName}
                            </h3>
                            <span className="rounded-full bg-amber px-2.5 py-0.5 text-[10px] font-bold text-white tracking-wide">
                              Popular
                            </span>
                          </div>
                          <p className="text-xs text-white/60 leading-relaxed mb-3">{plan.desc}</p>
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
                            onClick={() => openLead("M365 Pricing")}
                            className="mt-5 w-full rounded-xl py-2.5 text-sm font-semibold bg-primary text-white hover:bg-primary/90 transition-colors"
                          >
                            {plan.cta}
                          </button>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="px-5 pt-4">
                          <M365Icon size={28} />
                          <h3 className="font-heading text-base font-bold text-ink mt-2">
                            {plan.shortName}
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
                            onClick={() => openLead("M365 Pricing")}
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
              Compare every feature, side by side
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
                      <span>{p.shortName}</span>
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
                      <M365Icon size={20} muted />
                      <span className="font-heading font-bold text-white text-base">
                        {PLANS[mobilePlan]?.shortName}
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
                    onClick={() => openLead("M365 Pricing Compare")}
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
                          {p.shortName}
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
                              className="inline-block text-xs"
                            >
                              {billing === "annual" ? p.priceAnnual : p.priceMonthly}
                              {p.period ? "/mo" : ""}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                        <button
                          onClick={() => openLead("M365 Pricing Compare")}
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
              <Magnetic variant="primary" onClick={() => openLead("M365 Pricing Compare")}>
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
              Microsoft 365 Pricing Questions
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
              Ready for a clear Microsoft 365 pricing quote?
            </h2>
            <p className="mb-8 text-muted-foreground">
              Get a free, all-in pricing breakdown for your team size — no obligation, no hidden
              line items. We respond within 2 business hours.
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
