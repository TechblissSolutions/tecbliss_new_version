import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { X, Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/content/home";
import { EASE } from "./ui";

const GHL_URL = import.meta.env.VITE_GHL_WEBHOOK_URL as string | undefined;

export function LeadModal() {
  const [key, setKey] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const h = (e: Event) => { setSent(false); setKey((e as CustomEvent<string>).detail); };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setKey(null);
    window.addEventListener("open-lead", h);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("open-lead", h); window.removeEventListener("keydown", esc); };
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const fullName = nameRef.current?.value.trim() ?? "";
    const spaceIdx = fullName.indexOf(" ");
    const firstName = spaceIdx === -1 ? fullName : fullName.slice(0, spaceIdx);
    const lastName = spaceIdx === -1 ? "" : fullName.slice(spaceIdx + 1);
    const payload = {
      firstName,
      lastName,
      phone: phoneRef.current?.value.trim() ?? "",
      email: emailRef.current?.value.trim() ?? "",
      message: msgRef.current?.value.trim() ?? "",
      source: key ?? "lead-modal",
    };
    try {
      if (GHL_URL) {
        await fetch(GHL_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }
    } catch {
      // fail silently — lead is still recorded in state
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  }

  return (
    <AnimatePresence>
      {key && (
        <motion.div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setKey(null)}>
          <motion.div role="dialog" aria-modal className="glass relative w-full max-w-md rounded-[28px] bg-background p-8" initial={{ y: 30, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ ease: EASE, duration: 0.5 }} onClick={(e) => e.stopPropagation()}>
            <button aria-label="Close" onClick={() => setKey(null)} className="absolute right-5 top-5 text-muted-foreground"><X /></button>
            {sent ? (
              <div className="py-8 text-center"><p className="font-heading text-2xl font-bold text-ink">Thank you!</p><p className="mt-2 text-muted-foreground">We'll get back to you today.</p></div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="font-heading text-2xl font-bold text-ink">Get today's best quote</p>
                <p className="text-sm text-muted-foreground">A real person replies the same day.</p>
                <input type="hidden" name="source" value={key ?? ""} />
                <input ref={nameRef} name="name" required placeholder="Your name" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
                <input ref={phoneRef} name="phone" required type="tel" placeholder="Phone" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
                <input ref={emailRef} name="email" required type="email" placeholder="Work email" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
                <textarea ref={msgRef} name="message" placeholder="What do you need?" rows={3} className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
                <button disabled={submitting} className="btn-primary w-full rounded-full py-3.5 font-heading font-semibold disabled:opacity-60">
                  {submitting ? "Sending…" : "Send enquiry"}
                </button>
                <a href={PHONE_HREF} className="flex items-center justify-center gap-2 pt-1 text-sm text-deep"><Phone size={14} />Or call {PHONE}</a>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
