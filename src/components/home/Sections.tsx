import { motion, useScroll, useTransform, AnimatePresence, useMotionValueEvent } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Headphones, GraduationCap, ShieldCheck, Plus, Sparkles, Phone, Mail, MessageCircle } from "lucide-react";
import appCluster from "@/assets/app-cluster.jpg";
import supportDesk from "@/assets/support-desk.jpg";
import growthMeeting from "@/assets/growth-meeting.jpg";
import heroTeam from "@/assets/hero-team.jpg";
import { partners, whatWeDo, steps, suites, growthNodes, stats, faqs, featuredBlogPosts, footerCols, openLead, GROWTH_URL, PHONE, PHONE_HREF, WHATSAPP_HREF, EMAIL } from "@/content/home";
import { Counter, EASE, Magnetic, MeshBg, Reveal, SplitHeading, Tile, spotMove, type TILES } from "./ui";
import { VideoCard } from "./VideoCard";
import type { LrFinalCta, LrMidCta } from "@/types/landing";

const SECTION = "relative overflow-hidden py-[clamp(88px,10vw,140px)]";

/* S1 */
export function TrustMarquee() {
  const row = [...partners, "Google Workspace", "Microsoft 365", "Zoho", ...partners];
  return (
    <div className="relative z-10 -mt-20 px-4">
      <div className="glass mx-auto max-w-6xl overflow-hidden rounded-[28px] px-6 py-6">
        <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Our technology partners</p>
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
          <div className="animate-marquee flex shrink-0 gap-4 pr-4">
            {[...row, ...row].map((p, i) => (
              <span key={i} className="flex shrink-0 items-center gap-2 rounded-full border bg-background px-5 py-2.5 font-heading font-semibold text-ink">
                <Tile k={p === "Zoho" ? "zoho" : p === "Google Workspace" ? "gmail" : "outlook"} size={28} className="!shadow-none" />
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* S2 */
function Bento({ className = "", children, cta, k }: { className?: string; children: React.ReactNode; cta?: string; k?: string }) {
  return (
    <motion.div
      onMouseMove={spotMove}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      className={`spot group relative overflow-hidden rounded-[28px] border bg-card shadow-soft ${className}`}
    >
      {children}
      {cta && (
        <button onClick={() => openLead(k ?? cta)} className="relative z-10 mt-5 inline-flex items-center gap-1.5 font-heading font-semibold text-primary">
          {cta} <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-1.5" />
        </button>
      )}
    </motion.div>
  );
}

export function WhatWeDo() {
  return (
    <section id="what-we-do" className={SECTION}>
      <MeshBg tone="blue" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="max-w-3xl">
          <SplitHeading amber="One partner." rest="Three things done right." />
          <Reveal><p className="mt-6 max-w-[60ch] text-lg leading-relaxed text-muted-foreground">{whatWeDo.intro}</p></Reveal>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <Bento className="h-full p-8" cta="Get Today's Best Quote" k="Bento - Workspace - Quote">
              <div className="relative -mx-8 -mt-8 mb-7 h-72 overflow-hidden">
                <img src={appCluster} alt="" loading="lazy" width={1280} height={832} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  {(["gmail", "drive", "meet", "outlook", "teams", "excel"] as (keyof typeof TILES)[]).map((k, i) => (
                    <div key={k} className="transition-transform duration-700 group-hover:-translate-y-4" style={{ transitionDelay: `${i * 50}ms` }}><Tile k={k} size={54} /></div>
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-amber">Licensing</p>
              <h3 className="mt-2 text-3xl font-bold text-ink">Google Workspace & Microsoft 365, bought right</h3>
              <p className="mt-3 max-w-[52ch] text-muted-foreground">The right plan for every seat, billed in INR, renewals handled, no surprise upgrades.</p>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:row-span-2" delay={0.08}>
            <Bento className="flex h-full min-h-[460px] flex-col justify-end p-8">
              <img src={supportDesk} alt="" loading="lazy" width={896} height={1152} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <div className="relative text-primary-foreground">
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-amber">Migration & support</p>
                <h3 className="mt-2 text-3xl font-bold">Moved, set up, trained and supported 24/7</h3>
              </div>
              <button onClick={() => openLead("Bento - Free Migration Assessment")} className="btn-amber relative mt-6 self-start rounded-full px-5 py-2.5 font-heading text-sm font-semibold">Book a Free Migration Assessment</button>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.1}>
            <Bento className="h-full p-8" cta="Get a Free Growth Audit" k="Bento - Growth Audit">
              <div className="flex flex-col gap-8 sm:flex-row sm:items-center">
                <div className="flex-1">
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-amber">Growth</p>
                  <h3 className="mt-2 text-2xl font-bold text-ink">Ads, CRM and AI that turn clicks into customers</h3>
                </div>
                <div className="flex w-full flex-col items-center gap-1.5 sm:w-56">
                  {[["Clicks", 100], ["Leads", 72], ["Qualified", 46], ["Customers", 26]].map(([l, w], i) => (
                    <motion.div key={l} initial={{ width: 0 }} whileInView={{ width: `${w}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: EASE, delay: 0.2 + i * 0.12 }} className={`rounded-lg py-1.5 text-center text-xs font-semibold ${i === 3 ? "btn-amber" : "btn-primary"}`}>{l}</motion.div>
                  ))}
                </div>
              </div>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <Bento className="flex h-full items-center gap-5 bg-accent p-8">
              <GraduationCap className="h-12 w-12 text-amber" />
              <div><p className="font-heading text-5xl font-bold text-ink"><Counter to={60} suffix="+" /></p><p className="text-muted-foreground">training modules for your team</p></div>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-4" delay={0.14}>
            <Bento className="flex h-full items-center gap-5 p-8">
              <div className="relative flex h-16 w-16 items-center justify-center">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/25" />
                <span className="relative flex h-14 w-14 items-center justify-center rounded-full btn-primary"><Headphones size={24} /></span>
              </div>
              <div><p className="font-heading text-2xl font-bold text-ink">24/7 human support</p><p className="text-sm text-muted-foreground">A real person, every time.</p></div>
            </Bento>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={0.16}>
            <a href="#growth" onMouseMove={spotMove} className="spot group relative flex h-full items-center justify-between gap-6 overflow-hidden rounded-[28px] bg-panel p-8 text-primary-foreground shadow-soft">
              <div>
                <p className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-amber"><Sparkles size={14} /> Growth platform</p>
                <h3 className="mt-2 text-2xl font-bold">Powered by 6OAM: CRM, AI calling & automations</h3>
              </div>
              <ArrowUpRight className="h-10 w-10 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* S3 pinned horizontal */
export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const bar = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const vids = [
    '/videos/01-workspace.mp4',
    '/videos/02-migration.mp4',
    '/videos/03-support.mp4',
    '/videos/04-growth.mp4',
  ];
  const [idx, setIdx] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) => setIdx(Math.min(4, Math.floor(v * 4) + 1)));
  return (
    <section id="story" ref={ref} className="relative bg-surface lg:h-[400vh]">
      <div className="relative overflow-hidden py-24 lg:sticky lg:top-0 lg:h-screen lg:py-0">
        <MeshBg tone="amber" />
        <div className="relative mx-auto flex max-w-7xl items-end justify-between px-5 lg:pt-28">
          <SplitHeading amber="From inbox" rest="to impact." />
          <div className="hidden w-56 lg:block">
            <p className="mb-2 text-right font-heading text-lg font-semibold text-ink">0{idx} / 04</p>
            <div className="h-1 rounded-full bg-border"><motion.div style={{ scaleX: bar }} className="btn-primary h-full origin-left rounded-full" /></div>
          </div>
        </div>
        <motion.div style={{ x }} className="relative mt-10 hidden w-[400%] lg:flex">
          {steps.map((s, i) => (
            <div key={s.n} className="w-1/4 px-5">
              <div className="mx-auto grid h-[62vh] max-w-7xl grid-cols-2 items-center gap-12 overflow-hidden rounded-[32px] border bg-card p-10 shadow-soft">
                <div className="h-full overflow-hidden rounded-3xl"><VideoCard src={vids[i]} className="h-full w-full object-cover" /></div>
                <div>
                  <p className="font-heading text-7xl font-bold text-blue-grad">{s.n}</p>
                  <h3 className="mt-4 text-4xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-4 max-w-[40ch] text-lg text-muted-foreground">{s.line}</p>
                  <button onClick={() => openLead(`Story ${s.n} - ${s.cta}`)} className="mt-8 inline-flex items-center gap-2 font-heading font-semibold text-primary">{s.cta} <ArrowRight size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
        <div className="relative mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 lg:hidden">
          {steps.map((s, i) => (
            <div key={s.n} className="w-[85%] shrink-0 snap-center overflow-hidden rounded-3xl border bg-card shadow-soft">
              <VideoCard src={vids[i]} className="h-48 w-full object-cover" />
              <div className="p-6">
                <p className="font-heading text-4xl font-bold text-blue-grad">{s.n}</p>
                <h3 className="mt-2 text-2xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-muted-foreground">{s.line}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* S4 */
export function ChooseSuite() {
  const qs = [
    { q: "Team size?", o: ["1-10", "11-50", "50+"] },
    { q: "Your team lives in…", o: ["Gmail & Meet", "Outlook, Teams & Office"] },
    { q: "Main priority?", o: ["Collaboration", "Desktop apps", "Security"] },
  ];
  const [ans, setAns] = useState<string[]>([]);
  const result = ans[1] === "Outlook, Teams & Office" || ans[2] === "Desktop apps" ? "Microsoft 365" : "Google Workspace";
  return (
    <section id="choose" className={SECTION}>
      <MeshBg tone="blue" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="text-center"><SplitHeading amber="Which suite" rest="fits your business?" /></div>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {suites.map((s, si) => (
            <Reveal key={s.key} delay={si * 0.08}>
              <motion.div onMouseMove={spotMove} whileHover={{ y: -6 }} className="spot glass group relative h-full rounded-[32px] p-9">
                <div className="flex gap-3">
                  {(s.key === "gws" ? ["gmail", "drive", "meet", "docs", "sheets"] : ["outlook", "teams", "excel", "word", "onedrive"]).map((k, i) => (
                    <div key={k} className="transition-transform duration-700 group-hover:-translate-y-3 group-hover:rotate-6" style={{ transitionDelay: `${i * 40}ms` }}><Tile k={k as keyof typeof TILES} size={50} /></div>
                  ))}
                </div>
                <h3 className="mt-8 text-4xl font-bold text-ink">{s.name}</h3>
                <ul className="mt-6 space-y-3">{s.benefits.map((b) => <li key={b} className="flex items-center gap-3 text-ink"><ShieldCheck size={18} className="text-primary" />{b}</li>)}</ul>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button onClick={() => openLead(`Choose - ${s.name}`)} className="btn-primary rounded-full px-6 py-3 font-heading font-semibold">Choose {s.name}</button>
                  {s.links.map(([l, h]) => <a key={h} href={h} className="text-sm font-medium text-deep underline-offset-4 hover:underline">{l}</a>)}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="mx-auto mt-10 max-w-4xl rounded-[28px] border bg-card p-8 shadow-soft">
            <p className="font-heading text-xl font-bold text-ink">Not sure? Answer 3 quick questions.</p>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {qs.map((q, qi) => (
                <div key={q.q}>
                  <p className="mb-3 text-sm font-medium text-muted-foreground">{qi + 1}. {q.q}</p>
                  <div className="flex flex-wrap gap-2">
                    {q.o.map((o) => {
                      const on = ans[qi] === o;
                      return <button key={o} onClick={() => setAns((a) => { const n = [...a]; n[qi] = o; return n; })} className={`rounded-full border px-4 py-2 text-sm transition-all ${on ? "btn-primary border-transparent" : "bg-background text-ink hover:border-primary"}`}>{o}</button>;
                    })}
                  </div>
                </div>
              ))}
            </div>
            <AnimatePresence>
              {ans.filter(Boolean).length === 3 && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0 }} className="overflow-hidden">
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary p-5">
                    <p className="text-ink">We'd suggest <strong className="text-primary">{result}</strong> for your team.</p>
                    <button onClick={() => openLead(`Selector - ${result} - ${ans.join(" / ")}`)} className="btn-amber rounded-full px-5 py-2.5 font-heading font-semibold">Get my {result} quote</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* S5 */
export function Growth() {
  const [active, setActive] = useState(0);
  return (
    <section id="growth" className="relative px-4 py-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-panel px-6 py-[clamp(72px,8vw,120px)] text-primary-foreground grain">
        <div className="dot-grid absolute inset-0 opacity-40" />
        <div className="relative grid items-center gap-14 px-2 lg:grid-cols-2 lg:px-10">
          <div className="relative mx-auto aspect-square w-full max-w-[460px]">
            <div className="animate-spin-slow absolute inset-0 rounded-full border border-primary-foreground/20">
              {growthNodes.map((n, i) => {
                const a = (i / growthNodes.length) * Math.PI * 2;
                return (
                  <button
                    key={n.name}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="absolute -translate-x-1/2 -translate-y-1/2"
                    style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                  >
                    <span className={`block animate-[spin-slow_60s_linear_infinite_reverse] whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-semibold transition-all ${active === i ? "btn-amber scale-110" : "glass text-ink"}`}>{n.name}</span>
                  </button>
                );
              })}
            </div>
            <div className="absolute inset-[22%] flex flex-col items-center justify-center rounded-full glass p-6 text-center">
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
                  <p className="font-heading text-lg font-bold text-ink">{growthNodes[active]?.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{growthNodes[active]?.d}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div>
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-amber"><Sparkles size={14} /> Growth + 6OAM</p>
            <h2 className="mt-4 text-[clamp(36px,4.5vw,60px)] font-bold leading-[1.05]"><span className="text-amber-grad">The 360-degree growth system</span> behind your leads.</h2>
            <p className="mt-6 max-w-[52ch] text-lg text-primary-foreground/80">Packages include a CRM plus plan-wise AI calling and AI automations, so every enquiry gets an instant, human-sounding follow-up and lands in your pipeline.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Magnetic variant="amber" onClick={() => openLead("Growth - Start my growth plan")}>Start my growth plan <ArrowRight size={18} /></Magnetic>
              <a href={GROWTH_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/30 px-6 py-3.5 font-heading font-semibold">Explore 6OAM <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* S6 */
export function Proof() {
  return (
    <section id="proof" className={SECTION}>
      <MeshBg tone="amber" />
      <div className="relative mx-auto max-w-7xl px-5">
        <SplitHeading amber="Numbers" rest="that keep us honest." />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div onMouseMove={spotMove} className="spot glass rounded-[28px] p-8">
                <p className="font-heading text-6xl font-bold text-blue-grad"><Counter to={s.v} suffix={s.s} /></p>
                <p className="mt-2 text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* S7 */
export function BlogPreview() {
  return (
    <section aria-labelledby="home-blog-heading" className={`${SECTION} bg-surface`}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3">
          <h2 id="home-blog-heading" className="font-heading text-[clamp(30px,4vw,48px)] font-bold leading-tight text-ink">From the TechBliss blog</h2>
          <Link to="/blog" preload="intent" className="inline-flex min-h-11 items-center gap-2 font-semibold text-deep underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-deep">
            View all articles <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid gap-x-8 md:grid-cols-3">
          {featuredBlogPosts.map(({ slug, title }) => (
            <li key={slug} className="border-t border-border">
              <Link to="/blog/$slug" params={{ slug }} preload="intent" className="group flex h-full min-h-16 items-start justify-between gap-4 py-5 font-heading text-xl font-semibold leading-snug text-ink hover:text-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep">
                <span>{title}</span>
                <ArrowUpRight className="mt-1 shrink-0 text-deep" size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className={`${SECTION} bg-surface`}>
      <MeshBg tone="blue" />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SplitHeading amber="Questions," rest="answered first." />
          <Reveal><button onClick={() => openLead("FAQ - Ask us anything")} className="btn-primary mt-8 rounded-full px-6 py-3 font-heading font-semibold">Ask us anything</button></Reveal>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="glass overflow-hidden rounded-2xl">
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`home-faq-${i}`} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-lg font-semibold text-ink">
                {f.q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }}><Plus className="text-primary" /></motion.span>
              </button>
              <motion.div
                id={`home-faq-${i}`}
                aria-hidden={open !== i}
                initial={false}
                animate={{ height: open === i ? "auto" : 0 }}
                transition={{ duration: 0.45, ease: EASE }}
                className="overflow-hidden"
              >
                <p className="px-6 pb-6 text-muted-foreground">{f.a}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* S9 */
export function FinalCta({ copy, offer, source = "Final CTA - Get My Free Quote" }: { copy?: LrFinalCta | undefined; offer?: LrMidCta | undefined; source?: string } = {}) {
  const ring: (keyof typeof TILES)[] = ["gmail", "outlook", "drive", "teams", "meet", "ads", "meta", "whatsapp"];
  const offerAction = offer?.cta ?? offer?.primaryCta;
  return (
    <section id="contact" data-page-section="final-cta" className="relative scroll-mt-24 px-4 py-10">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-panel px-6 py-[clamp(88px,10vw,140px)] text-center text-primary-foreground grain">
        {ring.map((k, i) => {
          const a = (i / ring.length) * Math.PI * 2;
          return (
            <motion.div key={k} className="absolute hidden md:block" style={{ left: `${50 + 42 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }} initial={{ x: Math.cos(a) * 200, y: Math.sin(a) * 200, opacity: 0 }} whileInView={{ x: 0, y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE, delay: i * 0.06 }}>
              <div className="animate-floaty" style={{ animationDelay: `${-i}s` }}><Tile k={k} size={56} /></div>
            </motion.div>
          );
        })}
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05]">
            {copy?.title ?? <span className="text-amber-grad">Tell us what you need</span>}
          </h2>
          {copy?.text && <p className="mx-auto mt-5 max-w-xl text-base text-primary-foreground/85">{copy.text}</p>}
          <div className="mt-10"><Magnetic variant="amber" onClick={() => openLead(source)} className="px-9 py-4 text-lg">{copy?.primaryCta.text ?? "Request a quote"} <ArrowRight /></Magnetic></div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-primary-foreground/85">
            <a href={PHONE_HREF} className="inline-flex items-center gap-2"><Phone size={16} />{PHONE}</a>
            <a href={WHATSAPP_HREF} className="inline-flex items-center gap-2"><MessageCircle size={16} />WhatsApp</a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2"><Mail size={16} />{EMAIL}</a>
          </div>
          <a href={copy?.secondaryCta?.href ?? "/contact"} className="mt-6 inline-block text-sm text-primary-foreground/70 underline underline-offset-4">{copy?.secondaryCta?.text ?? "Send a message"}</a>
          {offer && offerAction && (
            <div className="mt-8 border-t border-primary-foreground/20 pt-6">
              <h3 className="font-heading text-xl font-semibold">{offer.title}</h3>
              {offer.text && <p className="mt-2 text-sm text-primary-foreground/85">{offer.text}</p>}
              <button type="button" className="mt-3 min-h-11 cursor-pointer text-sm font-semibold underline underline-offset-4" onClick={() => openLead(`${source} - ${offerAction.text}`)}>
                {offerAction.text}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="relative bg-background pb-10 pt-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-6">
        <div className="md:col-span-2">
          <img src="/logo/logo.png" alt="TechBliss" width={180} height={43} className="h-10 w-auto" loading="lazy" />
          <p className="mt-4 max-w-[34ch] text-sm text-muted-foreground">Google Workspace and Microsoft 365 setup and support. Based in East Delhi, serving Delhi NCR and India.</p>
          <a href={PHONE_HREF} className="mt-4 inline-block font-heading font-semibold text-deep">{PHONE}</a>
        </div>
        {footerCols.map((c) => (
          <div key={c.h}>
            <p className="font-heading font-semibold text-ink">{c.h}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">{c.l.map(([label, href]) => <li key={label}><a href={href} className="hover:text-primary">{label}</a></li>)}</ul>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-16 max-w-7xl border-t px-5 pt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} TechBliss Solutions. All rights reserved.</p>
    </footer>
  );
}
