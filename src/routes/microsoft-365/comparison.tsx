import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Minus, Clock, ChevronDown, MessageCircle } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { RestoredContent } from "@/components/page/RestoredPage";
import { v1SchemaScripts } from "@/content/legacy-schema";
import { microsoft365V1Comparison } from "@/content/microsoft-365-v1-comparison";
import { Reveal, Eyebrow, Magnetic, MeshBg } from "@/components/home/ui";
import { openLead } from "@/content/home";

export const Route = createFileRoute("/microsoft-365/comparison")({
  head: () => ({
    meta: [
      { title: "Microsoft 365 Plan Comparison India | All Plans | TechBliss Solutions" },
      {
        name: "description",
        content:
          "Compare all Microsoft 365 plans side by side — Business, Enterprise, Frontline and Education. See every feature, pricing in INR, and what's included. TechBliss Solutions India.",
      },
      { name: "robots", content: "INDEX,FOLLOW" },
      { property: "og:title", content: "Microsoft 365 Plan Comparison | TechBliss Solutions" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/microsoft-365/comparison" }],
    scripts: v1SchemaScripts("/microsoft-365/comparison"),
  }),
  component: M365ComparisonPage,
});

// ── brand icon ───────────────────────────────────────────────────────────────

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

// ── data ─────────────────────────────────────────────────────────────────────

const SEGMENTS = ["All", "Business", "Enterprise", "Frontline", "Education"] as const;
type Segment = (typeof SEGMENTS)[number];

type Cell = "y" | "n" | "p";

interface Plan {
  idx: number;
  label: string;
  full: string;
  seg: string;
  price: string;
  period: string;
  color: string;
  popular?: boolean;
}

// 9 plans in fixed index order — cells strings map to this order
// 0=biz-basic  1=biz-standard  2=biz-premium  3=ent-e3  4=ent-e5
// 5=frontline-f1  6=frontline-f3  7=edu-a1  8=edu-a3
const PLANS: Plan[] = [
  { idx: 0, label: "Basic",    full: "Business Basic",    seg: "Business",   price: "₹167",   period: "/user/mo", color: "#0ea5e9" },
  { idx: 1, label: "Standard", full: "Business Standard", seg: "Business",   price: "₹843",   period: "/user/mo", color: "#2563eb", popular: true },
  { idx: 2, label: "Premium",  full: "Business Premium",  seg: "Business",   price: "₹1,793", period: "/user/mo", color: "#7c3aed" },
  { idx: 3, label: "E3",       full: "Enterprise E3",     seg: "Enterprise", price: "₹3,180", period: "/user/mo", color: "#6d28d9" },
  { idx: 4, label: "E5",       full: "Enterprise E5",     seg: "Enterprise", price: "₹4,890", period: "/user/mo", color: "#4c1d95" },
  { idx: 5, label: "F1",       full: "Frontline F1",      seg: "Frontline",  price: "Ask us", period: "",         color: "#d97706" },
  { idx: 6, label: "F3",       full: "Frontline F3",      seg: "Frontline",  price: "₹813",   period: "/user/mo", color: "#b45309" },
  { idx: 7, label: "A1",       full: "Education A1",      seg: "Education",  price: "Free",   period: "per student", color: "#059669" },
  { idx: 8, label: "A3",       full: "Education A3",      seg: "Education",  price: "Ask us", period: "",         color: "#0d9488" },
];

// Each feature: [name, tooltip, 9-char cell string]
// y = included  n = not included  p = partial / add-on required
interface FeatureGroup {
  name: string;
  features: [string, string, string][];
}

const GROUPS: FeatureGroup[] = [
  {
    name: "Office Apps & Productivity",
    features: [
      ["Desktop Office Apps (Word, Excel, PowerPoint, Outlook)", "Fully installed Office apps on Windows and Mac, kept up to date automatically.", "nyyyynnny"],
      ["Web & Mobile Office Apps", "Browser-based and mobile versions of Word, Excel, PowerPoint and Outlook.", "yyyyyyyyy"],
      ["Microsoft Forms", "Create surveys, quizzes and polls — results collected in real time.", "yyyyyyyyy"],
      ["Microsoft Planner", "Visual task management for teams with boards, charts and schedules.", "yyyyyyyyy"],
      ["Microsoft To Do", "Personal task manager that syncs with Outlook and Teams.", "yyyyyyyyy"],
      ["Microsoft Loop", "Collaborative workspace with real-time co-creation across apps.", "nyyyynnny"],
      ["Microsoft Whiteboard", "Infinite canvas for team brainstorming and sketching.", "yyyyyyyyy"],
      ["Clipchamp Video Editor", "In-browser video editor for quick clips and social content.", "nyyyynnnn"],
      ["Microsoft Designer", "AI-powered graphic design tool for social posts, invites and more.", "nyyyynnnn"],
      ["Bookings", "Customer-facing appointment scheduling that syncs with Outlook.", "yyyyynyyn"],
      ["Visio for the Web", "Diagramming tool — requires Visio add-on on E3/E5 plans.", "nnnppnnnn"],
      ["Project for the Web", "Project management with Gantt charts — add-on required on E3/E5.", "nnnppnnnn"],
    ],
  },
  {
    name: "Email & Calendar",
    features: [
      ["Exchange Online Mailbox", "Business-class hosted email with a custom domain.", "yyyyynpyy"],
      ["Shared Mailboxes", "Team inboxes (e.g. support@company.com) accessible by multiple users.", "yyyyynyyy"],
      ["Outlook Calendar & Scheduling", "Full calendar, room booking and meeting scheduling.", "yyyyyyyyy"],
      ["Focused Inbox", "AI-driven inbox triage that surfaces the most important messages.", "yyyyyyyyy"],
      ["Mail Flow / Transport Rules", "Custom routing, disclaimers and compliance rules for email.", "yyyyynyyy"],
      ["In-Place Archive Mailbox", "Unlimited email retention archive — Premium gets lightweight archive.", "nnpyynnny"],
      ["Auto-Expanding Archive", "Archive grows automatically without limits — E5 and select plans only.", "nnnnynnnn"],
    ],
  },
  {
    name: "Teams & Meetings",
    features: [
      ["Microsoft Teams Chat & Channels", "Persistent team chat, file sharing and app integrations.", "yyyyyyyyy"],
      ["Teams Meetings (up to 300 attendees)", "HD video and audio meetings with screen sharing.", "yyyyyyyyy"],
      ["Meeting Recording & Transcription", "Record meetings to the cloud with AI-generated transcripts.", "yyyyynyyy"],
      ["Live Captions & Translation", "Real-time closed captions and language translation in meetings.", "nyyyynnny"],
      ["Breakout Rooms", "Split meetings into smaller groups for focused discussion.", "yyyyynyyy"],
      ["Teams Premium Add-on Eligible", "Unlock advanced meeting intelligence, branding and webinar tools.", "nyyyynnny"],
      ["Teams Phone (Calling Plan Add-on)", "PSTN calling to phone numbers — requires separate calling plan.", "ppppppppp"],
      ["Webinars & Town Halls", "Host branded webinars and company-wide broadcast meetings.", "nyyyynnny"],
    ],
  },
  {
    name: "Content & Collaboration",
    features: [
      ["SharePoint Online (Sites & Libraries)", "Intranet, team sites and document libraries for the organisation.", "yyyyynnyy"],
      ["OneDrive for Business Storage", "Per-user cloud storage — 1 TB on most plans, unlimited on Enterprise.", "ppppppppp"],
      ["Viva Engage (Yammer)", "Company-wide social network for announcements and communities.", "yyyyyyyyy"],
      ["Microsoft Stream (Video Portal)", "Internal video library for training, all-hands recordings and more.", "yyyyyyyyy"],
      ["Microsoft Lists", "Track assets, issues and inventory with customisable list views.", "yyyyyyyyy"],
      ["Power Automate (Standard Connectors)", "Automate repetitive workflows between Microsoft and third-party apps.", "yyyyyyyyy"],
      ["Power Apps (Standard Connectors)", "Build low-code business apps without writing code.", "yyyyyyyyy"],
      ["Power BI (Pro Included)", "Business intelligence dashboards — Power BI Pro requires a licence add-on.", "nnnnnnnnn"],
    ],
  },
  {
    name: "Security Fundamentals",
    features: [
      ["Multi-Factor Authentication", "Protect every sign-in with a second verification step.", "yyyyyyyyy"],
      ["Basic Mobility & Security", "Remotely wipe and lock mobile devices connected to the tenant.", "yyyyyyyyy"],
      ["Safe Links (Basic Anti-Phishing)", "URL scanning that checks links at time of click to block phishing.", "yyyyyyyyy"],
      ["Anti-Malware & Anti-Spam", "Built-in email filtering against malware, spam and known bad actors.", "yyyyyyyyy"],
      ["Self-Service Password Reset", "Let users reset their own password securely from any device.", "yyyyyyyyy"],
    ],
  },
  {
    name: "Advanced Security & Defender",
    features: [
      ["Defender for Office 365 (Plan 1)", "Safe Attachments, Safe Links and anti-phishing policies for email.", "nnypynnnp"],
      ["Defender for Office 365 (Plan 2)", "Adds threat investigation, attack simulation and auto-remediation.", "nnnnynnnn"],
      ["Defender for Endpoint (Plan 1)", "Endpoint protection with next-generation antivirus and firewall.", "nnynnnnnn"],
      ["Defender for Endpoint (Plan 2)", "Full EDR — threat hunting, live response and advanced analytics.", "nnnnynnnn"],
      ["Microsoft Defender for Identity", "Monitors AD signals to detect lateral movement and compromised accounts.", "nnnnynnnn"],
      ["Microsoft Defender for Cloud Apps", "CASB — visibility and control over all SaaS app usage.", "nnnnynnnn"],
      ["Attack Simulation Training", "Run phishing simulations to train employees on security awareness.", "nnnnynnnn"],
      ["Microsoft Secure Score", "Centralised security health score with prioritised improvement actions.", "yyyyyyyyy"],
    ],
  },
  {
    name: "Identity & Access Management",
    features: [
      ["Microsoft Entra ID Free", "Single sign-on and basic identity management for all plans.", "yyyyyyyyy"],
      ["Microsoft Entra ID P1", "Conditional Access, hybrid identity and advanced group management.", "nnypynnnp"],
      ["Microsoft Entra ID P2", "Adds Privileged Identity Management and Identity Protection (risk-based).", "nnnnynnnn"],
      ["Conditional Access Policies", "Grant or block access based on user, device, location and risk.", "nnypynnnp"],
      ["Privileged Identity Management (PIM)", "Just-in-time privileged role activation with approval workflows.", "nnnnynnnn"],
      ["Access Reviews", "Periodic review of group memberships and app assignments.", "nnnnynnnn"],
    ],
  },
  {
    name: "Compliance & Purview",
    features: [
      ["Data Loss Prevention (DLP)", "Prevent sensitive data from leaving the organisation via email or Teams.", "nnppynnnp"],
      ["eDiscovery (Standard)", "Search and export email, Teams messages and SharePoint content.", "yyyyynyyy"],
      ["eDiscovery (Premium)", "Custodian management, review sets and predictive coding.", "nnnnynnnn"],
      ["Retention Policies & Labels", "Automatically retain or delete content based on business rules.", "nnpyynnny"],
      ["Insider Risk Management", "Detect and investigate risky user activity within the organisation.", "nnnnynnnn"],
      ["Communication Compliance", "Monitor communications for regulatory policy violations.", "nnnnynnnn"],
      ["Information Barriers", "Restrict communications between specific groups (e.g. financial services).", "nnnnynnnn"],
      ["Records Management", "Declare records and manage disposition reviews for compliance.", "nnnnynnnn"],
      ["Audit (Standard)", "90-day activity logs for security and compliance investigations.", "yyyyynyyy"],
      ["Audit (Premium)", "1-year audit log retention with high-bandwidth access for investigators.", "nnnnynnnn"],
    ],
  },
  {
    name: "Device Management",
    features: [
      ["Microsoft Intune (MDM/MAM)", "Enrol, configure and remotely manage Windows, iOS and Android devices.", "nnyyynnny"],
      ["Windows Autopilot", "Zero-touch device provisioning — new PCs ready without IT touching them.", "nnyyynnny"],
      ["Endpoint Analytics", "Measure and optimise device performance and user experience scores.", "nnyyynnny"],
      ["Co-Management with Configuration Manager", "Manage devices simultaneously with Intune and SCCM during migration.", "nnyyynnny"],
      ["App Protection Policies", "Protect company data in apps on personal (BYOD) devices without MDM.", "nnyyynnny"],
    ],
  },
  {
    name: "Analytics, AI & Admin",
    features: [
      ["Copilot Readiness", "Licence eligibility to add Microsoft 365 Copilot AI assistant.", "nyyyynnny"],
      ["Viva Insights (Personal Analytics)", "Personal productivity insights — meeting habits, focus time and wellbeing.", "yyyyynyyy"],
      ["Admin Center Access", "Unified admin portal to manage users, licences and settings.", "yyyyyyyyy"],
      ["Usage & Adoption Reports", "Detailed reports on Teams, email and app usage across the tenant.", "yyyyyyyyy"],
      ["Service Health Dashboard", "Real-time Microsoft service status and incident notifications.", "yyyyyyyyy"],
      ["Licence Cap (per organisation)", "Business plans: max 300 users. Enterprise: unlimited.", "ppppppppp"],
      ["Billing Options", "Annual or monthly commitment — paid monthly or annually upfront.", "ppppppppp"],
    ],
  },
];

// ── cell icon ─────────────────────────────────────────────────────────────────

function CellIcon({ cell, color }: { cell: Cell; color: string }) {
  if (cell === "y") return <Check size={16} className="mx-auto" style={{ color }} strokeWidth={2.5} />;
  if (cell === "p") return <Clock size={14} className="mx-auto text-amber-400" strokeWidth={2} />;
  return <Minus size={15} className="mx-auto text-slate-250" strokeWidth={2} style={{ color: "#d1d5db" }} />;
}

// ── page ──────────────────────────────────────────────────────────────────────

function M365ComparisonPage() {
  const [segment, setSegment] = useState<Segment>("Business");
  const [openGroups, setOpenGroups] = useState<Set<number>>(new Set([0]));

  const visiblePlans = segment === "All"
    ? PLANS
    : PLANS.filter((p) => p.seg === segment);

  const toggleGroup = (i: number) => {
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  const colWidth = 148;
  const featureColWidth = 256;
  const tableMinWidth = featureColWidth + visiblePlans.length * colWidth;

  return (
    <PageWrapper template="comparison">
      <MeshBg />

      {/* ── hero ── */}
      <section data-page-section="hero" className="relative pt-32 pb-10 text-center px-4">
        <Reveal>
          <div className="flex justify-center mb-4">
            <M365Icon size={40} />
          </div>
          <Eyebrow>Microsoft 365 Plan Comparison</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            Find the right Microsoft 365 plan for your business in minutes
          </h1>
          <p className="mt-4 mx-auto max-w-xl text-base text-ink/60 leading-relaxed">
            Business, Enterprise, Frontline and Education plans — all 76 features across 10 categories.
            Prices in INR. All plans include TechBliss onboarding support.
          </p>
        </Reveal>
      </section>

      {/* ── segment filter ── */}
      <div data-page-section="segment-filter" className="flex flex-wrap justify-center gap-2 pb-8 px-4">
        {SEGMENTS.map((s) => (
          <button
            key={s}
            onClick={() => setSegment(s)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              segment === s
                ? "bg-blue-600 text-white shadow-md shadow-blue-200"
                : "bg-white/80 text-slate-500 hover:bg-white border border-slate-200"
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* ── comparison table ── */}
      <div data-page-section="comparison" className="max-w-[1400px] mx-auto px-4 pb-10">
        <div
          className="overflow-x-auto rounded-2xl border border-slate-200 shadow-sm bg-white"
          style={{ WebkitOverflowScrolling: "touch" }}
        >
          <table
            className="border-collapse w-full"
            style={{ minWidth: `${tableMinWidth}px` }}
          >
            {/* thead — sticky */}
            <thead>
              <tr>
                {/* feature label corner cell */}
                <th
                  className="sticky left-0 z-30 bg-white border-b border-r border-slate-200 py-4 px-4 text-left"
                  style={{ width: `${featureColWidth}px`, minWidth: `${featureColWidth}px` }}
                >
                  <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                    Feature
                  </span>
                </th>

                {/* plan header cells */}
                {visiblePlans.map((plan) => (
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
                          className="text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full text-white"
                          style={{ background: plan.color }}
                        >
                          Popular
                        </span>
                      )}
                      <span className="text-[10px] font-medium text-slate-400 uppercase tracking-wide">
                        {plan.seg}
                      </span>
                      <span className="text-sm font-bold text-slate-800 leading-tight">{plan.full}</span>
                      <div className="mt-0.5">
                        <span className="text-xl font-black" style={{ color: plan.color }}>
                          {plan.price}
                        </span>
                        {plan.period && (
                          <span className="block text-[10px] text-slate-400 leading-tight">{plan.period}</span>
                        )}
                      </div>
                      <button
                        onClick={() => openLead(`Comparison - ${plan.full}`)}
                        className="mt-2 w-full rounded-lg px-2 py-1.5 text-xs font-bold text-white transition-opacity hover:opacity-85 active:scale-95"
                        style={{ background: plan.color }}
                      >
                        Get {plan.label}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            {/* tbody */}
            <tbody>
              {GROUPS.map((group, gi) => {
                const isOpen = openGroups.has(gi);
                return (
                  <>
                    {/* group header row */}
                    <tr
                      key={`grp-${gi}`}
                      className="cursor-pointer select-none bg-slate-50 hover:bg-slate-100/80 transition-colors"
                      onClick={() => toggleGroup(gi)}
                    >
                      <td
                        className="sticky left-0 z-10 bg-slate-50 border-y border-r border-slate-200 py-3 px-4"
                        style={{ width: `${featureColWidth}px` }}
                      >
                        <div className="flex items-center gap-2">
                          <ChevronDown
                            size={14}
                            className="text-slate-400 transition-transform duration-200 flex-shrink-0"
                            style={{ transform: isOpen ? "rotate(0deg)" : "rotate(-90deg)" }}
                          />
                          <span className="text-sm font-semibold text-slate-700">{group.name}</span>
                          <span className="ml-auto text-xs text-slate-400 flex-shrink-0">
                            {group.features.length} features
                          </span>
                        </div>
                      </td>
                      {visiblePlans.map((plan) => (
                        <td
                          key={plan.idx}
                          className="border-y border-slate-200"
                          style={plan.popular === true ? { background: `${plan.color}04` } : undefined}
                        />
                      ))}
                    </tr>

                    {/* feature rows */}
                    {isOpen &&
                      group.features.map(([name, tip, cells], fi) => (
                        <tr
                          key={`f-${gi}-${fi}`}
                          className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                        >
                          {/* feature name cell */}
                          <td
                            className="sticky left-0 z-10 bg-white border-r border-slate-100 py-3 px-4"
                            style={{ width: `${featureColWidth}px` }}
                          >
                            <div className="flex items-start gap-1.5">
                              <span className="text-sm text-slate-700 leading-snug">{name}</span>
                              {tip && (
                                <span className="group relative flex-shrink-0 mt-0.5 cursor-help">
                                  <span className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full bg-slate-200 text-slate-500 text-[9px] font-bold leading-none">
                                    ?
                                  </span>
                                  <span className="pointer-events-none invisible group-hover:visible absolute left-5 top-0 z-50 w-52 rounded-lg bg-slate-800 px-3 py-2 text-xs text-white shadow-xl">
                                    {tip}
                                  </span>
                                </span>
                              )}
                            </div>
                          </td>

                          {/* cell values */}
                          {visiblePlans.map((plan) => {
                            const cell = (cells.charAt(plan.idx) ?? "n") as Cell;
                            return (
                              <td
                                key={plan.idx}
                                className="py-3 px-3 text-center"
                                style={plan.popular === true ? { background: `${plan.color}04` } : undefined}
                              >
                                <CellIcon cell={cell} color={plan.color} />
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                  </>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* legend */}
        <div className="flex flex-wrap gap-5 justify-center mt-5 text-xs text-slate-500">
          <span className="flex items-center gap-1.5">
            <Check size={13} className="text-blue-500" strokeWidth={2.5} />
            Included
          </span>
          <span className="flex items-center gap-1.5">
            <Minus size={13} strokeWidth={2} style={{ color: "#d1d5db" }} />
            Not included
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-amber-400" strokeWidth={2} />
            Add-on / Varies
          </span>
        </div>
        <details className="mx-auto mt-10 max-w-6xl rounded-2xl border bg-background px-5 py-4">
          <summary className="cursor-pointer font-heading text-lg font-semibold text-ink focus-visible:outline-primary">Full Microsoft 365 feature matrix</summary>
          <RestoredContent html={microsoft365V1Comparison} />
        </details>
      </div>

      {/* ── bottom CTA ── */}
      <section data-page-section="final-cta" className="py-20 px-4 text-center">
        <Reveal>
          <M365Icon size={32} />
          <h2 className="mt-4 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Not sure which plan fits?
          </h2>
          <p className="mt-3 text-base text-ink/60 max-w-md mx-auto">
            Our team will map your team size, workflows and security needs to the right plan — and get you live the same week.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Magnetic onClick={() => openLead("Comparison CTA - Get Recommendation")}>
              Get a plan recommendation
            </Magnetic>
            <a
              href="/microsoft-365/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              See pricing →
            </a>
          </div>
        </Reveal>
      </section>
    </PageWrapper>
  );
}
