import { AnimatePresence, motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, Bell, CalendarCheck, Check, ChevronDown, ExternalLink, Headphones, Inbox, MessageCircle, Phone, PhoneCall, Sparkles, TrendingUp } from "lucide-react";
import { GROWTH_URL, PHONE, PHONE_HREF, hero, hero2, hero3, hero4, hero5, openLead } from "@/content/home";
import { EASE, Eyebrow, Magnetic, MeshBg, Tile, TILES } from "./ui";

type TileKey = keyof typeof TILES;

/* ---------- shared pieces ---------- */
function useZoomOut(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  return {
    scale: useTransform(scrollYProgress, [0, 1], [1, 0.92]),
    y: useTransform(scrollYProgress, [0, 1], [0, 40]),
    opacity: useTransform(scrollYProgress, [0, 1], [1, 0.5]),
  };
}

function HeroHeading({ before, amber, after }: { before?: string; amber: string; after?: string }) {
  return (
    <motion.h2 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.1 }} className="mt-6 font-heading text-[clamp(36px,4.8vw,66px)] font-bold leading-[1.04] text-ink">
      {before && <>{before} </>}
      <span className="text-amber-grad">{amber}</span>
      {after && <> {after}</>}
    </motion.h2>
  );
}

function Copy({ eyebrow, h1, sub, cta, ctaKey, extra }: { eyebrow: string; h1: ReactNode; sub: string; cta: string; ctaKey: string; extra?: ReactNode }) {
  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </motion.div>
      {h1}
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">{sub}</motion.p>
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8, ease: EASE }} className="mt-9 flex flex-wrap items-center gap-4">
        <Magnetic onClick={() => openLead(ctaKey)}>{cta} <ArrowRight size={18} /></Magnetic>
        {extra}
        <a href={PHONE_HREF} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-heading font-semibold text-deep transition-transform hover:-translate-y-0.5"><Phone size={17} /> Call {PHONE}</a>
      </motion.div>
      <ul className="mt-8 flex flex-wrap gap-2.5">
        {hero.chips.map((c) => (
          <li key={c} className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3.5 py-1.5 text-sm text-ink"><Check size={14} className="text-primary" /> {c}</li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">{hero.trust}</p>
    </div>
  );
}

function Shell({ children, innerRef, zoom = true, id, carousel = false }: { children: ReactNode; innerRef: React.RefObject<HTMLElement | null>; zoom?: boolean; id?: string; carousel?: boolean }) {
  const z = useZoomOut(innerRef);
  // Zoom-out scroll effect looks jarring on mobile touch scroll — disable below lg
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
  return (
    <section ref={innerRef} id={id} className={`relative overflow-hidden bg-surface ${carousel ? "home-hero-shell" : "min-h-[100svh] pt-[120px]"}`}>
      <MeshBg tone="mix" />
      <motion.div
        style={zoom && !isMobile && !carousel ? z : {}}
        className={`relative mx-auto max-w-7xl px-5 ${carousel ? "home-hero-content w-full" : "grid items-center gap-14 pb-32 lg:grid-cols-[1fr_1fr]"}`}
      >
        {children}
      </motion.div>
      <a href="#what-we-do" aria-label="Scroll down" className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 animate-bounce text-deep lg:block"><ChevronDown /></a>
    </section>
  );
}

/* ---------- Variant 2: Quote Calculator ---------- */
export type QuoteFormState = {
  suite: "gws" | "m365";
  plan: number;
  users: number;
  addons: string[];
};

export const DEFAULT_QUOTE_FORM_STATE: QuoteFormState = {
  suite: "gws",
  plan: 1,
  users: 25,
  addons: ["Migration"],
};

export function HeroV2({ form, onFormChange }: { form: QuoteFormState; onFormChange: (form: QuoteFormState) => void }) {
  const ref = useRef<HTMLElement>(null);
  const { suite, plan, users, addons } = form;
  const update = (patch: Partial<QuoteFormState>) => onFormChange({ ...form, ...patch });
  const suiteName = suite === "gws" ? "Google Workspace" : "Microsoft 365";
  const planName = hero2.plans[suite][plan] ?? "Business Standard";
  const shortPlan = planName.replace("Business ", "");
  const summary = `${suiteName} ${shortPlan} · ${users} user${users > 1 ? "s" : ""}${addons.length ? " · with " + addons.join(", ").toLowerCase() : ""}`;
  const key = `Hero 2 - Quote - ${suite === "gws" ? "GWS" : "M365"} ${shortPlan} - ${users} users${addons.length ? " - " + addons.join(", ").toLowerCase() : ""}`;
  const gTiles: TileKey[] = ["gmail", "drive", "meet", "calendar"];
  const mTiles: TileKey[] = ["outlook", "teams", "excel", "word"];
  const pos = ["-left-8 top-6", "-right-8 top-16", "-left-10 bottom-20", "-right-6 bottom-8"];

  return (
    <Shell innerRef={ref} carousel>
      <Copy eyebrow={hero2.eyebrow} h1={<HeroHeading before={hero2.h1Before} amber={hero2.h1Amber} after={hero2.h1After} />} sub={hero2.sub} cta="Get Today's Best Quote" ctaKey="Hero 2 - Get Today's Best Quote" />
      <div className="home-hero-panel relative grid">
        {[...gTiles.map((t) => ["gws", t] as const), ...mTiles.map((t) => ["m365", t] as const)].map(([s, t], i) => (
          <motion.div key={t} aria-hidden animate={{ opacity: s === suite ? 1 : 0.15, scale: s === suite ? 1 : 0.8 }} transition={{ duration: 0.5, ease: EASE }} className={`absolute z-0 hidden lg:block ${pos[i % 4]}`} style={{ filter: s === suite ? "drop-shadow(0 10px 25px hsl(var(--primary) / .3))" : undefined }}>
            <div className="animate-floaty" style={{ animationDelay: `${-i}s` }}><Tile k={t} size={54} /></div>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.3 }} className="glass relative z-10 rounded-[28px] p-4 shadow-soft sm:p-8">
          <p className="font-heading text-sm font-semibold uppercase tracking-widest text-muted-foreground">Build your quote</p>
          <div role="tablist" className="relative mt-3 grid grid-cols-2 rounded-full bg-muted p-1 sm:mt-4">
            {(["gws", "m365"] as const).map((s) => (
              <button key={s} role="tab" aria-selected={suite === s} onClick={() => update({ suite: s })} className="relative z-10 rounded-full py-2.5 font-heading text-sm font-semibold text-ink">
                {suite === s && <motion.span layoutId="suitePill" className="absolute inset-0 -z-10 rounded-full bg-background shadow-soft" transition={{ type: "spring", stiffness: 300, damping: 30 }} />}
                {s === "gws" ? "Google Workspace" : "Microsoft 365"}
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
            {hero2.plans[suite].map((p, i) => (
              <button key={p} onClick={() => update({ plan: i })} aria-pressed={plan === i} className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${plan === i ? "border-primary bg-primary text-primary-foreground" : "bg-background/70 text-ink hover:border-primary"}`}>{p}</button>
            ))}
          </div>
          <div className="mt-4 flex items-end justify-between sm:mt-6">
            <label htmlFor="users" className="text-sm font-medium text-muted-foreground">Users</label>
            <motion.span key={users} initial={{ y: -8, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }} className="font-heading text-4xl font-bold text-deep sm:text-5xl">{users}</motion.span>
          </div>
          <input id="users" type="range" min={1} max={500} value={users} onChange={(e) => update({ users: +e.target.value })} className="mt-2 w-full accent-[hsl(var(--primary))]" />
          <div className="mt-2 flex gap-2 sm:mt-3">
            {[10, 25, 50, 100].map((n) => (
              <button key={n} onClick={() => update({ users: n })} className={`rounded-full border px-3 py-1 text-xs ${users === n ? "border-primary text-primary" : "text-muted-foreground"}`}>{n}</button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-2 sm:mt-5">
            {hero2.addons.map((a) => {
              const on = addons.includes(a);
              return (
                <button key={a} aria-pressed={on} onClick={() => update({ addons: on ? addons.filter((x) => x !== a) : [...addons, a] })} className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm ${on ? "border-amber bg-amber/15 text-ink" : "bg-background/70 text-muted-foreground"}`}>
                  {on && <Check size={13} />} {a}
                </button>
              );
            })}
          </div>
          <p className="mt-4 rounded-2xl bg-muted/70 px-4 py-3 text-sm text-ink sm:mt-6">{summary}</p>
          <button onClick={() => openLead(key)} className="btn-primary mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-heading font-semibold sm:mt-4">
            Get Today's INR Quote for {users} users <ArrowRight size={17} />
          </button>
          <p className="mt-2 text-center text-xs text-muted-foreground sm:mt-3">{hero2.footnote}</p>
        </motion.div>
        <div className="absolute inset-x-0 top-full mt-5 flex justify-center gap-3">
          {(["gmail", "outlook", "zoho"] as TileKey[]).map((t) => <Tile key={t} k={t} size={36} />)}
        </div>
      </div>
    </Shell>
  );
}

/* ---------- Variant 3: AI Call Demo ---------- */
export function HeroV3() {
  const ref = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, (v) => v * -14), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, (v) => v * 14), { stiffness: 120, damping: 18 });
  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % 4), 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Shell innerRef={ref} id="growth">
      <Copy
        eyebrow={hero3.eyebrow}
        h1={<HeroHeading before={hero3.h1Before} amber={hero3.h1Amber} after={hero3.h1After} />}
        sub={hero3.sub}
        cta="See AI in Action"
        ctaKey="Hero 3 - See AI in Action"
        extra={<a href={GROWTH_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-heading font-semibold text-primary hover:underline">Explore 6OAM <ExternalLink size={15} /></a>}
      />
      <div
        className="relative mx-auto flex h-[560px] w-full max-w-[500px] items-center justify-center [perspective:1200px]"
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width - 0.5);
          my.set((e.clientY - r.top) / r.height - 0.5);
        }}
        onPointerLeave={() => { mx.set(0); my.set(0); }}
      >
        {/* node graph */}
        <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 500 560">
          {[[60, 90, 250, 280], [440, 120, 250, 280], [70, 470, 250, 280], [430, 460, 250, 280]].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="hsl(var(--primary))" strokeOpacity={step === i ? 0.7 : 0.15} strokeWidth={2} strokeDasharray="6 8" className="transition-all duration-500" />
          ))}
        </svg>
        {(["crm", "whatsapp", "calendar", "ai"] as TileKey[]).map((t, i) => (
          <motion.div key={t} aria-hidden animate={{ scale: step === i ? 1.12 : 1 }} className={`absolute hidden sm:block ${["left-6 top-14", "right-4 top-20", "bottom-16 left-8", "bottom-20 right-6"][i]}`}>
            <Tile k={t} size={52} />
          </motion.div>
        ))}
        <div className="glass absolute -right-2 bottom-2 hidden w-44 rounded-2xl p-3 lg:block">
          <p className="text-xs font-semibold text-ink">Pipeline</p>
          {[70, 45, 28].map((w, i) => (
            <div key={i} className="mt-2 h-1.5 rounded-full bg-muted"><motion.div className="h-full rounded-full bg-primary" animate={{ width: `${w + (step * 6) % 20}%` }} transition={{ duration: 0.8 }} /></div>
          ))}
        </div>

        <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }} className="relative z-10 h-[480px] w-[250px] rounded-[42px] border-[6px] border-deep bg-background p-4 shadow-soft">
          <div className="mx-auto h-1.5 w-16 rounded-full bg-muted" />
          <p className="mt-3 text-center text-[10px] uppercase tracking-widest text-muted-foreground">Example view</p>
          <div className="relative mt-4 h-[380px]" style={{ transform: "translateZ(40px)" }}>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.45, ease: EASE }} className="absolute inset-0 flex flex-col items-center justify-center text-center">
                {step === 0 && (
                  <div className="w-full rounded-2xl bg-muted p-3 text-left">
                    <p className="flex items-center gap-2 text-xs font-semibold text-ink"><Bell size={14} className="text-amber" /> New lead from website</p>
                    <p className="mt-1 text-xs text-muted-foreground">Rahul · 25 users · Google Workspace</p>
                  </div>
                )}
                {step === 1 && (
                  <>
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground"><PhoneCall /></span>
                    <p className="mt-3 font-heading font-semibold text-ink">AI calling…</p>
                    <div className="mt-4 flex h-10 items-center gap-1">
                      {Array.from({ length: 16 }).map((_, i) => (
                        <motion.span key={i} className="w-1 rounded-full bg-primary" animate={{ height: [6, 10 + ((i * 7) % 26), 6] }} transition={{ repeat: Infinity, duration: 0.7, delay: i * 0.05 }} />
                      ))}
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">"Hi, thanks for your enquiry..."</p>
                  </>
                )}
                {step === 2 && (
                  <>
                    <svg width="96" height="96" viewBox="0 0 96 96">
                      <circle cx="48" cy="48" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
                      <motion.circle cx="48" cy="48" r="40" fill="none" stroke="hsl(var(--primary))" strokeWidth="8" strokeLinecap="round" strokeDasharray="251" initial={{ strokeDashoffset: 251 }} animate={{ strokeDashoffset: 251 * 0.12 }} transition={{ duration: 1.2, ease: EASE }} transform="rotate(-90 48 48)" />
                      <text x="48" y="54" textAnchor="middle" className="fill-current font-heading text-lg font-bold text-ink">88</text>
                    </svg>
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-mint/30 px-3 py-1 text-xs font-semibold text-ink"><Check size={12} /> Qualified</span>
                  </>
                )}
                {step === 3 && (
                  <>
                    <motion.div initial={{ scale: 0.8 }} animate={{ scale: [0.8, 1.08, 1] }} className="w-full rounded-2xl bg-muted p-3 text-left">
                      <p className="flex items-center gap-2 text-xs font-semibold text-ink"><CalendarCheck size={14} className="text-primary" /> Meeting booked</p>
                      <p className="mt-1 text-xs text-muted-foreground">Tomorrow · 11:00 AM</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6 }} className="mt-3 self-end rounded-2xl rounded-br-sm bg-mint/40 px-3 py-2 text-xs text-ink">
                      <MessageCircle size={12} className="mr-1 inline" /> See you tomorrow!
                    </motion.div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5">
            {[0, 1, 2, 3].map((i) => <span key={i} className={`h-1.5 rounded-full transition-all ${step === i ? "w-5 bg-primary" : "w-1.5 bg-muted"}`} />)}
          </div>
        </motion.div>
      </div>
    </Shell>
  );
}

/* ---------- Variant 4: Google vs Microsoft split ---------- */
export function HeroV4() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);
  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-surface pt-[120px]">
      <MeshBg tone="mix" />
      <V4Inner refEl={ref} active={active} setActive={setActive} />
    </section>
  );
}

function V4Inner({ refEl, active, setActive }: { refEl: React.RefObject<HTMLElement | null>; active: string | null; setActive: (k: string | null) => void }) {
  const z = useZoomOut(refEl);
  const isMobile = typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches;
  return (
    <motion.div style={isMobile ? {} : z} className="relative mx-auto max-w-7xl px-5 pb-32">
      <div className="mx-auto max-w-4xl text-center">
        <Eyebrow>{hero4.eyebrow}</Eyebrow>
        <HeroHeading before={hero4.h1Before} amber={hero4.h1Amber} />
        <p className="mx-auto mt-6 max-w-[60ch] text-lg text-muted-foreground">{hero4.sub}</p>
        <div className="mt-6 flex justify-center">
          <a href={PHONE_HREF} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-heading font-semibold text-deep"><Phone size={16} /> Call {PHONE}</a>
        </div>
      </div>
      <div className="relative mt-12 flex flex-col gap-4 lg:h-[380px] lg:flex-row" onMouseLeave={() => setActive(null)}>
        {hero4.panels.map((p, idx) => {
          const on = active === p.key;
          const dim = active !== null && !on;
          return (
            <motion.div
              key={p.key}
              tabIndex={0}
              onMouseEnter={() => setActive(p.key)}
              onFocus={() => setActive(p.key)}
              onClick={() => setActive(on ? null : p.key)}
              // flexGrow animation only meaningful in lg:flex-row with a fixed container height
              animate={{ flexGrow: on ? 1.6 : dim ? 0.7 : 1, opacity: dim ? 0.6 : 1 }}
              transition={{ duration: 0.6, ease: EASE }}
              className={`glass relative cursor-pointer rounded-[28px] p-6 outline-none focus-visible:ring-2 focus-visible:ring-primary lg:flex-1 lg:basis-0 lg:overflow-hidden lg:p-7 ${idx === 0 ? "bg-gradient-to-br from-primary/10 to-mint/10" : "bg-gradient-to-br from-violet/10 to-amber/10"}`}
            >
              <div className="flex gap-3">
                {p.tiles.map((t, i) => <div key={t} className="animate-floaty" style={{ animationDelay: `${-i * 0.6}s` }}><Tile k={t as TileKey} size={50} /></div>)}
              </div>
              <h2 className="mt-6 font-heading text-3xl font-bold text-ink">{p.name}</h2>
              <ul className="mt-4 space-y-2">
                {p.bullets.map((b) => <li key={b} className="flex items-center gap-2 text-ink"><Check size={16} className="text-primary" /> Best for {b.toLowerCase()}</li>)}
              </ul>
              {/* Always visible on mobile; on desktop fades when another panel is active */}
              <div className="mt-6 flex flex-wrap items-center gap-4 lg:hidden">
                <button onClick={(e) => { e.stopPropagation(); openLead(`Hero 4 - Choose ${p.name}`); }} className="btn-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-heading text-sm font-semibold">Choose {p.name} <ArrowRight size={15} /></button>
                <a href="#choose" onClick={(e) => e.stopPropagation()} className="font-heading font-semibold text-primary hover:underline">Compare plans</a>
              </div>
              <AnimatePresence>
                {(on || active === null) && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 hidden flex-wrap items-center gap-4 lg:flex">
                    <button onClick={(e) => { e.stopPropagation(); openLead(`Hero 4 - Choose ${p.name}`); }} className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 font-heading font-semibold">Choose {p.name} <ArrowRight size={16} /></button>
                    <a href="#choose" onClick={(e) => e.stopPropagation()} className="font-heading font-semibold text-primary hover:underline">Compare plans</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
        <a href="#choose" className="glass absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 rounded-full px-5 py-2.5 font-heading text-sm font-semibold text-deep shadow-soft lg:block">Which fits you?</a>
      </div>
    </motion.div>
  );
}

/* ---------- Variant 5: Inbox to Growth (autoplay) ---------- */
function SceneCard({ i, onComplete }: { i: number; onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: [0, 1, 1], y: [40, 0, 0] }}
      exit={{ opacity: 0, y: -40, transition: { duration: 0.35, ease: EASE } }}
      transition={{ duration: 3, times: [0, 0.25, 1], ease: EASE }}
      onAnimationComplete={onComplete}
      className="absolute inset-0"
    >
      <SceneBody i={i} />
    </motion.div>
  );
}

function SceneBody({ i }: { i: number }) {
  const base = "glass flex h-full w-full flex-col justify-center rounded-[28px] p-6 shadow-soft";
  if (i === 0)
    return (
      <div className={base}>
        <p className="flex items-center gap-2 font-heading font-semibold text-ink"><Inbox size={18} /> Inbox</p>
        {["Welcome to your new workspace", "Invoice #2041", "Team standup notes", "Client proposal v2"].map((r) => (
          <div key={r} className="mt-3 flex items-center gap-3 rounded-xl bg-background/70 px-3 py-2.5 text-sm text-ink"><span className="h-2 w-2 rounded-full bg-primary" /> {r}</div>
        ))}
        <div className="mt-5 flex gap-2"><Tile k="gmail" size={40} /><Tile k="outlook" size={40} /></div>
      </div>
    );
  if (i === 1)
    return (
      <div className={`${base} items-center text-center`}>
        <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="grid h-24 w-24 place-items-center rounded-3xl bg-primary text-primary-foreground shadow-soft"><Sparkles size={40} /></motion.div>
        <p className="mt-5 font-heading text-xl font-bold text-ink">Migration complete</p>
        <p className="mt-1 text-sm text-muted-foreground">Mail, files & calendars moved overnight · 0 min downtime</p>
      </div>
    );
  if (i === 2)
    return (
      <div className={`${base} items-center text-center`}>
        <div className="relative grid h-28 w-28 place-items-center">
          <span className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
          <span className="relative grid h-28 w-28 place-items-center rounded-full border-4 border-primary font-heading text-2xl font-bold text-deep">24/7</span>
        </div>
        <div className="mt-6 flex items-center gap-2 rounded-2xl bg-background/80 px-4 py-2.5 text-sm text-ink"><Headphones size={16} className="text-primary" /> "Fixed it, you're all set!"</div>
      </div>
    );
  return (
    <div className={base}>
      <p className="flex items-center gap-2 font-heading font-semibold text-ink"><TrendingUp size={18} /> Pipeline</p>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {["New", "Qualified", "SQL"].map((s, c) => (
          <div key={s} className="rounded-xl bg-background/70 p-2">
            <p className="text-xs font-semibold text-muted-foreground">{s}</p>
            {Array.from({ length: 3 - c }).map((_, k) => (
              <div key={k} className={`mt-2 h-8 rounded-lg ${c === 2 ? "bg-amber/60" : "bg-primary/20"}`} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function HeroV5({ active, onSequenceComplete }: { active: boolean; onSequenceComplete?: () => void }) {
  const ref = useRef<HTMLElement>(null);
  const [scene, setScene] = useState(0);
  const total = hero5.scenes.length;

  const finishScene = useCallback(() => {
    if (!active) return;
    if (scene === total - 1) onSequenceComplete?.();
    setScene((scene + 1) % total);
  }, [active, onSequenceComplete, scene, total]);

  useEffect(() => {
    if (!active) return;
    const mql = window.matchMedia("(max-width: 1023px)");
    let timer: number | undefined;
    const schedule = () => {
      window.clearTimeout(timer);
      if (mql.matches) timer = window.setTimeout(finishScene, 3200);
    };
    schedule();
    mql.addEventListener("change", schedule);
    return () => {
      window.clearTimeout(timer);
      mql.removeEventListener("change", schedule);
    };
  }, [active, finishScene]);

  return (
    <section ref={ref} className="home-hero-shell relative overflow-hidden bg-surface">
      <MeshBg tone="mix" />
      <div className="home-hero-content relative mx-auto w-full max-w-7xl px-5">
        <div>
          <Eyebrow>{hero5.eyebrow}</Eyebrow>
          <HeroHeading before={hero5.h1Before} amber={hero5.h1Amber} after={hero5.h1After} />
          <p className="mt-6 max-w-[56ch] text-lg text-muted-foreground">{hero5.sub}</p>
          <AnimatePresence mode="wait">
            <motion.p key={scene} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-6 hidden font-heading text-xl font-semibold text-primary lg:block">
              {String(scene + 1).padStart(2, "0")} · {hero5.scenes[scene]}
            </motion.p>
          </AnimatePresence>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Magnetic onClick={() => openLead("Hero 5 - Get Today's Best Quote")}>Get Today's Best Quote <ArrowRight size={18} /></Magnetic>
            <a href={PHONE_HREF} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-heading font-semibold text-deep"><Phone size={17} /> Call {PHONE}</a>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {hero.chips.map((c) => <li key={c} className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3.5 py-1.5 text-sm text-ink"><Check size={14} className="text-primary" /> {c}</li>)}
          </ul>
        </div>

        <div className="home-hero-panel relative">
          {/* Desktop: each card advances only after its entrance + hold animation completes */}
          <div className="absolute inset-0 hidden lg:block">
            <AnimatePresence mode="wait">
              <SceneCard key={scene} i={scene} onComplete={() => {
                if (!window.matchMedia("(max-width: 1023px)").matches) finishScene();
              }} />
            </AnimatePresence>
            <div className="absolute -right-8 top-1/2 flex -translate-y-1/2 flex-col gap-2">
              {hero5.scenes.map((label, i) => <span key={label} className={`w-1.5 rounded-full transition-all ${scene === i ? "h-6 bg-primary" : "h-1.5 bg-muted-foreground/30"}`} />)}
            </div>
          </div>

          {/* Mobile: card stacker — tap front card to advance manually */}
          <div className="absolute inset-0 lg:hidden">
            {/* Scene label above card — avoids overlapping card content */}
            <AnimatePresence mode="wait">
              <motion.p
                key={scene}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-x-0 bottom-full mb-3 font-heading text-sm font-semibold text-primary"
              >
                {String(scene + 1).padStart(2, "0")} · {hero5.scenes[scene]}
              </motion.p>
            </AnimatePresence>

            {/* Card stack */}
            <div className="absolute inset-0">
              {/* Ghost cards for depth — no content, just rounded bg */}
              {[2, 1].map((offset) => (
                <motion.div
                  key={`ghost-${offset}`}
                  animate={{ y: offset * 10, scale: 1 - offset * 0.04, opacity: 1 - offset * 0.3 }}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className="absolute inset-0 rounded-[28px] bg-muted"
                  style={{ zIndex: offset }}
                />
              ))}
              <AnimatePresence mode="wait">
                <motion.div
                  key={scene}
                  initial={{ y: 20, opacity: 0, scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -44, opacity: 0, scale: 0.94, transition: { duration: 0.26, ease: EASE } }}
                  transition={{ duration: 0.36, ease: EASE }}
                  onClick={finishScene}
                  className="absolute inset-0 cursor-pointer"
                  style={{ zIndex: 10 }}
                >
                  <SceneBody i={scene} />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Progress dots below card */}
            <div className="absolute inset-x-0 top-full mt-3 flex justify-center gap-2">
              {hero5.scenes.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Scene ${i + 1}`}
                  onClick={() => setScene(i)}
                  className="grid h-5 w-5 place-items-center touch-manipulation"
                >
                  <span className={`h-1.5 rounded-full transition-all duration-300 ${i === scene ? "w-5 bg-primary" : "w-1.5 bg-muted-foreground/30"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
