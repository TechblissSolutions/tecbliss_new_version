import { motion } from "framer-motion";
import { Check, ArrowRight, Phone } from "lucide-react";
import { EASE, MeshBg, Reveal, SplitHeading, Magnetic, spotMove } from "@/components/home/ui";
import { PHONE, PHONE_HREF, openLead } from "@/content/home";

const SECTION = "relative overflow-hidden py-[clamp(72px,8vw,120px)]";

/* ── Feature grid (bento-style) ─────────────────────────────── */
export interface Feature {
  icon?: React.ReactNode;
  title: string;
  desc: string;
}

export function FeatureGrid({ features, heading, amber, intro }: { features: Feature[]; heading: string; amber?: string; intro?: string }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="blue" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="mb-14 max-w-3xl">
          <SplitHeading amber={amber} rest={heading} />
          {intro && <Reveal><p className="mt-5 max-w-[58ch] text-lg leading-relaxed text-muted-foreground">{intro}</p></Reveal>}
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 0.06}>
              <motion.div
                onMouseMove={spotMove}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 120, damping: 18 }}
                className="spot group relative overflow-hidden rounded-[24px] border bg-card p-7 shadow-soft"
              >
                {f.icon && (
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    {f.icon}
                  </div>
                )}
                <h3 className="font-heading text-lg font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Split section: image/visual left + checklist right ──────── */
export interface CheckItem {
  label: string;
  desc?: string;
}

export function SplitBenefits({
  heading,
  amber,
  intro,
  items,
  image,
  imageAlt,
  flip = false,
  ctaKey,
  ctaLabel,
}: {
  heading: string;
  amber?: string;
  intro?: string;
  items: CheckItem[];
  image: string;
  imageAlt: string;
  flip?: boolean;
  ctaKey?: string;
  ctaLabel?: string;
}) {
  return (
    <section className={`${SECTION} bg-muted/30`}>
      <div className="relative mx-auto max-w-7xl px-5">
        <div className={`flex flex-col gap-14 lg:flex-row lg:items-center ${flip ? "lg:flex-row-reverse" : ""}`}>
          <Reveal className="lg:w-1/2">
            <div className="overflow-hidden rounded-[28px] shadow-soft">
              <img
                src={image}
                alt={imageAlt}
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="lg:w-1/2">
            <SplitHeading amber={amber} rest={heading} />
            {intro && (
              <Reveal>
                <p className="mt-5 max-w-[52ch] leading-relaxed text-muted-foreground">{intro}</p>
              </Reveal>
            )}
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3.5">
                {items.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <div>
                      <span className="font-heading font-semibold text-ink">{item.label}</span>
                      {item.desc && <p className="mt-0.5 text-sm text-muted-foreground">{item.desc}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
            {ctaLabel && (
              <Reveal delay={0.15}>
                <button
                  onClick={() => openLead(ctaKey ?? ctaLabel)}
                  className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-heading font-semibold"
                >
                  {ctaLabel} <ArrowRight size={17} />
                </button>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Mid-page CTA bar ────────────────────────────────────────── */
export function CtaBar({ heading, ctaKey, ctaLabel = "Book a Free Assessment" }: { heading?: string; ctaKey?: string; ctaLabel?: string }) {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-deep via-primary to-primary/80" />
      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <Reveal>
          <h2 className="font-heading text-[clamp(28px,3.5vw,48px)] font-bold text-primary-foreground">
            {heading ?? "Ready to transform your business?"}
          </h2>
          <p className="mt-4 text-primary-foreground/80">Talk to our experts — free assessment, no obligation.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Magnetic onClick={() => openLead(ctaKey ?? ctaLabel)} variant="amber">
              {ctaLabel} <ArrowRight size={17} />
            </Magnetic>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 font-heading font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
            >
              <Phone size={17} /> Call {PHONE}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Stat row ────────────────────────────────────────────────── */
export interface Stat {
  value: string;
  label: string;
}

export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <section className="border-y bg-card py-14">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="text-center">
                <p className="font-heading text-[clamp(36px,4vw,52px)] font-bold text-amber-grad">{s.value}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ ─────────────────────────────────────────────────────── */
export interface FaqItem {
  q: string;
  a: string;
}

export function PageFaq({ faqs, heading = "Frequently Asked Questions" }: { faqs: FaqItem[]; heading?: string }) {
  return (
    <section className={`${SECTION} bg-muted/20`}>
      <MeshBg tone="mix" />
      <div className="relative mx-auto max-w-4xl px-5">
        <Reveal>
          <h2 className="mb-10 font-heading text-[clamp(28px,3.5vw,46px)] font-bold text-ink">{heading}</h2>
        </Reveal>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <details className="group rounded-[20px] border bg-card shadow-soft">
                <summary className="flex cursor-pointer items-center justify-between gap-4 px-7 py-5 font-heading font-semibold text-ink marker:hidden list-none">
                  <span>{f.q}</span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-muted-foreground transition-transform duration-300 group-open:rotate-45">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                  </span>
                </summary>
                <p className="border-t px-7 pb-6 pt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Pricing plan cards ──────────────────────────────────────── */
export interface PlanCard {
  name: string;
  price?: string;
  priceSuffix?: string;
  features: string[];
  highlight?: boolean;
  ctaLabel?: string;
  ctaKey?: string;
}

export function PlanCards({ plans, heading, amber, intro }: { plans: PlanCard[]; heading: string; amber?: string; intro?: string }) {
  return (
    <section className={SECTION}>
      <MeshBg tone="amber" />
      <div className="relative mx-auto max-w-7xl px-5">
        <div className="mb-14 max-w-3xl">
          <SplitHeading amber={amber} rest={heading} />
          {intro && <Reveal><p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p></Reveal>}
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className={`flex h-full flex-col rounded-[28px] border p-8 shadow-soft ${p.highlight ? "bg-gradient-to-br from-primary to-deep text-primary-foreground" : "bg-card"}`}>
                <p className={`text-xs font-medium uppercase tracking-[0.16em] ${p.highlight ? "text-amber" : "text-amber"}`}>{p.name}</p>
                {p.price && (
                  <p className={`mt-4 font-heading text-4xl font-bold ${p.highlight ? "text-white" : "text-ink"}`}>
                    {p.price}
                    {p.priceSuffix && <span className="text-base font-normal opacity-70">{p.priceSuffix}</span>}
                  </p>
                )}
                <ul className="mt-6 flex-1 space-y-3">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm">
                      <Check size={14} className={`mt-0.5 shrink-0 ${p.highlight ? "text-amber" : "text-primary"}`} strokeWidth={2.5} />
                      <span className={p.highlight ? "text-primary-foreground/90" : "text-muted-foreground"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => openLead(p.ctaKey ?? p.ctaLabel ?? p.name)}
                  className={`mt-8 w-full rounded-full py-3 font-heading font-semibold transition-colors ${p.highlight ? "btn-amber" : "btn-primary"}`}
                >
                  {p.ctaLabel ?? "Get Quote"} <ArrowRight size={15} className="ml-1 inline" />
                </button>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-8 text-center text-sm text-muted-foreground">
            All prices in INR + GST. Contact us for multi-year discounts and volume pricing.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Testimonial strip ───────────────────────────────────────── */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export function TestiStrip({ testimonials }: { testimonials: Testimonial[] }) {
  return (
    <section className={`${SECTION} bg-muted/20`}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <blockquote className="flex h-full flex-col rounded-[24px] border bg-card p-7 shadow-soft">
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">"{t.quote}"</p>
                <footer className="mt-5 border-t pt-4">
                  <p className="font-heading font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
