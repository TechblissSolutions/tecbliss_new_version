/**
 * LandingPage — shared template for all service hub and city-level pages.
 * Renders only the sections present in the data, in source order.
 * React Bits effect: scroll-driven active step highlight in Process section.
 */
import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle, ArrowRight, Check, ChevronDown, Play } from "lucide-react";
import type { LandingPageData, LrProcessStep } from "@/types/landing";
import { PageWrapper } from "./PageWrapper";
import { Reveal, SplitHeading, Eyebrow, Magnetic, MeshBg, EASE } from "@/components/home/ui";
import { openLead } from "@/content/home";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/content/home";

// ─── constants ───────────────────────────────────────────────────────────────
const SECTION = "relative overflow-hidden py-[clamp(72px,8vw,120px)]";

// ─── small atoms ─────────────────────────────────────────────────────────────
function SectionHead({
  eyebrow,
  amber,
  rest,
  intro,
  center = false,
}: {
  eyebrow?: string;
  amber?: string;
  rest: string;
  intro?: string;
  center?: boolean;
}) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {eyebrow && (
        <div className={center ? "flex justify-center" : ""}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <SplitHeading amber={amber} rest={rest} className="mt-3 max-w-3xl" />
      {intro && (
        <p className={`mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed ${center ? "mx-auto" : ""}`}>
          {intro}
        </p>
      )}
    </div>
  );
}

function CardIcon({ icon }: { icon: string }) {
  // fa icon classes from v1 get a fallback emoji circle
  return (
    <span
      aria-hidden
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary text-xl"
    >
      ✦
    </span>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero({ hero, ctaKey }: { hero: NonNullable<LandingPageData["hero"]>; ctaKey: string }) {
  const shouldReduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-deep text-white">
      <MeshBg tone="blue" />
      {/* Subtle dot-grid overlay matching homepage hero */}
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-30" />

      <div className="container mx-auto max-w-7xl px-5 py-24 relative z-10">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          {/* Left: copy */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
                {hero.eyebrow}
              </span>
            </Reveal>
            <Reveal delay={0.07}>
              <h1
                className="mt-5 font-heading text-[clamp(36px,5vw,64px)] font-bold leading-[1.05] text-white"
                dangerouslySetInnerHTML={{ __html: hero.titleHtml.replace(/<span[^>]*>/g, '<span class="text-amber-grad">').replace(/<\/span>/g, "</span>") }}
              />
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-2xl text-base text-white/75 leading-relaxed">{hero.subheading}</p>
            </Reveal>

            {hero.trustBadges && hero.trustBadges.length > 0 && (
              <Reveal delay={0.17}>
                <div className="mt-6 flex flex-wrap gap-3">
                  {hero.trustBadges.map((b, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm text-white/80"
                    >
                      <Check size={13} className="text-amber" />
                      {b.text}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            {/* Mobile: CTA before video poster */}
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Magnetic>
                  <button
                    onClick={() => openLead(ctaKey)}
                    className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-deep shadow-glow transition-shadow hover:shadow-glow/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
                  >
                    {hero.primaryCta.text}
                  </button>
                </Magnetic>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                >
                  <Phone size={15} />
                  {PHONE}
                </a>
                <a
                  href={WHATSAPP_HREF}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
                  aria-label="Chat on WhatsApp"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: stat cards (desktop) */}
          {hero.stats && hero.stats.length > 0 && (
            <div className="hidden lg:grid grid-cols-2 gap-4 w-72">
              {hero.stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: EASE }}
                  className="glass rounded-2xl p-5 text-center"
                >
                  <div className="font-heading text-2xl font-bold text-amber">{s.value}</div>
                  <div className="mt-1 text-xs text-white/70">{s.label}</div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Video reference */}
        {hero.videoRef && (
          <div className="mt-12 max-w-2xl">
            <div
              className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/5 aspect-video cursor-pointer"
              onClick={() => setPlaying(true)}
              role="button"
              aria-label="Play video"
            >
              <img src={hero.videoRef} alt="Service overview" className="h-full w-full object-cover opacity-70" />
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-deep shadow-lg">
                    <Play size={22} className="ml-1" />
                  </div>
                </div>
              )}
              <span className="absolute bottom-3 left-4 text-xs text-white/60 font-medium">
                Service Overview — Video Coming Soon
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── STAT ROW (achievements) ──────────────────────────────────────────────────
function AchievementsRow({ data }: { data: NonNullable<LandingPageData["achievements"]> }) {
  return (
    <section className="border-y bg-surface py-14">
      <div className="mx-auto max-w-7xl px-5">
        {data.eyebrow && <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-primary">{data.eyebrow}</p>}
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {data.items.map((s, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="text-center">
                <div className="font-heading text-[clamp(28px,4vw,48px)] font-bold text-amber-grad">{s.value}</div>
                <div className="mt-1 text-sm text-muted-foreground">{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── INTRO + CARDS ────────────────────────────────────────────────────────────
function IntroSection({ data }: { data: NonNullable<LandingPageData["intro"]> }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} intro={data.text} />
        {data.cards && data.cards.length > 0 && (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.cards.map((c, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div className="glass rounded-2xl p-6 h-full border border-border hover:border-primary/40 transition-colors">
                  <CardIcon icon={c.icon} />
                  <h3 className="mt-4 font-heading text-base font-semibold text-ink">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── SERVICES GRID ───────────────────────────────────────────────────────────
function ServicesSection({ data }: { data: NonNullable<LandingPageData["services"]> }) {
  return (
    <section className={`${SECTION} bg-surface`}>
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="rounded-2xl border bg-background p-6 hover:shadow-soft transition-shadow h-full">
                <CardIcon icon={item.icon} />
                <h3 className="mt-4 font-heading text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ─────────────────────────────────────────────────────────────────
function PricingSection({ data, ctaKey }: { data: NonNullable<LandingPageData["pricing"]>; ctaKey: string }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="blue" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} intro={data.text} center />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {data.plans.map((plan, i) => {
            const featured = !!plan.featured;
            return (
              <Reveal key={i} delay={i * 0.07}>
                <div
                  className={`relative flex flex-col rounded-2xl p-6 h-full ${
                    featured
                      ? "border-2 border-primary bg-gradient-panel text-white shadow-glow"
                      : "border bg-background shadow-soft"
                  }`}
                >
                  {featured && plan.featuredLabel && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-amber px-3 py-0.5 text-xs font-bold text-deep">
                      {plan.featuredLabel}
                    </span>
                  )}
                  <div className="font-heading text-lg font-bold text-ink" style={featured ? { color: "white" } : {}}>
                    {plan.name}
                  </div>
                  <div className="mt-3 font-heading text-3xl font-bold" style={featured ? { color: "white" } : {}}>
                    {plan.price}
                    {plan.period && (
                      <span className="text-sm font-normal opacity-70"> / {plan.period}</span>
                    )}
                  </div>
                  {plan.desc && (
                    <p className={`mt-2 text-sm leading-relaxed ${featured ? "text-white/75" : "text-muted-foreground"}`}>
                      {plan.desc}
                    </p>
                  )}
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((f, j) => (
                      <li key={j} className={`flex gap-2 text-sm ${featured ? "text-white/85" : "text-ink"}`}>
                        <Check size={15} className={`mt-0.5 shrink-0 ${featured ? "text-amber" : "text-primary"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openLead(ctaKey + " - " + plan.name)}
                    className={`mt-6 w-full rounded-full py-2.5 text-sm font-semibold transition-opacity hover:opacity-80 ${
                      featured ? "bg-amber text-deep" : "bg-primary text-white"
                    }`}
                  >
                    {plan.cta.text}
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── TOOLS ICONS ─────────────────────────────────────────────────────────────
function ToolsSection({ data }: { data: NonNullable<LandingPageData["tools"]> }) {
  return (
    <section className={`${SECTION} bg-surface`}>
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} center />
        <div className="flex flex-wrap justify-center gap-4">
          {data.items.map((t, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="glass flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-ink">
                <span className="text-primary">✦</span>
                {t.text}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHY CHOOSE US ────────────────────────────────────────────────────────────
function WhyChooseSection({ data, ctaKey }: { data: NonNullable<LandingPageData["whyChoose"]>; ctaKey: string }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start">
          <div>
            <SectionHead eyebrow={data.eyebrow} rest={data.title} intro={data.text} />
            {data.cta && (
              <Reveal>
                <Magnetic>
                  <button
                    onClick={() => openLead(ctaKey + " - Why Choose")}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-glow hover:shadow-glow/60 transition-shadow"
                  >
                    {data.cta.text} <ArrowRight size={15} />
                  </button>
                </Magnetic>
              </Reveal>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {data.items.map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="glass rounded-2xl p-5 h-full border border-border hover:border-primary/40 transition-colors">
                  <CardIcon icon={item.icon} />
                  <h3 className="mt-3 font-heading text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS (React Bits: scroll-driven active step) ─────────────────────────
function ProcessStep({ step, index, isActive }: { step: LrProcessStep; index: number; isActive: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      animate={shouldReduceMotion ? undefined : { opacity: isActive ? 1 : 0.5, x: isActive ? 0 : -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="flex gap-5"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  background: isActive
                    ? "linear-gradient(135deg, var(--primary), var(--deep))"
                    : "var(--muted)",
                  color: isActive ? "white" : "var(--muted-foreground)",
                  boxShadow: isActive ? "0 0 0 4px color-mix(in oklab, var(--primary) 20%, transparent)" : "none",
                }
          }
          transition={{ duration: 0.4 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold"
          style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.div>
        {/* connector line */}
        <div className="mt-2 w-px flex-1 bg-border min-h-[2.5rem]" />
      </div>
      <div className="pb-10">
        <h3 className="font-heading text-base font-semibold text-ink">{step.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
      </div>
    </motion.div>
  );
}

function ProcessSection({ data }: { data: NonNullable<LandingPageData["process"]> }) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveStep(i);
        },
        { threshold: 0.6 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className={`${SECTION} bg-surface`}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start">
          <SectionHead eyebrow={data.eyebrow} rest={data.title} />
          <div>
            {data.steps.map((step, i) => (
              <div key={i} ref={(el) => { stepRefs.current[i] = el; }}>
                <ProcessStep step={step} index={i} isActive={i === activeStep} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── INDUSTRIES ───────────────────────────────────────────────────────────────
function IndustriesSection({ data }: { data: NonNullable<LandingPageData["industries"]> }) {
  return (
    <section className={SECTION}>
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} center />
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          {data.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="glass rounded-full border px-5 py-2.5 text-sm font-medium text-ink hover:border-primary/50 transition-colors">
                {item.text}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ────────────────────────────────────────────────────────────
function TestimonialsSection({ data }: { data: NonNullable<LandingPageData["testimonials"]> }) {
  return (
    <section className={`${SECTION} bg-surface`}>
      <div className="mx-auto max-w-7xl px-5">
        <SectionHead eyebrow={data.eyebrow} rest={data.title} center />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <blockquote className="glass rounded-2xl border p-6 h-full flex flex-col">
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.quote}"</p>
                <footer className="mt-5 border-t pt-4">
                  <div className="font-heading text-sm font-semibold text-ink">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FaqSection({ data }: { data: NonNullable<LandingPageData["faqs"]> }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-4xl px-5">
        {data.title && (
          <Reveal>
            <h2 className="mb-10 font-heading text-[clamp(28px,3.5vw,44px)] font-bold text-ink text-center">
              {data.title}
            </h2>
          </Reveal>
        )}
        <div className="space-y-3">
          {data.items.map((faq, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <details className="group rounded-2xl border bg-background p-5 open:shadow-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-heading text-sm font-semibold text-ink list-none">
                  {faq.question}
                  <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180 text-primary" />
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FINAL CTA ───────────────────────────────────────────────────────────────
function FinalCtaSection({ data, ctaKey }: { data: NonNullable<LandingPageData["finalCta"]>; ctaKey: string }) {
  return (
    <section className="relative overflow-hidden py-20 bg-gradient-panel text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="font-heading text-[clamp(28px,4vw,52px)] font-bold text-white leading-tight">
            {data.title}
          </h2>
        </Reveal>
        {data.text && (
          <Reveal delay={0.07}>
            <p className="mt-4 text-base text-white/75 leading-relaxed">{data.text}</p>
          </Reveal>
        )}
        <Reveal delay={0.13}>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Magnetic>
              <button
                onClick={() => openLead(ctaKey + " - Final CTA")}
                className="inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 text-sm font-bold text-deep shadow-glow hover:shadow-glow/60 transition-shadow"
              >
                {data.primaryCta.text}
              </button>
            </Magnetic>
            {data.secondaryCta && (
              <a
                href={data.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                {data.secondaryCta.text}
              </a>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── RELATED LINKS ────────────────────────────────────────────────────────────
function RelatedSection({ data }: { data: NonNullable<LandingPageData["related"]> }) {
  return (
    <section className="border-t bg-muted/20 py-14">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <h2 className="mb-6 font-heading text-xl font-bold text-ink">{data.title}</h2>
          <div className="flex flex-wrap gap-3">
            {data.items.map((item, i) => (
              <Link
                key={i}
                to={item.href.replace(/\.html$/, "").replace(/^\.\.\//, "/")}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-primary hover:text-white hover:border-primary"
              >
                {item.text} <ArrowRight size={13} />
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── SERVICE HUB SECTION ─────────────────────────────────────────────────────
function ServiceHubSection({ data }: { data: NonNullable<LandingPageData["serviceHub"]> }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <Reveal>
          <h1 className="font-heading text-[clamp(32px,4.5vw,56px)] font-bold text-ink leading-tight">{data.h1}</h1>
          <p className="mt-5 max-w-3xl text-base text-muted-foreground leading-relaxed">{data.overview}</p>
          {data.additionalInfo && (
            <p className="mt-4 max-w-3xl text-base text-muted-foreground leading-relaxed">{data.additionalInfo}</p>
          )}
        </Reveal>

        {/* Plan comparison table */}
        {data.comparisonTable && (
          <Reveal delay={0.1}>
            <div className="mt-10 overflow-x-auto rounded-2xl border">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-surface border-b">
                    {data.comparisonTable.headers.map((h, i) => (
                      <th key={i} className="px-5 py-3.5 text-left font-heading font-semibold text-ink whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.comparisonTable.rows.map((row, i) => (
                    <tr key={i} className="border-b last:border-b-0 hover:bg-surface/50 transition-colors">
                      {row.map((cell, j) => (
                        <td key={j} className={`px-5 py-3.5 ${j === 0 ? "font-semibold text-ink" : "text-muted-foreground"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {data.lastUpdated && (
              <p className="mt-3 text-xs text-muted-foreground">Last updated: {data.lastUpdated}</p>
            )}
          </Reveal>
        )}

        {/* Key Benefits + Key Features */}
        {(data.keyBenefits || data.keyFeatures) && (
          <div className="mt-12 grid sm:grid-cols-2 gap-8">
            {data.keyBenefits && (
              <Reveal>
                <h3 className="font-heading text-lg font-bold text-ink mb-4">Key Benefits</h3>
                <ul className="space-y-3">
                  {data.keyBenefits.map((b, i) => (
                    <li key={i} className="flex gap-3 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      {b}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
            {data.keyFeatures && (
              <Reveal delay={0.05}>
                <h3 className="font-heading text-lg font-bold text-ink mb-4">Key Features</h3>
                <ul className="space-y-3">
                  {data.keyFeatures.map((f, i) => (
                    <li key={i} className="flex gap-3 text-sm text-ink">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        )}

        {/* Benefits with product */}
        {data.benefitsWithProduct && data.benefitsWithProduct.length > 0 && (
          <div className="mt-12">
            <h3 className="font-heading text-xl font-bold text-ink mb-6">Benefits With Our Product</h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {data.benefitsWithProduct.map((b, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="glass rounded-2xl border p-6">
                    <h4 className="font-heading text-base font-semibold text-ink">{b.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {/* FAQs for hub */}
        {data.faqs && data.faqs.length > 0 && (
          <div className="mt-14">
            <h3 className="font-heading text-xl font-bold text-ink mb-6">Questions About This Service</h3>
            <div className="space-y-3 max-w-3xl">
              {data.faqs.map((faq, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <details className="group rounded-2xl border bg-background p-5 open:shadow-soft">
                    <summary className="flex cursor-pointer items-center justify-between gap-4 font-heading text-sm font-semibold text-ink list-none">
                      {faq.question}
                      <ChevronDown size={16} className="shrink-0 transition-transform group-open:rotate-180 text-primary" />
                    </summary>
                    <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── BREADCRUMBS ─────────────────────────────────────────────────────────────
function Breadcrumbs({ crumbs }: { crumbs: LandingPageData["breadcrumbs"] }) {
  return (
    <nav aria-label="Breadcrumb" className="border-b bg-surface py-3">
      <div className="mx-auto max-w-7xl px-5">
        <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
          <li>
            <Link to="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          {crumbs.map((c, i) => (
            <li key={i} className="flex items-center gap-1.5">
              <span>/</span>
              {c.href ? (
                <Link to={c.href} className="hover:text-primary transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="text-ink font-medium">{c.label}</span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

// ─── MAIN EXPORT ─────────────────────────────────────────────────────────────
export function LandingPage({ data, ctaKey }: { data: LandingPageData; ctaKey: string }) {
  const { hero, intro, services, pricing, achievements, tools, whyChoose, process, industries, testimonials, faqs, finalCta, related, serviceHub } = data;

  return (
    <PageWrapper>
      <Breadcrumbs crumbs={data.breadcrumbs} />

      {/* Landing format */}
      {hero && <Hero hero={hero} ctaKey={ctaKey} />}
      {achievements && <AchievementsRow data={achievements} />}
      {intro && <IntroSection data={intro} />}
      {services && <ServicesSection data={services} />}
      {pricing && <PricingSection data={pricing} ctaKey={ctaKey} />}
      {tools && <ToolsSection data={tools} />}
      {whyChoose && <WhyChooseSection data={whyChoose} ctaKey={ctaKey} />}
      {process && <ProcessSection data={process} />}
      {industries && <IndustriesSection data={industries} />}
      {testimonials && <TestimonialsSection data={testimonials} />}
      {faqs && <FaqSection data={faqs} />}
      {finalCta && <FinalCtaSection data={finalCta} ctaKey={ctaKey} />}
      {related && <RelatedSection data={related} />}

      {/* Hub format */}
      {serviceHub && <ServiceHubSection data={serviceHub} />}
    </PageWrapper>
  );
}
