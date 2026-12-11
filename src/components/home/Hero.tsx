import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, ChevronDown, Phone, Check } from "lucide-react";
import heroImg from "@/assets/hero-team.jpg";
import { hero, PHONE, PHONE_HREF, openLead } from "@/content/home";
import { EASE, Eyebrow, Magnetic, MeshBg, Tile, TILES } from "./ui";

const tiles: { k: keyof typeof TILES; x: string; y: string; d: number; s: number }[] = [
  { k: "gmail", x: "-6%", y: "8%", d: 1.4, s: 64 },
  { k: "drive", x: "88%", y: "4%", d: 1, s: 58 },
  { k: "meet", x: "-10%", y: "46%", d: 0.7, s: 52 },
  { k: "calendar", x: "94%", y: "36%", d: 1.3, s: 60 },
  { k: "outlook", x: "8%", y: "-6%", d: 0.6, s: 54 },
  { k: "teams", x: "70%", y: "-8%", d: 0.9, s: 54 },
  { k: "excel", x: "100%", y: "66%", d: 0.8, s: 52 },
  { k: "ads", x: "-4%", y: "80%", d: 1.2, s: 58 },
  { k: "meta", x: "30%", y: "96%", d: 0.9, s: 52 },
  { k: "whatsapp", x: "80%", y: "92%", d: 1.5, s: 60 },
  { k: "crm", x: "52%", y: "-10%", d: 0.5, s: 50 },
  { k: "ai", x: "-14%", y: "26%", d: 0.5, s: 48 },
];

function Floater({ t, mx, my, i }: { t: (typeof tiles)[number]; mx: ReturnType<typeof useMotionValue<number>>; my: ReturnType<typeof useMotionValue<number>>; i: number }) {
  const x = useTransform(mx, (v) => v * t.d * 30);
  const y = useTransform(my, (v) => v * t.d * 30);
  const rx = useTransform(my, (v) => v * -12);
  const ry = useTransform(mx, (v) => v * 12);
  return (
    <motion.div
      className="absolute z-20"
      style={{ left: t.x, top: t.y, x, y, rotateX: rx, rotateY: ry }}
      initial={{ opacity: 0, scale: 0.4 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.6 + i * 0.06 }}
    >
      <div className="animate-floaty" style={{ animationDelay: `${-i * 0.7}s` }}>
        <Tile k={t.k} size={t.s} />
      </div>
    </motion.div>
  );
}

export function HeroV1() {
  const ref = useRef<HTMLElement>(null);
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 120, damping: 18 });
  const my = useSpring(myRaw, { stiffness: 120, damping: 18 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const ty = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const op = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const h1Words = [...hero.h1Amber.split(" ").map((w) => [w, true] as const), ...hero.h1Rest.split(" ").map((w) => [w, false] as const)];

  return (
    <section
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mxRaw.set(e.clientX / window.innerWidth - 0.5);
        myRaw.set(e.clientY / window.innerHeight - 0.5);
      }}
      className="relative min-h-[100svh] overflow-hidden bg-surface pt-[120px]"
    >
      <MeshBg tone="mix" />
      <motion.div style={{ scale, y: ty, opacity: op }} className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 pb-32 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </motion.div>
          <h1 className="mt-6 font-heading text-[clamp(40px,5.4vw,76px)] font-bold leading-[1.02] text-ink">
            {h1Words.map(([w, a], i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
                <motion.span className={`inline-block ${a ? "text-amber-grad" : ""}`} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.9, ease: EASE, delay: 0.15 + i * 0.05 }}>
                  {w}&nbsp;
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground">
            {hero.sub}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.8, ease: EASE }} className="mt-9 flex flex-wrap items-center gap-4">
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ delay: 1.8, duration: 0.6 }}>
              <Magnetic onClick={() => openLead("Hero 1 - Get Today's Best Quote")}>{hero.cta} <ArrowRight size={18} /></Magnetic>
            </motion.div>
            <a href={PHONE_HREF} className="glass inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-heading font-semibold text-deep transition-transform hover:-translate-y-0.5">
              <Phone size={17} /> Call {PHONE}
            </a>
          </motion.div>
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }} className="mt-8 flex flex-wrap gap-2.5">
            {hero.chips.map((c) => (
              <li key={c} className="inline-flex items-center gap-1.5 rounded-full border bg-background/70 px-3.5 py-1.5 text-sm text-ink">
                <Check size={14} className="text-primary" /> {c}
              </li>
            ))}
          </motion.ul>
          <p className="mt-6 text-sm text-muted-foreground">{hero.trust}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] [perspective:1200px]">
          <motion.div initial={{ clipPath: "inset(12% 12% 12% 12% round 40px)", opacity: 0 }} animate={{ clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1 }} transition={{ duration: 1.3, ease: EASE, delay: 0.3 }} className="relative overflow-hidden rounded-[32px] shadow-soft">
            <motion.img style={{ y: imgY }} src={heroImg} alt="TechBliss consultants helping a client set up their workspace" width={1024} height={1152} className="animate-kenburns aspect-[8/9] w-full scale-110 object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/30 via-transparent to-transparent" />
          </motion.div>
          <div className="hidden lg:block">{tiles.map((t, i) => <Floater key={t.k} t={t} mx={mx} my={my} i={i} />)}</div>
          <div className="lg:hidden">{tiles.slice(0, 4).map((t, i) => <div key={t.k} className="animate-floaty absolute" style={{ left: t.x === "-6%" ? "-2%" : t.x === "88%" ? "82%" : t.x.startsWith("-") ? "0%" : "84%", top: t.y, animationDelay: `${-i}s` }}><Tile k={t.k} size={46} /></div>)}</div>
          {[
            { t: "New mail", s: "from: priya@client.in", pos: "left-[-8%] bottom-[18%]" },
            { t: "Meeting in 5 min", s: "Quarterly review", pos: "right-[-6%] top-[22%]" },
            { t: "+18 leads today", s: "Illustrative", pos: "right-[6%] bottom-[-4%]" },
          ].map((c, i) => (
            <motion.div key={c.t} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 + i * 0.15, duration: 0.8, ease: EASE }} className={`glass absolute z-30 hidden rounded-2xl px-4 py-3 sm:block ${c.pos}`}>
              <p className="font-heading text-sm font-semibold text-ink">{c.t}</p>
              <p className="text-xs text-muted-foreground">{c.s}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <a href="#what-we-do" aria-label="Scroll down" className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 animate-bounce text-deep lg:block"><ChevronDown /></a>
    </section>
  );
}
