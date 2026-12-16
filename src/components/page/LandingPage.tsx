/**
 * LandingPage — unified template for service hub, city, and ads landing pages.
 * Section order optimised for SEO/AEO/GEO/CRO/E-E-A-T.
 * Every section is optional — only renders when data is present.
 */
import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Phone, MessageCircle, ArrowRight, Check, ChevronDown, Play,
  Shield, Users, Headphones, Clock, Star, Zap, Globe, Award,
  MapPin, Plus, Minus,
} from "lucide-react";
import type {
  LandingPageData, LrCityDirectory, LrProcessStep, LrTrustBadge,
} from "@/types/landing";
import { PageWrapper } from "./PageWrapper";
import { Reveal, SplitHeading, Eyebrow, Magnetic, MeshBg, EASE, Tile, TILES } from "@/components/home/ui";
import { openLead } from "@/content/home";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { PHONE, PHONE_HREF, WHATSAPP_HREF } from "@/content/home";
import { FACTS } from "@/content/facts";
import { workspaceResellerDirectory, workspaceResellerPaths, workspaceResellerPricing } from "@/content/workspace-reseller-copy";
import { gwResellerBangaloreData } from "@/content/pages/google-workspace/reseller-bangalore";
import { BrandVideo } from "@/components/home/BrandVideo";
import { FinalCta } from "@/components/home/Sections";

// ─── constants ───────────────────────────────────────────────────────────────
const SECTION = "relative overflow-hidden py-[clamp(88px,10vw,140px)]";
const SECTION_ALT = "relative overflow-hidden py-[clamp(88px,10vw,140px)] bg-surface";
const HUB_SECTION = "relative overflow-hidden py-[clamp(56px,6vw,80px)]";
const HUB_SECTION_ALT = "relative overflow-hidden py-[clamp(56px,6vw,80px)] bg-surface";

// ─── icon mapper (FA class → Lucide) ─────────────────────────────────────────
const ICON_MAP: Record<string, React.ElementType> = {
  shield: Shield, check: Check, users: Users, headset: Headphones,
  headphones: Headphones, clock: Clock, star: Star, zap: Zap,
  globe: Globe, award: Award, map: MapPin, phone: Phone,
  sync: Zap, exchange: ArrowRight, cart: Globe, teacher: Users,
  graduation: Award, comments: Users, certificate: Award, marker: MapPin,
};
function resolveIcon(cls: string): React.ElementType {
  const key = Object.keys(ICON_MAP).find((k) => cls.toLowerCase().includes(k));
  return (key ? ICON_MAP[key] : undefined) ?? Zap;
}

function SectionIcon({ icon, variant = "primary" }: { icon: string; variant?: "primary" | "amber" | "mint" }) {
  const Icon = resolveIcon(icon);
  const bg = variant === "amber" ? "bg-amber/10 text-amber" : variant === "mint" ? "bg-mint/10 text-mint" : "bg-primary/10 text-primary";
  return (
    <span aria-hidden className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bg}`}>
      <Icon size={20} strokeWidth={1.8} />
    </span>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero({ hero, ctaKey, hubMode = false, children }: {
  hero: NonNullable<LandingPageData["hero"]>;
  ctaKey: string;
  hubMode?: boolean;
  children?: React.ReactNode;
}) {
  const shouldReduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const videoUrl = hero.videoUrl?.trim();

  return (
      <section data-page-section="hero" className={`relative flex items-center overflow-hidden bg-surface ${hubMode ? "min-h-[85vh] py-[clamp(80px,8vw,128px)]" : "min-h-[80vh]"}`}>
      <MeshBg tone="mix" />
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-15" />

      <div className={`relative z-10 mx-auto w-full max-w-7xl px-5 ${hubMode ? "" : "container py-24"}`}>
        <div className={`grid items-center ${hubMode ? (hero.image || hero.stats?.length ? "gap-14 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px]" : "max-w-3xl") : "gap-12 lg:grid-cols-[1fr_auto]"}`}>
          {/* Left: copy */}
          <div className="min-w-0">
            <Reveal>
              {hubMode ? (
                <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-sm font-semibold text-primary">
                  <Zap size={12} className="shrink-0 text-amber" aria-hidden /> {hero.eyebrow}
                </span>
              ) : <Eyebrow>{hero.eyebrow}</Eyebrow>}
            </Reveal>
            <Reveal delay={0.07}>
              <h1
                className={`font-heading text-ink [overflow-wrap:anywhere] ${hubMode ? "text-[clamp(32px,4.2vw,58px)] font-extrabold leading-[1.08] tracking-tight" : "mt-5 text-[clamp(36px,5vw,64px)] font-bold leading-[1.05]"}`}
                dangerouslySetInnerHTML={{
                  __html: hero.titleHtml.replace(/<span[^>]*>/g, '<span class="text-amber-grad">').replace(/<\/span>/g, "</span>"),
                }}
              />
            </Reveal>
            <Reveal delay={0.12}>
              <p className={hubMode ? "mt-5 max-w-lg text-[17px] leading-[1.75] text-muted-foreground" : "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground"}>{hero.subheading}</p>
            </Reveal>
            {children}

            {hero.trustBadges && hero.trustBadges.length > 0 && (
              <Reveal delay={0.17}>
                <div className={`mt-6 flex flex-wrap ${hubMode ? "gap-2.5" : "gap-3"}`}>
                  {hero.trustBadges.map((b, i) => (
                    <span key={i} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 ${hubMode ? "bg-surface text-xs font-medium text-muted-foreground" : "bg-background/70 text-sm text-ink backdrop-blur-sm"}`}>
                      <Check size={13} className={hubMode ? "text-amber" : "text-primary"} />
                      {b.text}
                    </span>
                  ))}
                </div>
              </Reveal>
            )}

            <Reveal delay={0.22}>
              <div className={`mt-8 flex gap-3 ${hubMode ? "flex-wrap" : "flex-col sm:flex-row"}`}>
                <Magnetic variant={hubMode ? "primary" : "amber"} onClick={() => openLead(ctaKey)}>
                  {hero.primaryCta.text}{hubMode && <ArrowRight size={15} />}
                </Magnetic>
                <a href={PHONE_HREF} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-deep hover:shadow-soft transition-shadow">
                  <Phone size={15} />
                  {PHONE}
                </a>
                <a href={WHATSAPP_HREF} className="glass inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-deep hover:shadow-soft transition-shadow" aria-label="Chat on WhatsApp">
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: media card (image+video) OR stat cards fallback */}
          {hero.image ? (
            <div className={`relative w-full ${hubMode ? "" : "lg:w-[460px] lg:shrink-0"}`}>
              <div className={`relative overflow-hidden rounded-2xl shadow-soft border ${videoUrl ? "aspect-video" : "aspect-[4/3]"}`}>
                <img src={hero.image.startsWith("assets/") ? `/${hero.image}` : hero.image} alt={hero.imageAlt ?? ""} className="h-full w-full object-cover" />
                {videoUrl && !playing && (
                  <button
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors group"
                    aria-label="Play video"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-deep/90 text-white shadow-lg backdrop-blur-sm group-hover:scale-105 transition-transform">
                      <Play size={22} className="ml-1" />
                    </div>
                  </button>
                )}
                {playing && videoUrl && (
                  <video src={videoUrl} autoPlay controls className="absolute inset-0 h-full w-full object-cover" />
                )}
              </div>
              {hero.stats && hero.stats.length > 0 && (
                <div className="hidden lg:grid grid-cols-2 gap-3 mt-4">
                  {hero.stats.slice(0, 4).map((s, i) => (
                    <div key={i} className="rounded-xl border bg-card shadow-soft px-4 py-3 text-center">
                      <div className="font-heading text-lg font-bold text-primary">{s.value}</div>
                      <div className="text-xs text-muted-foreground leading-snug">{s.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : hero.stats && hero.stats.length > 0 ? (
            <div className={`relative hidden lg:block ${hubMode ? "" : "w-80 shrink-0"}`}>
              {!hubMode && <div aria-hidden className="pointer-events-none absolute -top-6 -right-4">
                <motion.div
                  animate={{ y: shouldReduceMotion ? 0 : [0, -8, 0] }}
                  transition={{ repeat: shouldReduceMotion ? 0 : Infinity, duration: 5.5, ease: "easeInOut" }}
                  className="rounded-[22px] border bg-card shadow-soft p-3 w-14 h-14 flex items-center justify-center"
                >
                  <Tile k="gmail" size={36} className="!bg-transparent !p-0" />
                </motion.div>
              </div>}
              {!hubMode && <div aria-hidden className="pointer-events-none absolute -bottom-4 -left-6">
                <motion.div
                  animate={{ y: shouldReduceMotion ? 0 : [0, -6, 0] }}
                  transition={{ repeat: shouldReduceMotion ? 0 : Infinity, duration: 7, ease: "easeInOut", delay: 1.2 }}
                  className="rounded-[22px] border bg-card shadow-soft p-3 w-12 h-12 flex items-center justify-center"
                >
                  <Tile k="drive" size={30} className="!bg-transparent !p-0" />
                </motion.div>
              </div>}
              <div className="grid grid-cols-2 gap-4">
                {hero.stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 + i * 0.08, duration: 0.7, ease: EASE }}
                    className="rounded-[22px] border bg-card shadow-soft p-5 text-center"
                  >
                    <div className="font-heading text-2xl font-bold text-primary">{s.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {!hero.image && hero.videoRef && (
          <div className="mt-12 max-w-2xl">
            <div
              className="relative overflow-hidden rounded-2xl border bg-card aspect-video cursor-pointer"
              onClick={() => setPlaying(true)}
              role="button"
              aria-label="Play video"
            >
              <img src={hero.videoRef} alt="Service overview" className="h-full w-full object-cover" />
              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-deep text-white shadow-lg">
                    <Play size={22} className="ml-1" />
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// ─── TRUST BAR ───────────────────────────────────────────────────────────────
function TrustBar({ data, productContact = false }: { data: NonNullable<LandingPageData["trustBar"]>; productContact?: boolean }) {
  return (
    <div data-page-section="trust" className="border-b border-t bg-surface py-5">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
          {data.prefix && (
            <span className="shrink-0 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {data.prefix}
            </span>
          )}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-3">
            {data.badges.map((b, i) => (
              <TrustBadge key={i} badge={b} />
            ))}
          </div>
        </div>
        {productContact && (
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted-foreground sm:justify-start">
            <span>Google Workspace (Formerly G Suite)</span>
            <a className="hover:underline" href={PHONE_HREF}>{PHONE}</a>
            <a className="hover:underline" href="mailto:ansh@techbliss.in">ansh@techbliss.in</a>
          </div>
        )}
      </div>
    </div>
  );
}

function TrustBadge({ badge }: { badge: LrTrustBadge }) {
  const Icon = badge.icon ? resolveIcon(badge.icon) : Award;
  return (
    <span className="inline-flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-semibold text-ink hover:border-primary/50 hover:bg-primary/10 transition-colors">
      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/15">
        <Icon size={11} className="text-primary shrink-0" />
      </span>
      {badge.label}
    </span>
  );
}

// ─── STAT ROW ─────────────────────────────────────────────────────────────────
function AchievementsRow({ data, light = false }: { data: NonNullable<LandingPageData["achievements"]>; light?: boolean }) {
  return (
    <section data-page-section="achievements" className={`relative overflow-hidden py-14 ${light ? "border-b bg-surface" : "bg-deep"}`}>
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-20" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="mb-7 text-center">
          {data.eyebrow && <p className={`mb-2 text-sm font-semibold ${light ? "text-muted-foreground" : "text-white/75"}`}>{data.eyebrow}</p>}
          <h2 className={`font-heading text-2xl font-bold md:text-3xl ${light ? "text-ink" : "text-white"}`}>{data.title}</h2>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
          {data.items.map((s, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <div className="text-center">
                <div className="font-heading text-[clamp(32px,5vw,56px)] font-bold text-amber">{s.value}</div>
                <div className={`mt-2 text-sm font-medium ${light ? "text-muted-foreground" : "text-white/60"}`}>{s.label}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── INTRO ───────────────────────────────────────────────────────────────────
function IntroSection({ data }: { data: NonNullable<LandingPageData["intro"]> }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="mb-12">
          {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
          <SplitHeading rest={data.title} className="mt-3 max-w-3xl" />
          <p className="mt-5 max-w-2xl text-base text-muted-foreground leading-relaxed">{data.text}</p>
        </div>
        {data.cards && data.cards.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {data.cards.map((c, i) => {
              const accent = i % 4 === 0 ? "border-t-primary" : i % 4 === 1 ? "border-t-amber" : i % 4 === 2 ? "border-t-mint" : "border-t-violet";
              const iconVariant: "primary" | "amber" | "mint" = i % 3 === 1 ? "amber" : i % 3 === 2 ? "mint" : "primary";
              return (
                <Reveal key={i} delay={i * 0.07}>
                  <div className={`rounded-2xl border border-t-2 ${accent} bg-background p-6 h-full hover:shadow-soft transition-shadow`}>
                    <SectionIcon icon={c.icon} variant={iconVariant} />
                    <h3 className="mt-4 font-heading text-base font-semibold text-ink">{c.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

// ─── SERVICES ────────────────────────────────────────────────────────────────
function ServicesSection({ data, children, hubMode = false, cityMode = false }: { data: NonNullable<LandingPageData["services"]>; children?: React.ReactNode; hubMode?: boolean; cityMode?: boolean }) {
  if (hubMode || cityMode || data.layout === 'light') {
    const Container = hubMode ? "div" : "section";
    return (
      <Container data-page-section={hubMode ? undefined : "services"} className={hubMode ? undefined : SECTION_ALT}>
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            {(hubMode || cityMode) && data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
            <h2 className="font-heading text-[clamp(26px,3vw,40px)] font-bold text-ink leading-tight max-w-3xl mb-10">
              {data.title}
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item, i) => {
              const Icon = resolveIcon(item.icon);
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className={`flex gap-4 ${hubMode ? "h-full rounded-2xl border bg-background p-5" : ""}`}>
                    <span aria-hidden className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon size={18} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          {children}
        </div>
      </Container>
    );
  }

  return (
    <section className="relative overflow-hidden py-[clamp(64px,7vw,112px)] bg-deep">
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-15" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="mb-12">
          {data.eyebrow && <p className="mb-2 text-sm font-semibold text-white/75">{data.eyebrow}</p>}
          <h2 className="font-heading text-[clamp(28px,3.5vw,44px)] font-bold text-white leading-tight max-w-3xl">{data.title}</h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((item, i) => {
            const variant: "primary" | "amber" | "mint" = i % 3 === 1 ? "amber" : i % 3 === 2 ? "mint" : "primary";
            const bgMap = { primary: "bg-primary/20 text-primary-foreground", amber: "bg-amber/20 text-amber", mint: "bg-mint/20 text-mint" };
            const Icon = resolveIcon(item.icon);
            return (
              <Reveal key={i} delay={i * 0.06}>
                <div className="group rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/10 hover:border-white/20 transition-all h-full backdrop-blur-sm">
                  <span aria-hidden className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${bgMap[variant]}`}>
                    <Icon size={20} strokeWidth={1.8} />
                  </span>
                  <h3 className="mt-4 font-heading text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/60 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── PRICING ─────────────────────────────────────────────────────────────────
function PricingSection({ data, ctaKey, hubMode = false }: { data: NonNullable<LandingPageData["pricing"]>; ctaKey: string; hubMode?: boolean }) {
  const [billing, setBilling] = useState<"monthly" | "annual">("annual");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section data-page-section="pricing" className={hubMode ? HUB_SECTION_ALT : SECTION}>
      {!hubMode && <MeshBg tone="blue" />}
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        {/* header */}
        <div className="mb-10 text-center">
          {data.eyebrow && (
            <div className="flex justify-center">
              <Eyebrow>{data.eyebrow}</Eyebrow>
            </div>
          )}
          <SplitHeading rest={data.title} className="mt-3 mx-auto" />
          {data.text && (
            <Reveal>
              <p className="mt-5 max-w-2xl mx-auto text-base text-muted-foreground leading-relaxed">{data.text}</p>
            </Reveal>
          )}
          {/* billing toggle */}
          <Reveal>
            <div className="mt-8 flex justify-center">
              <div className="inline-flex rounded-full border border-border bg-background p-1 shadow-soft">
                {(["monthly", "annual"] as const).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBilling(b)}
                    aria-pressed={billing === b}
                    className="relative overflow-hidden rounded-full px-6 py-2 text-sm font-semibold"
                  >
                    {billing === b && (
                      <motion.div
                        layoutId="billing-pill"
                        className="absolute inset-0 rounded-full bg-primary"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <span className={`relative flex items-center gap-1.5 transition-colors ${billing === b ? "text-white" : "text-muted-foreground"}`}>
                      {b === "monthly" ? "Monthly" : "Annual"}
                      {b === "annual" && (
                        <span className="rounded-full bg-amber/20 px-1.5 py-px text-[10px] font-bold text-amber leading-none">
                          Save 15%
                        </span>
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* cards */}
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {data.plans.map((plan, i) => {
            const featured = !!plan.featured;
            const displayPrice = billing === "monthly" && plan.priceMonthly ? plan.priceMonthly : plan.price;
            const displayPeriod = billing === "monthly" && plan.priceMonthly ? "user/mo" : plan.period;
            return (
              <Reveal key={i} delay={i * 0.07}>
                <motion.div
                  {...(!shouldReduceMotion && { whileHover: { y: -6 } })}
                  transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  className={`relative flex flex-col rounded-2xl p-6 h-full ${
                    featured
                      ? "border-2 border-primary bg-primary/[0.04] shadow-glow"
                      : "border bg-background shadow-soft"
                  }`}
                >
                  {featured && plan.featuredLabel && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-white whitespace-nowrap shadow-glow">
                      {plan.featuredLabel}
                    </span>
                  )}
                  <div className={`font-heading text-lg font-bold ${featured ? "text-primary" : "text-ink"}`}>
                    {plan.name}
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${plan.name}-${billing}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      {...(!shouldReduceMotion && { exit: { opacity: 0, y: -10 } })}
                      transition={{ duration: 0.2, ease: EASE }}
                      className={`mt-3 font-heading text-3xl font-bold ${featured ? "text-primary" : "text-ink"}`}
                    >
                      {displayPrice}
                      {displayPeriod && (
                        <span className="text-sm font-normal text-muted-foreground"> / {displayPeriod}</span>
                      )}
                    </motion.div>
                  </AnimatePresence>
                  {billing === "annual" && plan.priceMonthly && (
                    <p className="mt-1 text-xs font-semibold text-mint">Save 15% vs monthly</p>
                  )}
                  {plan.desc && (
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{plan.desc}</p>
                  )}
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex gap-2 text-sm text-ink">
                        <Check size={15} className="mt-0.5 shrink-0 text-primary" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => openLead(`${ctaKey} - ${plan.name}`)}
                    className={`mt-6 w-full rounded-full py-2.5 text-sm font-semibold transition-all ${
                      featured
                        ? "bg-primary text-white shadow-glow hover:opacity-90"
                        : "bg-primary/[0.08] text-primary hover:bg-primary/[0.14]"
                    }`}
                  >
                    {plan.cta.text}
                  </button>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── TOOLS ───────────────────────────────────────────────────────────────────
function ToolsSection({ data, hubMode = false }: { data: NonNullable<LandingPageData["tools"]>; hubMode?: boolean }) {
  return (
    <section className={hubMode ? undefined : SECTION_ALT}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 text-center">
          {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
          <SplitHeading rest={data.title} className="mx-auto" />
        </div>
        <div className="flex flex-wrap justify-center gap-4">
          {data.items.map((t, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="glass flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium text-ink border border-border hover:border-primary/40 transition-colors">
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

// ─── WHY CHOOSE ───────────────────────────────────────────────────────────────
function WhyChooseSection({ data, ctaKey, hubMode = false }: { data: NonNullable<LandingPageData["whyChoose"]>; ctaKey: string; hubMode?: boolean }) {
  return (
    <section data-page-section="why-choose" className={hubMode ? HUB_SECTION_ALT : SECTION}>
      {!hubMode && <MeshBg tone="mix" />}
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start">
          <div>
            {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
            <SplitHeading rest={data.title} className="mt-3 max-w-xl" />
            {data.text && <p className="mt-5 max-w-lg text-base text-muted-foreground leading-relaxed">{data.text}</p>}
            {data.cta && (
              <Reveal>
                <Magnetic onClick={() => openLead(`${ctaKey} - Why Choose`)} className="mt-8">
                  {data.cta.text} <ArrowRight size={15} />
                </Magnetic>
              </Reveal>
            )}
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {data.items.map((item, i) => {
              const accent = i % 3 === 0 ? "border-t-primary" : i % 3 === 1 ? "border-t-amber" : "border-t-mint";
              const variant: "primary" | "amber" | "mint" = i % 3 === 0 ? "primary" : i % 3 === 1 ? "amber" : "mint";
              return (
                <Reveal key={i} delay={i * 0.05}>
                  <div className={`rounded-2xl border border-t-2 ${accent} bg-background p-5 hover:shadow-soft transition-shadow`}>
                    <SectionIcon icon={item.icon} variant={variant} />
                    <h3 className="mt-3 font-heading text-sm font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS (scroll-driven active step) ─────────────────────────────────────
function ProcessStep({ step, index, isActive }: { step: LrProcessStep; index: number; isActive: boolean }) {
  const shouldReduceMotion = useReducedMotion();
  return (
    <motion.div
      {...(!shouldReduceMotion && { animate: { opacity: isActive ? 1 : 0.45, x: isActive ? 0 : -6 } })}
      transition={{ duration: 0.4, ease: EASE }}
      className="flex gap-5"
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          {...(!shouldReduceMotion && { animate: {
            background: isActive ? "linear-gradient(135deg, var(--primary), var(--deep))" : "var(--muted)",
            color: isActive ? "white" : "var(--muted-foreground)",
            boxShadow: isActive ? "0 0 0 4px color-mix(in oklab, var(--primary) 20%, transparent)" : "none",
          }})}
          transition={{ duration: 0.4 }}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-heading text-sm font-bold"
          style={{ background: "var(--muted)", color: "var(--muted-foreground)" }}
        >
          {String(index + 1).padStart(2, "0")}
        </motion.div>
        <div className="mt-2 w-px flex-1 bg-border min-h-[2.5rem]" />
      </div>
      <div className="pb-10">
        <h3 className="font-heading text-base font-semibold text-ink">{step.title}</h3>
        <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
      </div>
    </motion.div>
  );
}

function ProcessSection({ data, hubMode = false }: { data: NonNullable<LandingPageData["process"]>; hubMode?: boolean }) {
  const [activeStep, setActiveStep] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    stepRefs.current.forEach((el, i) => {
      if (!el) return;
      const obs = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) setActiveStep(i); }, { threshold: 0.6 });
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section data-page-section="process" className={hubMode ? HUB_SECTION_ALT : SECTION_ALT}>
      {!hubMode && <MeshBg tone="mix" />}
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-14 items-start">
          <div>
            {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
            <SplitHeading rest={data.title} className="mt-3 max-w-xl" />
          </div>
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

// ─── LOCAL CITY ───────────────────────────────────────────────────────────────
function LocalCitySection({ data, ctaKey, children }: { data: NonNullable<LandingPageData["localCity"]>; ctaKey: string; children?: React.ReactNode }) {
  return (
    <section data-page-section="local-city" className="relative overflow-hidden py-[clamp(64px,7vw,112px)]">
      <MeshBg tone="mix" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-primary text-sm font-semibold mb-4">
              <MapPin size={15} />
              {data.cityName}
            </div>
            <h2 className="font-heading text-[clamp(28px,3.5vw,44px)] font-bold text-ink leading-tight">
              {data.headline}
            </h2>
            {data.subtext && <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">{data.subtext}</p>}
            {data.coverageAreas && data.coverageAreas.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {data.coverageAreas.map((area, i) => (
                  <span key={i} className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                    {area}
                  </span>
                ))}
              </div>
            )}
            {data.cta && (
              <Reveal delay={0.1}>
                <Magnetic onClick={() => openLead(`${ctaKey} - Local ${data.cityName}`)} className="mt-8">
                  {data.cta.text} <ArrowRight size={15} />
                </Magnetic>
              </Reveal>
            )}
          </div>
          {data.stats && data.stats.length > 0 && (
            <div className="grid grid-cols-2 gap-4 w-64 shrink-0">
              {data.stats.map((s, i) => (
                <Reveal key={i} delay={i * 0.08}>
                  <div className="glass rounded-2xl p-5 text-center border border-border">
                    <div className="font-heading text-2xl font-bold text-primary">{s.value}</div>
                    <div className="mt-1 text-xs text-muted-foreground leading-snug">{s.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}

// ─── INDUSTRIES ───────────────────────────────────────────────────────────────
function IndustriesSection({ data, hubMode = false }: { data: NonNullable<LandingPageData["industries"]>; hubMode?: boolean }) {
  return (
    <section className={hubMode ? undefined : SECTION_ALT}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-10 text-center">
          {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
          <SplitHeading rest={data.title} className="mx-auto" />
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {data.items.map((item, i) => (
            <Reveal key={i} delay={i * 0.04}>
              <div className="rounded-full border bg-background px-5 py-2.5 text-sm font-medium text-ink hover:border-primary/50 hover:text-primary transition-colors cursor-default">
                {item.text}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS (editorial — not card-grid) ─────────────────────────────────
function TestimonialsSection({ data, hubMode = false }: { data: NonNullable<LandingPageData["testimonials"]>; hubMode?: boolean }) {
  return (
    <section data-page-section="testimonials" className={hubMode ? HUB_SECTION_ALT : SECTION}>
      {!hubMode && <MeshBg tone="mix" />}
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="mb-12">
          {data.eyebrow && <Eyebrow>{data.eyebrow}</Eyebrow>}
          <SplitHeading rest={data.title} className="mt-3 max-w-2xl" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <blockquote className="relative rounded-2xl border bg-surface p-6 h-full flex flex-col">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars ?? 5 }).map((_, j) => (
                    <Star key={j} size={13} className="text-amber fill-amber" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.quote}"</p>
                <footer className="mt-5 pt-4 border-t flex items-start gap-3">
                  {/* Avatar initial */}
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-heading text-sm font-bold text-primary">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-heading text-sm font-semibold text-ink">{t.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {t.role}{t.company ? `, ${t.company}` : ""}{t.city ? ` · ${t.city}` : ""}
                    </div>
                  </div>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FAQ (AnimatePresence accordion) ─────────────────────────────────────────
function FaqSection({ data, hubMode = false }: { data: NonNullable<LandingPageData["faqs"]>; hubMode?: boolean }) {
  return (
    <section data-page-section="faqs" className={hubMode ? HUB_SECTION_ALT : SECTION_ALT}>
      {!hubMode && <MeshBg tone="mix" />}
      <div className="relative z-10 mx-auto max-w-4xl px-5">
        {data.title && (
          <Reveal>
            <h2 className={`font-heading font-bold text-ink text-center ${hubMode ? "mb-8 text-[clamp(24px,3vw,36px)]" : "mb-10 text-[clamp(28px,3.5vw,44px)]"}`}>
              {data.title}
            </h2>
          </Reveal>
        )}
        <div className="space-y-3">
          {data.items.map((faq, i) => (
            <Reveal key={i} delay={i * 0.03}>
              <details className="group rounded-2xl border bg-background open:shadow-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left font-heading text-sm font-semibold text-ink hover:bg-surface/50 focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <Plus aria-hidden="true" size={16} className="shrink-0 text-primary group-open:hidden" />
                  <Minus aria-hidden="true" size={16} className="hidden shrink-0 text-primary group-open:block" />
                </summary>
                <p className="border-t px-6 pb-5 pt-4 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MID CTA ─────────────────────────────────────────────────────────────────
function MidCtaSection({ data, ctaKey }: { data: NonNullable<LandingPageData["midCta"]>; ctaKey: string }) {
  const cta = data.cta ?? data.primaryCta;
  if (!cta) return null;
  return (
    <section className="relative overflow-hidden py-[clamp(72px,7vw,110px)] bg-primary">
      <MeshBg tone="blue" />
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-15" />
      <div aria-hidden className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-white/[0.05] blur-[80px]" />
      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 mb-5">
            <Zap size={11} className="text-amber" /> Get Started Today
          </span>
        </Reveal>
        <Reveal delay={0.06}>
          <h2 className="font-heading text-[clamp(26px,3.5vw,44px)] font-extrabold text-white leading-tight">{data.title}</h2>
        </Reveal>
        {data.text && (
          <Reveal delay={0.11}>
            <p className="mt-4 text-base text-white/70 leading-relaxed max-w-2xl mx-auto">{data.text}</p>
          </Reveal>
        )}
        <Reveal delay={0.16}>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Magnetic variant="amber" onClick={() => openLead(`${ctaKey} - Mid CTA`)}>
              {cta.text} <ArrowRight size={15} />
            </Magnetic>
            <a href={PHONE_HREF} className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10 transition-colors">
              <Phone size={14} /> {PHONE}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────
function FinalCtaSection({ data, ctaKey }: { data: NonNullable<LandingPageData["finalCta"]>; ctaKey: string }) {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-[clamp(80px,8vw,120px)] bg-primary text-white">
      <MeshBg tone="blue" />
      <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-15" />
      <div aria-hidden className="pointer-events-none absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-white/[0.06] blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 right-0 h-64 w-64 rounded-full bg-amber/[0.08] blur-[70px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-5">
        <div className="grid lg:grid-cols-[1fr_460px] gap-14 items-center">

          {/* Left: headline + trust bullets */}
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/80 mb-6">
                <Zap size={11} className="text-amber" /> Start Today — Free Setup
              </span>
            </Reveal>
            <Reveal delay={0.07}>
              <h2 className="font-heading text-[clamp(28px,4vw,52px)] font-extrabold text-white leading-[1.1]">{data.title}</h2>
            </Reveal>
            {data.text && (
              <Reveal delay={0.12}>
                <p className="mt-5 text-base text-white/70 leading-[1.75]">{data.text}</p>
              </Reveal>
            )}
            <Reveal delay={0.16}>
              <ul className="mt-7 space-y-3.5">
                {["Free setup & onboarding", "Same-day response guarantee", "Dedicated account manager", "24/7 support included"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber/25">
                      <Check size={11} className="text-amber" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Right: contact form card */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-white/15 bg-white/[0.09] backdrop-blur-sm p-8">
              <p className="font-heading text-lg font-bold text-white mb-1.5">{data.primaryCta.text}</p>
              <p className="text-xs text-white/50 mb-6">Free consultation · No commitment</p>
              <div className="flex flex-col gap-3.5">
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber/60 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  aria-label="Phone Number"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber/60 transition-colors"
                />
                <Magnetic
                  variant="amber"
                  onClick={() => openLead(`${ctaKey} - Final CTA`)}
                  className="w-full justify-center"
                >
                  Get Free Quote <ArrowRight size={15} />
                </Magnetic>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a href={PHONE_HREF} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 px-3 py-3 text-xs font-medium text-white hover:bg-white/10 transition-colors">
                  <Phone size={12} /> Call Now
                </a>
                <a href={WHATSAPP_HREF} className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#25D366]/30 bg-[#25D366]/15 px-3 py-3 text-xs font-medium text-[#25D366] hover:bg-[#25D366]/25 transition-colors">
                  <MessageCircle size={12} /> WhatsApp
                </a>
              </div>
              {data.secondaryCta && (
                <a href={data.secondaryCta.href} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-xs font-medium text-white/80 hover:bg-white/10 transition-colors">
                  {data.secondaryCta.text}
                </a>
              )}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

// ─── RELATED LINKS ────────────────────────────────────────────────────────────
function RelatedSection({ data, currentCity }: { data: NonNullable<LandingPageData["related"]>; currentCity?: string }) {
  const related = currentCity
    ? data.items.filter((item) => !/^\/(?:google-workspace\/)?google-workspace-reseller-[a-z-]+$/.test(item.href))
    : data.items;
  return (
    <section data-page-section="related" className="border-t bg-muted/20 py-14">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          {currentCity && <p className="mb-2 text-sm font-semibold text-muted-foreground">Related Services</p>}
          <h2 className="mb-6 font-heading text-xl font-bold text-ink">{data.title}</h2>
          <div className="flex flex-wrap gap-3">
            {related.map((item, i) => (
              <Link
                key={i}
                to={item.href.replace(/\.html$/, "").replace(/^\.\.\//, "/")}
                className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-primary hover:text-white hover:border-primary"
              >
                {item.text} <ArrowRight size={13} />
              </Link>
            ))}
          </div>
          {currentCity && (
            <div data-city-directory role="region" aria-label={data.title} tabIndex={0} className="mt-5 max-h-52 overflow-y-auto rounded-xl border bg-background p-4 focus-visible:outline-primary">
              <ul className="grid grid-cols-2 gap-x-5 gap-y-2 sm:grid-cols-3 lg:grid-cols-5">
                {workspaceResellerDirectory.filter(({ href }) => href !== currentCity).map(({ href, text }) => (
                  <li key={href}><a className="text-sm text-ink hover:text-primary hover:underline focus-visible:outline-primary" href={href}>{text}</a></li>
                ))}
              </ul>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}

// ─── SERVICE HUB SECTION ──────────────────────────────────────────────────────
const HUB_BENEFIT_ICONS = [Shield, Zap, Users, Clock, Globe, Award, Check, Star];
type TileKey = keyof typeof TILES;
const HUB_PRODUCTS: Array<{ k: TileKey; label: string }> = [
  { k: "gmail",    label: "Gmail" },
  { k: "drive",    label: "Drive" },
  { k: "meet",     label: "Meet" },
  { k: "calendar", label: "Calendar" },
  { k: "docs",     label: "Docs" },
  { k: "sheets",   label: "Sheets" },
];

function HubVideoSection({ data }: { data: { url: string; posterUrl?: string; caption?: string } }) {
  const [playing, setPlaying] = useState(false);
  const videoUrl = data.url.trim();
  return (
    <section id="hub-video" data-page-section="service-video" className={HUB_SECTION_ALT}>
      <div className="mx-auto max-w-4xl px-5">
        <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mb-6 text-center">See How It Works</h2>
        <div className="relative overflow-hidden rounded-2xl border bg-surface aspect-video shadow-soft">
          {playing && videoUrl ? (
            <iframe
              src={`${videoUrl}${videoUrl.includes("?") ? "&" : "?"}autoplay=1`}
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              title="Service overview video"
            />
          ) : (
            <>
              {data.posterUrl && (
                <img src={data.posterUrl} alt="" className="absolute inset-0 h-full w-full object-cover" />
              )}
              {videoUrl && (
                <button
                  onClick={() => setPlaying(true)}
                  className="absolute inset-0 flex items-center justify-center group"
                  aria-label="Play service overview video"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-deep/90 text-white shadow-lg group-hover:scale-105 transition-transform">
                    <Play size={22} className="ml-1" />
                  </span>
                </button>
              )}
            </>
          )}
        </div>
        {data.caption && (
          <p className="mt-3 text-center text-sm text-muted-foreground">{data.caption}</p>
        )}
      </div>
    </section>
  );
}

function HubCityDirectory({ data }: { data: LrCityDirectory }) {
  return (
    <section data-page-section="city-directory" className={HUB_SECTION_ALT}>
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mb-3">{data.title}</h2>
        {data.description && <p className="text-muted-foreground mb-8 max-w-2xl">{data.description}</p>}
        <div className="flex flex-wrap gap-3">
          {data.items.map((item, i) => (
            <Link
              key={i}
              to={item.href}
              className="inline-flex items-center gap-1.5 rounded-full border bg-background px-4 py-2 text-sm font-medium text-ink hover:bg-primary hover:text-white hover:border-primary transition-colors"
            >
              <MapPin size={12} /> {item.text} <ArrowRight size={13} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkspaceHubHero({ data, ctaKey }: { data: NonNullable<LandingPageData["serviceHub"]>; ctaKey: string }) {
  return (
      <section data-page-section="hero" className="relative overflow-hidden bg-surface min-h-[85vh] flex items-center py-[clamp(80px,8vw,128px)]">
        <MeshBg tone="mix" />
        <div aria-hidden className="pointer-events-none absolute inset-0 dot-grid opacity-15" />

        <div className="relative z-10 mx-auto max-w-7xl px-5 w-full">
          <div className="grid lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px] gap-14 items-center">

            {/* LEFT — headline · overview · trust chips · CTAs */}
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/[0.07] px-4 py-1.5 text-sm font-semibold text-primary mb-6">
                  <Zap size={12} className="text-amber" />
                  TechBliss Solutions — Authorised Google Partner
                </span>
              </Reveal>

              <Reveal delay={0.06}>
                <h1 className="font-heading text-[clamp(32px,4.2vw,58px)] font-extrabold text-ink leading-[1.08] tracking-tight [overflow-wrap:anywhere]">
                  {data.h1}
                </h1>
              </Reveal>

              <Reveal delay={0.12}>
                <p className="mt-5 max-w-lg text-[17px] text-muted-foreground leading-[1.75]">
                  {data.overviewShort ?? data.overview}
                </p>
                {(data.overviewShort || data.additionalInfo) && (
                  <details className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
                    <summary className="cursor-pointer font-semibold text-primary">Service overview</summary>
                    {data.overviewShort && <p className="mt-2">{data.overview}</p>}
                    {data.additionalInfo && <p className="mt-2">{data.additionalInfo}</p>}
                  </details>
                )}
              </Reveal>

              {/* Trust chips — values from FACTS */}
              <Reveal delay={0.16}>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {[
                    { icon: Shield, label: "Google Authorised" },
                    { icon: Clock,  label: "Setup in 24 hrs" },
                    { icon: Users,  label: `${FACTS.businessesServed} Businesses` },
                    { icon: Award,  label: FACTS.experienceLabel },
                  ].map(({ icon: Icon, label }) => (
                    <span key={label} className="inline-flex items-center gap-1.5 rounded-full border bg-surface px-3 py-1.5 text-xs font-medium text-muted-foreground">
                      <Icon size={11} className="text-amber" /> {label}
                    </span>
                  ))}
                </div>
              </Reveal>

              {/* CTAs */}
              <Reveal delay={0.21}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Magnetic
                    variant="primary"
                    onClick={() => openLead(ctaKey)}
                  >
                    Get a Free Quote <ArrowRight size={15} />
                  </Magnetic>
                  <a href={WHATSAPP_HREF} className="inline-flex items-center gap-2 rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.06] px-5 py-3 text-sm font-medium text-[#1a9e4a] hover:bg-[#25D366]/[0.12] transition-colors">
                    <MessageCircle size={15} /> WhatsApp
                  </a>
                  {data.serviceVideo && !data.serviceVideo.url.includes("TODO") && (
                    <a href="#hub-video" className="inline-flex items-center gap-2 rounded-xl border border-border px-5 py-3 text-sm font-medium text-muted-foreground hover:text-ink transition-colors">
                      <Play size={14} /> Watch how it works
                    </a>
                  )}
                </div>
              </Reveal>
            </div>

            {/* RIGHT — poster image or product showcase */}
            <Reveal delay={0.26} className="hidden lg:flex flex-col gap-4">

              {data.image ? (
                <div className={`relative overflow-hidden rounded-2xl shadow-soft border ${data.videoUrl ? "aspect-video" : "aspect-[4/3]"}`}>
                  <img src={data.image} alt={data.imageAlt ?? ""} className="h-full w-full object-cover" loading="lazy" />
                </div>
              ) : (
                <div className="rounded-2xl border bg-background shadow-soft p-5">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 ring-1 ring-primary/20">
                        <Zap size={16} className="text-primary" strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-ink leading-none">Google Workspace</p>
                        <p className="text-[11px] text-muted-foreground mt-0.5">Business Suite</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold bg-amber/15 text-amber-700 border border-amber/25 px-2.5 py-1 rounded-full tracking-wide">
                      PARTNER
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {HUB_PRODUCTS.map(({ k, label }) => (
                      <div
                        key={k}
                        className="flex flex-col items-center gap-1.5 rounded-xl bg-surface hover:bg-primary/5 border border-transparent hover:border-primary/15 transition-all p-3 cursor-default"
                      >
                        <Tile k={k} size={40} />
                        <span className="text-[10px] text-muted-foreground font-medium leading-none">{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-primary/[0.06] border border-primary/15 px-4 py-2.5">
                    <Check size={13} className="text-primary shrink-0" />
                    <span className="text-[11px] text-ink/65">All apps · Custom domain · 24/7 support · Migration</span>
                  </div>
                </div>
              )}

              {/* Stat cards — values from FACTS */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { v: FACTS.businessesServed, l: "Businesses" },
                  { v: `${FACTS.experienceYears}+`, l: "Years Exp." },
                  { v: FACTS.rating, l: "Rating" },
                ].map(s => (
                  <div key={s.l} className="rounded-2xl border bg-surface shadow-soft p-4 text-center">
                    <p className="font-heading text-[22px] font-extrabold text-primary leading-none">{s.v}</p>
                    <p className="mt-1.5 text-[10px] text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>

              <p className="text-center text-xs text-muted-foreground/60">
                Trusted by businesses across India
              </p>
            </Reveal>

          </div>
        </div>
      </section>
  );
}

function ServiceHubSection({ data, ctaKey, pricingContent, children }: {
  data: LandingPageData;
  ctaKey: string;
  pricingContent?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const { serviceHub, hero, intro, serviceDetails, services, pricing, pricingLink, achievements, tools,
    industries, midCta, related } = data;
  const trust = serviceHub?.trustStrip ?? data.trustBar;
  const comparisonTable = serviceHub?.comparisonTable ?? serviceDetails?.comparisonTable;
  const keyBenefits = serviceHub?.keyBenefits;
  const keyFeatures = serviceHub?.keyFeatures ?? serviceDetails?.keyFeatures;
  const video = serviceHub?.serviceVideo;
  const whyChoose = serviceHub?.whyChoose ?? data.whyChoose;
  const process = serviceHub?.process ?? data.process;
  const cityDirectory = serviceHub?.cityDirectory ?? data.cityDirectory;
  const testimonials = serviceHub?.testimonials ?? data.testimonials;
  const faqs = serviceHub?.faqs ? { title: "Frequently Asked Questions", items: serviceHub.faqs } : data.faqs;
  const finalCta = data.finalCta ?? data.cta;
  const fullPricing = serviceHub ? { href: "/google-workspace/pricing", text: "View Full Pricing" } : pricingLink;

  return (
    <>
      {serviceHub ? <WorkspaceHubHero data={serviceHub} ctaKey={ctaKey} /> : hero && (
        <Hero hero={hero} ctaKey={ctaKey} hubMode>
          {(serviceDetails?.overview || serviceDetails?.additionalInfo || intro) && (
            <details className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              <summary className="cursor-pointer font-semibold text-primary">{intro?.title ?? "Service overview"}</summary>
              {serviceDetails?.overview && <p className="mt-2">{serviceDetails.overview}</p>}
              {serviceDetails?.additionalInfo && <p className="mt-2">{serviceDetails.additionalInfo}</p>}
              {intro && <>
                {intro.eyebrow && <h2 className="mt-2 font-semibold text-ink">{intro.eyebrow}</h2>}
                <p className="mt-2">{intro.text}</p>
                {intro.cards?.length ? <dl className="mt-3 space-y-2">
                  {intro.cards.map((card) => <div key={card.title}><dt className="font-semibold text-ink">{card.title}</dt><dd>{card.text}</dd></div>)}
                </dl> : null}
              </>}
            </details>
          )}
        </Hero>
      )}

      {trust && <TrustBar data={trust} />}
      {achievements && <AchievementsRow data={achievements} light />}

      {pricing && <PricingSection data={pricing} ctaKey={ctaKey} hubMode />}
      {pricingContent && <section data-page-section="pricing" className="bg-surface">{pricingContent}</section>}
      {comparisonTable && (
          <section data-page-section="plan-comparison" className={HUB_SECTION_ALT}>
            <div className="mx-auto max-w-7xl px-5">
              {serviceHub && <Eyebrow>Pricing</Eyebrow>}
              <h2 className="mb-5 mt-3 font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink">{serviceHub ? "Google Workspace Plans & Pricing" : "Compare options"}</h2>
              {serviceHub && <p className="text-muted-foreground mb-8 max-w-2xl">Flexible plans for every business size — from solo founders to enterprise teams. All prices in INR, billed annually.</p>}
              <div className="overflow-x-auto rounded-2xl border border-primary/15 shadow-soft" tabIndex={0} role="region" aria-label={serviceHub ? "Google Workspace Plans & Pricing" : "Compare options"}>
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-deep text-white">
                        {comparisonTable.headers.map((h, i) => (
                          <th key={i} scope="col" className={`px-5 py-4 text-left font-heading font-semibold whitespace-nowrap ${serviceHub && i === 1 ? "text-amber" : ""}`}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonTable.rows.map(([label, ...cells], ri) => {
                        const isPopular = serviceHub && ri === 1;
                        return (
                          <tr key={ri} className={`border-b last:border-b-0 transition-colors ${isPopular ? "bg-primary/5 hover:bg-primary/10" : ri % 2 === 0 ? "bg-background hover:bg-primary/5" : "bg-surface/40 hover:bg-primary/5"}`}>
                            <th scope="row" className="px-5 py-4 text-left font-semibold text-ink">
                                {isPopular ? (
                                  <span className="flex items-center gap-2">
                                    {label}
                                    <span className="inline-flex items-center rounded-full bg-amber/15 px-2 py-0.5 text-[10px] font-bold text-amber uppercase tracking-wide">Popular</span>
                                  </span>
                                ) : label}
                            </th>
                            {cells.map((cell, ci) => (
                              <td key={ci} className={`px-5 py-4 ${serviceHub && ci === 0 ? "font-bold text-primary text-base" : "text-ink"}`}>{cell}</td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              {serviceHub && <p className="mt-3 text-xs text-muted-foreground">* Prices shown are indicative annual billing rates (ex-GST). Contact us for exact reseller pricing and volume discounts.{serviceHub.comparisonLastUpdated ? ` Last updated: ${serviceHub.comparisonLastUpdated}.` : ""}</p>}
              {serviceDetails?.lastUpdated && <p className="mt-3 text-xs text-muted-foreground">Last updated: {serviceDetails.lastUpdated}</p>}
            </div>
          </section>
      )}
      {fullPricing && (
          <div data-page-section="pricing-link" className="bg-primary/[0.04] border-b border-primary/10 py-6">
            <div className="mx-auto max-w-7xl px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="font-heading font-semibold text-ink text-sm">Want the full plan comparison?</p>
                <p className="text-xs text-muted-foreground mt-0.5">Every feature, storage limit, and admin control across all plans.</p>
              </div>
              <Link to={fullPricing.href} className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary/90 transition-colors whitespace-nowrap shrink-0">
                {fullPricing.text} <ArrowRight size={14} />
              </Link>
            </div>
          </div>
      )}

      {services || keyBenefits?.length || keyFeatures?.length || children || tools || industries ? (
        <section data-page-section="benefits" className={`${HUB_SECTION} space-y-12`}>
          {services && <ServicesSection data={services} hubMode />}
          {(keyBenefits?.length || keyFeatures?.length) ? (
          <div className="relative z-10 mx-auto max-w-7xl px-5">
            {keyBenefits?.length ? (
              <div className="mb-14">
                <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mb-8">Why This Service Works</h2>
                <div className="grid gap-5 grid-cols-[repeat(auto-fill,minmax(280px,1fr))]">
                  {keyBenefits.map((b, i) => {
                    const BIcon = HUB_BENEFIT_ICONS[i % HUB_BENEFIT_ICONS.length] ?? Zap;
                    const accent = i % 3 === 0 ? "bg-primary/10 text-primary" : i % 3 === 1 ? "bg-amber/10 text-amber" : "bg-mint/10 text-mint";
                    return (
                      <div key={i} className="flex gap-4 rounded-2xl border bg-background p-5 hover:shadow-soft transition-shadow">
                        <span aria-hidden className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}>
                          <BIcon size={18} strokeWidth={1.8} />
                        </span>
                        <p className="text-sm text-ink leading-relaxed mt-0.5">{b}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
            {keyFeatures?.length ? (
              <div>
                <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink mb-8">What's Included</h2>
                <div className="grid gap-5 grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))]">
                  {keyFeatures.map((f, i) => (
                    <div key={i} className="flex gap-3 rounded-xl border bg-surface p-4">
                      <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                      <span className="text-sm text-ink leading-relaxed">{f}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
          ) : null}
          {children}
          {tools && <ToolsSection data={tools} hubMode />}
          {industries && <IndustriesSection data={industries} hubMode />}
        </section>
      ) : null}
      {video?.url.trim() && !video.url.includes("TODO") && video.posterUrl && <HubVideoSection data={video} />}
      {whyChoose && <WhyChooseSection data={whyChoose} ctaKey={ctaKey} hubMode />}
      {process && <ProcessSection data={process} hubMode />}
      {serviceHub && <BrandVideo hubMode />}
      {cityDirectory && <HubCityDirectory data={cityDirectory} />}
      {testimonials && <TestimonialsSection data={testimonials} hubMode />}
      {serviceHub?.proofLink && (
        <section data-page-section="testimonials" className={HUB_SECTION_ALT}>
          <div className="mx-auto max-w-7xl px-5">
            <h2 className="font-heading text-[clamp(24px,3vw,36px)] font-bold text-ink">Google Workspace customer stories</h2>
            <Link to={serviceHub.proofLink.href} className="mt-4 inline-flex items-center gap-2 font-semibold text-primary underline underline-offset-4">
              {serviceHub.proofLink.text} <ArrowRight size={14} aria-hidden />
            </Link>
          </div>
        </section>
      )}
      {faqs?.items.length ? <FaqSection data={faqs} hubMode /> : null}
      <FinalCta copy={finalCta} offer={midCta} source={`${ctaKey} - Final CTA`} />
      {related && <RelatedSection data={related} />}
    </>
  );
}

function WorkspaceResellerCity({ data, hero, ctaKey, canonicalPath }: {
  data: LandingPageData;
  hero: NonNullable<LandingPageData["hero"]>;
  ctaKey: string;
  canonicalPath: string;
}) {
  const pilot = canonicalPath === "/google-workspace/google-workspace-reseller-bangalore";
  const reference = gwResellerBangaloreData;
  const { intro, industries, tools, services, whyChoose, process, testimonials, faqs, related } = data;
  const trust = data.trustBar ?? reference.trustBar;
  const local = data.localCity ?? (pilot ? reference.localCity : undefined);
  const cityName = workspaceResellerDirectory.find((city) => city.href === canonicalPath)?.text;
  const city = local ?? (cityName && intro ? { cityName, headline: intro.title, subtext: intro.text } : undefined);
  const finalCta = data.finalCta ?? data.cta;

  return (
    <>
      <Hero
        hero={{
          ...hero,
          titleHtml: hero.titleHtml.replace(/<\/?span\b[^>]*>/gi, ""),
          image: "/gws-hub-poster.jpg",
          imageAlt: "Google Workspace app cluster with Gmail, Drive, Meet, Docs and Sheets",
          stats: [],
        }}
        ctaKey={ctaKey}
      />
      {trust && <TrustBar data={trust} productContact />}
      {city && (
        <LocalCitySection data={city} ctaKey={ctaKey}>
          {intro && (
            <details className="mt-6 max-w-3xl rounded-xl border bg-background px-4 py-3">
              <summary className="cursor-pointer font-heading font-semibold text-ink">{local ? intro.title : intro.eyebrow ?? intro.title}</summary>
              {local && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{intro.text}</p>}
              {intro.cards && <dl className="mt-3 space-y-2 text-sm text-muted-foreground">
                {intro.cards.map((card) => <div key={card.title}><dt className="font-semibold text-ink">{card.title}</dt><dd>{card.text}</dd></div>)}
              </dl>}
            </details>
          )}
          {industries && (
            <details className="mt-3 max-w-3xl rounded-xl border bg-background px-4 py-3">
              <summary className="cursor-pointer font-heading font-semibold text-ink">{industries.title}</summary>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                {industries.items.map((item) => <li className="rounded-full bg-surface px-3 py-1" key={item.text}>{item.text}</li>)}
              </ul>
            </details>
          )}
        </LocalCitySection>
      )}
      <PricingSection data={workspaceResellerPricing} ctaKey={ctaKey} />
      {services && (
        <ServicesSection data={{ ...services, layout: "light" }}>
          {tools && (
            <details className="mt-6 rounded-xl border bg-background px-4 py-3">
              <summary className="cursor-pointer font-heading font-semibold text-ink">{tools.title}</summary>
              <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                {tools.items.map((item) => <li className="rounded-full bg-surface px-3 py-1" key={item.text}>{item.text}</li>)}
              </ul>
            </details>
          )}
        </ServicesSection>
      )}
      {whyChoose && <WhyChooseSection data={whyChoose} ctaKey={ctaKey} />}
      {process && <ProcessSection data={process} />}
      {testimonials && <TestimonialsSection data={testimonials} />}
      {faqs && <FaqSection data={faqs} />}
      <FinalCta {...(finalCta && { copy: finalCta, source: `${ctaKey} - Final CTA` })} />
      {related && <RelatedSection data={related} currentCity={canonicalPath} />}
    </>
  );
}

// ─── MAIN EXPORT ──────────────────────────────────────────────────────────────
export function LandingPage({ data, ctaKey, pricingContent, children }: {
  data: LandingPageData;
  ctaKey: string;
  pricingContent?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const {
    hero, trustBar, intro, services, pricing, achievements, tools,
    whyChoose, process, localCity, industries, testimonials, faqs,
    midCta, related, serviceHub, variant,
  } = data;
  const finalCta = data.finalCta ?? data.cta;
  const canonicalPath = new URL(data.meta.canonical, "https://techbliss.in").pathname;
  const workspaceCity = variant === "city" && workspaceResellerPaths.has(canonicalPath);
  const cityName = data.breadcrumbs.at(-1)?.label;
  const cityIntro = localCity ?? (cityName && intro ? { cityName, headline: intro.title, subtext: intro.text } : undefined);
  const cityPoster = canonicalPath.startsWith("/microsoft-365/")
    ? "/assets/img/gallery/microsoft-365-solutions.png"
    : canonicalPath.startsWith("/aws/") ? "/assets/img/gallery/aws.png" : undefined;
  const cityHero = hero && cityPoster && !hero.image ? { ...hero, image: cityPoster } : hero;

  return (
    <PageWrapper {...(variant && { template: variant })}>
      <div className="border-b bg-surface pb-3 pt-[var(--site-header-clearance)]">
        <Breadcrumbs items={data.breadcrumbs} className="mx-auto max-w-7xl px-5 text-ink/75" />
      </div>

      {hero && workspaceCity ? (
        <WorkspaceResellerCity data={data} hero={hero} ctaKey={ctaKey} canonicalPath={canonicalPath} />
      ) : variant === 'hub' ? (
        <ServiceHubSection data={data} ctaKey={ctaKey} pricingContent={pricingContent}>{children}</ServiceHubSection>
      ) : variant === 'city' ? (
        <>
          {hero && <Hero hero={cityHero ?? hero} ctaKey={ctaKey} />}
          {trustBar && <TrustBar data={trustBar} />}
          {achievements && <AchievementsRow data={achievements} light />}
          {cityIntro ? (
            <LocalCitySection data={cityIntro} ctaKey={ctaKey}>
              {intro && (localCity || intro.eyebrow || intro.cards?.length) && (
                <details className="mt-6 max-w-3xl rounded-xl border bg-background px-4 py-3">
                  <summary className="cursor-pointer font-heading font-semibold text-ink">{localCity ? intro.title : intro.eyebrow ?? intro.title}</summary>
                  {localCity && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{intro.text}</p>}
                  {intro.cards?.length ? <dl className="mt-3 space-y-2 text-sm text-muted-foreground">
                    {intro.cards.map((card) => <div key={card.title}><dt className="font-semibold text-ink">{card.title}</dt><dd>{card.text}</dd></div>)}
                  </dl> : null}
                </details>
              )}
              {industries && (
                <details className="mt-3 max-w-3xl rounded-xl border bg-background px-4 py-3">
                  <summary className="cursor-pointer font-heading font-semibold text-ink">{industries.title}</summary>
                  <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                    {industries.items.map((item) => <li className="rounded-full bg-surface px-3 py-1" key={item.text}>{item.text}</li>)}
                  </ul>
                </details>
              )}
            </LocalCitySection>
          ) : <>
            {intro && <IntroSection data={intro} />}
            {industries && <IndustriesSection data={industries} />}
          </>}
          {pricing && <PricingSection data={pricing} ctaKey={ctaKey} />}
          {services && <ServicesSection data={services} cityMode>
            {tools && (
              <details className="mt-6 rounded-xl border bg-background px-4 py-3">
                <summary className="cursor-pointer font-heading font-semibold text-ink">{tools.title}</summary>
                {tools.eyebrow && <p className="mt-3 text-sm text-muted-foreground">{tools.eyebrow}</p>}
                <ul className="mt-3 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  {tools.items.map((item) => <li className="rounded-full bg-surface px-3 py-1" key={item.text}>{item.text}</li>)}
                </ul>
              </details>
            )}
          </ServicesSection>}
          {!services && tools && <ToolsSection data={tools} />}
          {whyChoose && <WhyChooseSection data={whyChoose} ctaKey={ctaKey} />}
          {process && <ProcessSection data={process} />}
          {testimonials && <TestimonialsSection data={testimonials} />}
          {faqs && <FaqSection data={faqs} />}
          <FinalCta copy={finalCta} source={`${ctaKey} - Final CTA`} />
          {related && <RelatedSection data={related} />}
        </>
      ) : variant === "comparison" || variant === "pricing" ? (
        <>
          {hero && <Hero hero={hero} ctaKey={ctaKey} />}
          {children}
        </>
      ) : (
        /* Generic landing branch */
        <>
          {hero && <Hero hero={hero} ctaKey={ctaKey} />}
          {trustBar && <TrustBar data={trustBar} />}
          {achievements && <AchievementsRow data={achievements} />}
          {intro && <IntroSection data={intro} />}
          {services && <ServicesSection data={services} />}
          {pricing && <PricingSection data={pricing} ctaKey={ctaKey} />}
          {tools && <ToolsSection data={tools} />}
          {whyChoose && <WhyChooseSection data={whyChoose} ctaKey={ctaKey} />}
          {process && <ProcessSection data={process} />}
          {localCity && <LocalCitySection data={localCity} ctaKey={ctaKey} />}
          {industries && <IndustriesSection data={industries} />}
          {testimonials && <TestimonialsSection data={testimonials} />}
          {faqs && <FaqSection data={faqs} />}
          {midCta && !finalCta && <MidCtaSection data={midCta} ctaKey={ctaKey} />}
          {finalCta && <FinalCtaSection data={finalCta} ctaKey={ctaKey} />}
          {serviceHub && <ServiceHubSection data={data} ctaKey={ctaKey} />}
          {related && <RelatedSection data={related} />}
        </>
      )}
    </PageWrapper>
  );
}
