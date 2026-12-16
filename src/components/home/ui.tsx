import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react";
import { SiGmail, SiGoogledrive, SiGooglemeet, SiGooglecalendar, SiGoogledocs, SiGooglesheets, SiGoogleads, SiMeta, SiWhatsapp, SiZoho } from "react-icons/si";
import { Mail, Users, Table, Bot, Workflow, Cloud, FileText } from "lucide-react";

export const EASE = [0.22, 1, 0.36, 1] as const;

type TileDef = { Icon: React.ComponentType<{ size?: number; color?: string }>; color?: string; label: string };
// Brand colours come from the brands themselves (data, not theme).
export const TILES = {
  gmail: { Icon: SiGmail, color: "#EA4335", label: "Gmail" },
  drive: { Icon: SiGoogledrive, color: "#1FA463", label: "Drive" },
  meet: { Icon: SiGooglemeet, color: "#00897B", label: "Meet" },
  calendar: { Icon: SiGooglecalendar, color: "#4285F4", label: "Calendar" },
  docs: { Icon: SiGoogledocs, color: "#4285F4", label: "Docs" },
  sheets: { Icon: SiGooglesheets, color: "#0F9D58", label: "Sheets" },
  ads: { Icon: SiGoogleads, color: "#FBBC04", label: "Google Ads" },
  meta: { Icon: SiMeta, color: "#0467DF", label: "Meta" },
  whatsapp: { Icon: SiWhatsapp, color: "#25D366", label: "WhatsApp" },
  zoho: { Icon: SiZoho, color: "#E42527", label: "Zoho" },
  outlook: { Icon: Mail, label: "Outlook" },
  teams: { Icon: Users, label: "Teams" },
  excel: { Icon: Table, label: "Excel" },
  word: { Icon: FileText, label: "Word" },
  onedrive: { Icon: Cloud, label: "OneDrive" },
  crm: { Icon: Workflow, label: "CRM" },
  ai: { Icon: Bot, label: "AI" },
} satisfies Record<string, TileDef>;

export function Tile({ k, size = 56, className = "" }: { k: keyof typeof TILES; size?: number; className?: string }) {
  const t: TileDef = TILES[k];
  const branded = !!t.color;
  return (
    <div
      className={`glass flex flex-col items-center justify-center gap-0.5 rounded-2xl ${className}`}
      style={{ width: size, height: size }}
      title={t.label}
      role={branded ? "img" : undefined}
      aria-label={branded ? t.label : undefined}
    >
      <span aria-hidden="true" className={branded ? "" : "text-deep"}>
        <t.Icon size={size * 0.42} {...(t.color ? { color: t.color } : {})} />
      </span>
      {!branded && <span className="text-[9px] font-medium text-muted-foreground">{t.label}</span>}
    </div>
  );
}

export function MeshBg({ tone = "blue" }: { tone?: "blue" | "amber" | "mix" }) {
  const a = tone === "amber" ? "bg-amber" : "bg-primary";
  const b = tone === "blue" ? "bg-violet" : "bg-amber";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden grain">
      <div className={`animate-blob absolute -left-[10%] -top-[20%] h-[60vmax] w-[60vmax] rounded-full ${a} opacity-[0.13] blur-3xl`} />
      <div className={`animate-blob absolute -right-[15%] top-[10%] h-[45vmax] w-[45vmax] rounded-full ${b} opacity-[0.14] blur-3xl`} style={{ animationDelay: "-8s" }} />
      <div className="animate-blob absolute bottom-[-20%] left-[30%] h-[40vmax] w-[40vmax] rounded-full bg-mint opacity-[0.16] blur-3xl" style={{ animationDelay: "-14s" }} />
      <div className="dot-grid absolute inset-0" />
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SplitHeading({ amber, rest, className = "" }: { amber?: string; rest: string; className?: string }) {
  const words = [...(amber ? amber.split(" ").map((w) => ({ w, a: true })) : []), ...rest.split(" ").map((w) => ({ w, a: false }))];
  return (
    <motion.h2 initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }} className={`font-heading text-[clamp(36px,4.5vw,64px)] font-bold leading-[1.05] text-ink ${className}`}>
      {words.map((x, i) => (
        <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className={`inline-block ${x.a ? "text-amber-grad" : ""}`}
            variants={{ hidden: { y: "110%" }, show: { y: 0 } }}
            transition={{ duration: 0.8, ease: EASE, delay: i * 0.05 }}
          >
            {x.w}&nbsp;
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-deep">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
      {children}
    </span>
  );
}

export function Magnetic({ children, onClick, className = "", variant = "primary" }: { children: ReactNode; onClick?: () => void; className?: string; variant?: "primary" | "amber" }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [p, setP] = useState({ x: 0, y: 0 });
  const move = (e: MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setP({ x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35 });
  };
  return (
    <motion.button
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => setP({ x: 0, y: 0 })}
      animate={p}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
      onClick={onClick}
      className={`${variant === "amber" ? "btn-amber" : "btn-primary"} inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-heading text-base font-semibold ${className}`}
    >
      {children}
    </motion.button>
  );
}

export function spotMove(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView || !ref.current) return;
    const c = animate(0, to, { duration: 2, ease: EASE, onUpdate: (v) => ref.current && (ref.current.textContent = Math.round(v).toLocaleString("en-IN") + suffix) });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}
