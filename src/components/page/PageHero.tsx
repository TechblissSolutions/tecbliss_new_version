import { motion } from "framer-motion";
import { ChevronRight, Phone, ArrowRight } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { EASE, Eyebrow, Magnetic, MeshBg } from "@/components/home/ui";
import { PHONE, PHONE_HREF, openLead } from "@/content/home";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow?: string;
  h1: string;
  h1Amber?: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  ctaKey?: string;
  ctaLabel?: string;
  chips?: string[];
  tone?: "blue" | "amber" | "mix";
}

export function PageHero({
  eyebrow,
  h1,
  h1Amber,
  subtitle,
  breadcrumbs,
  ctaKey,
  ctaLabel = "Book a Free Assessment",
  chips,
  tone = "blue",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-surface pt-[120px] pb-20">
      <MeshBg tone={tone} />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Breadcrumb */}
        <motion.nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <Link to="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          {breadcrumbs.map((b, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight size={14} />
              {b.href ? (
                <Link to={b.href} className="hover:text-ink transition-colors">
                  {b.label}
                </Link>
              ) : (
                <span className="text-ink font-medium">{b.label}</span>
              )}
            </span>
          ))}
        </motion.nav>

        {eyebrow && (
          <motion.div
            className="mb-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <Eyebrow>{eyebrow}</Eyebrow>
          </motion.div>
        )}

        <div className="max-w-4xl">
          <h1 className="font-heading text-[clamp(36px,5vw,70px)] font-bold leading-[1.04] text-ink">
            {h1Amber && (
              <>
                {h1Amber.split(" ").map((w, i) => (
                  <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                    <motion.span
                      className="inline-block text-amber-grad"
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.85, ease: EASE, delay: 0.15 + i * 0.05 }}
                    >
                      {w}&nbsp;
                    </motion.span>
                  </span>
                ))}{" "}
              </>
            )}
            {h1.split(" ").map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.85, ease: EASE, delay: (h1Amber ? h1Amber.split(" ").length * 0.05 : 0) + 0.15 + i * 0.05 }}
                >
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            {subtitle}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.85, duration: 0.7, ease: EASE }}
          >
            <Magnetic onClick={() => openLead(ctaKey ?? ctaLabel)}>
              {ctaLabel} <ArrowRight size={18} />
            </Magnetic>
            <a
              href={PHONE_HREF}
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-heading font-semibold text-deep transition-transform hover:-translate-y-0.5"
            >
              <Phone size={17} /> Call {PHONE}
            </a>
          </motion.div>

          {chips && chips.length > 0 && (
            <motion.ul
              className="mt-7 flex flex-wrap gap-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              {chips.map((c) => (
                <li
                  key={c}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3.5 py-1.5 text-sm text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {c}
                </li>
              ))}
            </motion.ul>
          )}
        </div>
      </div>
    </section>
  );
}
