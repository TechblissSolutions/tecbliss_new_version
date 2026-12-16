import { Fragment, useState } from "react";
import { Check, Minus, ChevronDown } from "lucide-react";
import { openLead } from "@/content/home";

// ── types ─────────────────────────────────────────────────────────────────────

type FeatureValue = string | boolean;

interface GwsPlan {
  idx: number;
  label: string;
  full: string;
  price: string;
  period: string;
  color: string;
  popular?: boolean;
}

interface FeatureRow {
  name: string;
  values: [FeatureValue, FeatureValue, FeatureValue, FeatureValue];
}

interface FeatureGroup {
  title: string;
  rows: FeatureRow[];
}

// ── data ─────────────────────────────────────────────────────────────────────

export const GWS_PLANS: GwsPlan[] = [
  { idx: 0, label: "Starter",    full: "Business Starter",  price: "₹136",   period: "/user/mo", color: "#10b981" },
  { idx: 1, label: "Standard",   full: "Business Standard", price: "₹736",   period: "/user/mo", color: "#2563eb", popular: true },
  { idx: 2, label: "Plus",       full: "Business Plus",     price: "₹1,380", period: "/user/mo", color: "#8b5cf6" },
  { idx: 3, label: "Enterprise", full: "Enterprise",        price: "Custom", period: "",         color: "#f59e0b" },
];

export const GWS_GROUPS: FeatureGroup[] = [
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

// ── cell icon ─────────────────────────────────────────────────────────────────

function CellIcon({ v, color }: { v: FeatureValue; color: string }) {
  if (v === true) return <Check size={16} className="mx-auto" style={{ color }} strokeWidth={2.5} />;
  if (v === false) return <Minus size={15} className="mx-auto" strokeWidth={2} style={{ color: "#d1d5db" }} />;
  return <span className="text-xs font-medium text-slate-600 leading-snug">{v}</span>;
}

// ── component ─────────────────────────────────────────────────────────────────

export function GWSComparisonTable({ planPrices }: { planPrices?: Readonly<Record<string, string>> } = {}) {
  const [openGroups, setOpenGroups] = useState<Set<number>>(new Set([0]));

  const toggleGroup = (i: number) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const colWidth = 148;
  const featureColWidth = "clamp(144px, 42vw, 256px)";
  const tableMinWidth = `calc(${featureColWidth} + ${GWS_PLANS.length * colWidth}px)`;

  return (
    <div className="max-w-[1200px] mx-auto px-4 pb-4">
      <div
        className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
        role="region"
        aria-label="Google Workspace plan comparison"
        tabIndex={0}
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <table className="border-collapse w-full" style={{ minWidth: tableMinWidth }}>
          <thead>
            <tr>
              <th
                className="sticky left-0 z-30 bg-white border-b border-r border-slate-200 py-4 px-4 text-left"
                style={{ width: `${featureColWidth}px`, minWidth: `${featureColWidth}px` }}
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  Feature
                </span>
              </th>
              {GWS_PLANS.map((plan) => (
                <th
                  key={plan.idx}
                  className="border-b border-slate-200 py-4 px-3 text-center align-top"
                  style={{
                    width: `${colWidth}px`,
                    minWidth: `${colWidth}px`,
                    background: plan.popular === true ? `${plan.color}08` : "white",
                  }}
                >
                  <div className="flex flex-col items-center gap-1">
                    {plan.popular === true && (
                      <span
                        className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full bg-deep text-white"
                      >
                        Popular
                      </span>
                    )}
                    <span className="text-sm font-bold text-slate-800 leading-tight">{plan.full}</span>
                    <div className="mt-0.5">
                      <span className="text-xl font-black text-deep">
                        {planPrices?.[plan.full] ?? plan.price}
                      </span>
                      {plan.period && (
                        <span className="block text-[10px] text-muted-foreground leading-tight">{plan.period}</span>
                      )}
                    </div>
                    <button
                      onClick={() => openLead(`GWS Comparison - ${plan.full}`)}
                      className="mt-2 min-h-11 w-full rounded-lg bg-deep px-2 text-xs font-bold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep"
                    >
                      Get {plan.label}
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {GWS_GROUPS.map((group, gi) => {
              const isOpen = openGroups.has(gi);
              return (
                <Fragment key={group.title}>
                  <tr
                    className="cursor-pointer select-none bg-slate-50 hover:bg-slate-100/80 transition-colors"
                    onClick={() => toggleGroup(gi)}
                  >
                    <td
                      className="sticky left-0 z-10 bg-slate-50 border-y border-r border-slate-200 px-4"
                      style={{ width: `${featureColWidth}px` }}
                    >
                      <button type="button" aria-expanded={isOpen} className="flex min-h-11 w-full cursor-pointer items-center gap-2 text-left focus-visible:outline-2 focus-visible:outline-deep">
                        <ChevronDown
                          size={14}
                          className="text-slate-400 transition-transform duration-200 flex-shrink-0"
                          style={{ transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)" }}
                        />
                        <span className="text-sm font-semibold text-slate-700">{group.title}</span>
                        <span className="ml-auto text-xs text-muted-foreground">
                          {group.rows.length} features
                        </span>
                      </button>
                    </td>
                    {GWS_PLANS.map((plan) => (
                      <td
                        key={plan.idx}
                        className="border-y border-slate-200"
                        style={plan.popular === true ? { background: `${plan.color}04` } : undefined}
                      />
                    ))}
                  </tr>

                  {isOpen &&
                    group.rows.map((row, ri) => (
                      <tr
                        key={`r-${gi}-${ri}`}
                        className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                      >
                        <td
                          className="sticky left-0 z-10 bg-white border-r border-slate-100 py-3 px-4"
                          style={{ width: `${featureColWidth}px` }}
                        >
                          <span className="text-sm text-slate-700 leading-snug">{row.name}</span>
                        </td>
                        {GWS_PLANS.map((plan) => (
                          <td
                            key={plan.idx}
                            className="py-3 px-3 text-center"
                            style={plan.popular === true ? { background: `${plan.color}04` } : undefined}
                          >
                            <CellIcon v={row.values[plan.idx] ?? false} color={plan.color} />
                          </td>
                        ))}
                      </tr>
                    ))}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* legend */}
      <div className="flex flex-wrap gap-5 justify-center mt-5 text-xs text-slate-500">
        <span className="flex items-center gap-1.5">
          <Check size={13} className="text-emerald-500" strokeWidth={2.5} />
          Included
        </span>
        <span className="flex items-center gap-1.5">
          <Minus size={13} strokeWidth={2} style={{ color: "#d1d5db" }} />
          Not included
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-slate-500 font-medium">ABC</span>
          Value shown
        </span>
      </div>
    </div>
  );
}
