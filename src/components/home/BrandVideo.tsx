/**
 * BrandVideo — TechBliss product/brand video section.
 *
 * ReactBits patterns used (all implemented inline, no extra install):
 *   • Aurora     — animated radial-gradient mesh background
 *   • BlurText   — heading words blur-in staggered on scroll entry
 *   • GlowCard   — video container with mouse-tracked spotlight glow
 */
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef, useCallback, useState } from "react";
import { Play } from "lucide-react";
import { VideoCard } from "./VideoCard";
import { EASE, Reveal } from "./ui";
import { FACTS } from "@/content/facts";
import { homepageVideos } from "@/content/home";

/* ── ReactBits: Aurora background ── */
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 10% 20%, oklch(0.6 0.16 245 / 0.18) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 90% 80%, oklch(0.77 0.17 66 / 0.14) 0%, transparent 55%),
            radial-gradient(ellipse 50% 70% at 50% 50%, oklch(0.43 0.15 258 / 0.08) 0%, transparent 60%)
          `,
        }}
      />
      {/* animated orbs */}
      <motion.div
        className="absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full"
        style={{ background: "oklch(0.6 0.16 245 / 0.12)", filter: "blur(80px)" }}
        animate={{ x: [0, 60, -40, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-20 right-1/4 h-[360px] w-[360px] rounded-full"
        style={{ background: "oklch(0.77 0.17 66 / 0.10)", filter: "blur(80px)" }}
        animate={{ x: [0, -50, 30, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}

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

function HomepageVideoPlayer() {
  const [playing, setPlaying] = useState<(typeof homepageVideos)[number] | null>(null);
  const focusPlayer = useRef(false);
  const active = playing ?? homepageVideos[0];

  return (
    <div aria-label="TechBliss videos" className="mt-12">
      <div className="relative aspect-video min-h-[200px] overflow-hidden rounded-2xl bg-ink">
        {playing ? (
          <iframe
            key={playing.id}
            ref={(player) => {
              if (player && focusPlayer.current) {
                focusPlayer.current = false;
                player.focus();
              }
            }}
            title={playing.title}
            src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 h-full w-full border-0"
          />
        ) : (
          <button
            type="button"
            aria-label={`Play ${active.title}`}
            onClick={() => {
              focusPlayer.current = true;
              setPlaying(active);
            }}
            className="group absolute inset-0 grid w-full cursor-pointer place-items-center focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={`https://i.ytimg.com/vi/${active.id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 bg-ink/30" aria-hidden="true" />
            <span className="relative grid size-16 place-items-center rounded-full bg-deep text-white shadow-soft group-hover:bg-ink sm:size-20">
              <Play className="ml-1 size-7" fill="currentColor" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="font-heading text-xl font-semibold text-ink">{active.title}</h3>
        <a href={`https://youtu.be/${active.id}`} className="inline-flex min-h-11 items-center font-semibold text-deep underline underline-offset-4">
          Watch on YouTube
        </a>
      </div>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Video topics">
        {homepageVideos.map((video) => (
          <li key={video.id}>
            <button
              type="button"
              aria-pressed={video.id === active.id}
              onClick={() => setPlaying(video)}
              className="min-h-11 cursor-pointer rounded-full border border-border bg-background px-4 text-sm font-semibold text-deep hover:border-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep aria-pressed:border-deep aria-pressed:bg-deep aria-pressed:text-white"
            >
              {video.topic}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BrandVideo({ hubMode = false }: { hubMode?: boolean }) {
  return (
    <section data-page-section={hubMode ? "brand-video" : undefined} className="relative overflow-hidden bg-surface py-[clamp(80px,9vw,120px)]">
      {!hubMode && <Aurora />}
      <div className="relative mx-auto max-w-6xl px-5">
        {/* header */}
        <Reveal>
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            TechBliss — Who We Are
          </p>
        </Reveal>
        <h2 className="mt-4 text-center text-[clamp(30px,4vw,52px)] font-bold leading-[1.1] text-ink">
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

        {hubMode ? <Reveal className="mt-12">
          <GlowCard>
            <div className="relative aspect-video w-full bg-ink">
              <VideoCard
                src="/videos/brand.mp4"
                className="h-full w-full object-cover"
              />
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
        </Reveal> : <HomepageVideoPlayer />}

        {/* quick-stat row — hidden in hub mode (metrics shown once in hero) */}
        {!hubMode && (
          <Reveal className="mt-10">
            <div className="flex flex-wrap justify-center gap-6 text-center">
              {[
                [FACTS.businessesServed, FACTS.businessesLabel],
                [FACTS.usersManaged, FACTS.usersManagedLabel],
                [FACTS.support, FACTS.supportLabel],
                [`${FACTS.experienceYears}+`, "Years experience"],
              ].map(([n, l]) => (
                <div key={l} className="glass rounded-2xl px-7 py-4 min-w-[120px]">
                  <p className="font-heading text-3xl font-bold text-primary">{n}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
