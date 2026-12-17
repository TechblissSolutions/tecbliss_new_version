/**
 * BrandVideo — TechBliss product/brand video section.
 *
 * ReactBits patterns used (all implemented inline, no extra install):
 *   • BlurText   — heading words blur-in staggered on scroll entry
 *   • GlowCard   — video container with mouse-tracked spotlight glow
 */
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useCallback } from "react";
import { Play } from "lucide-react";
import { FACTS } from "@/content/facts";
import { homepageBrandVideo } from "@/content/home";
import { VideoCard } from "./VideoCard";
import { YouTubeVideo } from "./YouTubeVideo";
import { EASE, Reveal } from "./ui";

/* ── ReactBits: BlurText — words blur-in staggered ── */
function BlurText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, filter: "blur(14px)", y: 16 }}
          whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE, delay: i * 0.08 }}
          className="inline-block mr-[0.25em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ── ReactBits: GlowCard — spotlight that follows mouse ── */
function GlowCard({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 20 });
  const sy = useSpring(my, { stiffness: 120, damping: 20 });

  const onMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      mx.set(e.clientX - rect.left);
      my.set(e.clientY - rect.top);
    },
    [mx, my]
  );

  return (
    <div ref={ref} onMouseMove={onMove} className="relative overflow-hidden rounded-[32px]">
      {/* spotlight glow */}
      <motion.div
        className="pointer-events-none absolute z-10 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: sx,
          top: sy,
          background: "radial-gradient(circle, oklch(0.6 0.16 245 / 0.18) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
      />
      {/* glow border */}
      <div
        className="absolute inset-0 rounded-[32px] pointer-events-none z-20"
        style={{
          boxShadow: "inset 0 0 0 1px oklch(0.6 0.16 245 / 0.25), 0 0 60px -20px oklch(0.6 0.16 245 / 0.35)",
        }}
      />
      {children}
    </div>
  );
}

export function BrandVideo({ homepage = false }: { homepage?: boolean }) {
  return (
    <section
      id={homepage ? "brand-video" : undefined}
      aria-labelledby={homepage ? "brand-video-heading" : undefined}
      data-page-section="brand-video"
      className="relative scroll-mt-[var(--site-header-clearance)] overflow-hidden bg-surface py-[clamp(80px,9vw,120px)]"
    >
      <div className="relative mx-auto max-w-6xl px-5">
        {/* header */}
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            TechBliss — Who We Are
          </p>
        </Reveal>
        <h2
          id={homepage ? "brand-video-heading" : undefined}
          className="mt-4 text-center text-[clamp(30px,4vw,52px)] font-bold leading-[1.1] text-ink"
        >
          <BlurText text="Your workspace. Your support." />
          <br />
          <BlurText
            text="Your growth."
            className="text-amber-grad"
          />
        </h2>
        <Reveal>
          <p className="mx-auto mt-5 max-w-[54ch] text-center text-lg leading-relaxed text-muted-foreground">
            From your first Google Workspace licence to 24/7 support and AI-powered growth — one accountable team in Delhi NCR.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          {homepage ? (
            <YouTubeVideo {...homepageBrandVideo} loop className="shadow-soft" />
          ) : (
            <GlowCard>
              <div className="relative aspect-video w-full bg-ink">
                <VideoCard src="/videos/brand.mp4" className="h-full w-full object-cover" />
                {/* subtle play hint — fades out once video starts */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 1 }}
                  whileInView={{ opacity: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.5, duration: 0.6 }}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="ml-1 h-9 w-9 text-white" fill="white" />
                  </div>
                </motion.div>
              </div>
            </GlowCard>
          )}
        </Reveal>

        {homepage && (
          <Reveal className="mt-10">
            <dl className="mx-auto grid max-w-4xl grid-cols-2 gap-3 text-center sm:gap-5 lg:grid-cols-4">
              {[
                [FACTS.businessesServed, FACTS.businessesLabel],
                [FACTS.usersManaged, FACTS.usersManagedLabel],
                [FACTS.support, FACTS.supportLabel],
                [`${FACTS.experienceYears}+`, "Years experience"],
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-2xl px-3 py-4 sm:px-5">
                  <dt className="text-sm text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-heading text-3xl font-bold text-primary">{value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}
      </div>
    </section>
  );
}
