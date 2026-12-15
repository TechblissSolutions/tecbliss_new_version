import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { PHONE, PHONE_HREF, WHATSAPP_HREF, EMAIL } from "@/content/home";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us | TechBliss – Cloud & IT Experts" },
      {
        name: "description",
        content:
          "Get in touch with TechBliss for Google Workspace, Microsoft 365, or any cloud IT need. Call, WhatsApp, or fill the form — a real person replies the same day.",
      },
      { name: "canonical", content: "https://techbliss.in/contact" },
    ],
  }),
});

const GHL_URL = import.meta.env.VITE_GHL_WEBHOOK_URL as string | undefined;

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    const fullName = nameRef.current?.value.trim() ?? "";
    const spaceIdx = fullName.indexOf(" ");
    const payload = {
      firstName: spaceIdx === -1 ? fullName : fullName.slice(0, spaceIdx),
      lastName: spaceIdx === -1 ? "" : fullName.slice(spaceIdx + 1),
      phone: phoneRef.current?.value.trim() ?? "",
      email: emailRef.current?.value.trim() ?? "",
      message: msgRef.current?.value.trim() ?? "",
      source: "contact-page",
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
      // fail silently
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="bg-panel py-20 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h1 className="font-heading text-4xl font-bold leading-tight text-ink md:text-5xl">
            Let's talk about your{" "}
            <span className="text-amber-grad">cloud needs</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            A real person replies the same day. No bots, no waiting.
          </p>
        </div>
      </section>

      {/* Contact cards + form */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left — contact info */}
          <div className="space-y-6">
            <ContactCard
              icon={<Phone size={22} />}
              title="Call us anytime"
              line1={PHONE}
              href={PHONE_HREF}
              linkLabel="Call now"
            />
            <ContactCard
              icon={<MessageSquare size={22} />}
              title="WhatsApp"
              line1="Chat on WhatsApp"
              href={WHATSAPP_HREF}
              linkLabel="Open WhatsApp"
            />
            <ContactCard
              icon={<Mail size={22} />}
              title="Email"
              line1={EMAIL}
              href={`mailto:${EMAIL}`}
              linkLabel="Send email"
            />
            <ContactCard
              icon={<MapPin size={22} />}
              title="Office location"
              line1="Delhi NCR, India"
            />

            {/* Map */}
            <div className="overflow-hidden rounded-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d224348.62004192136!2d76.86753410020978!3d28.526275467629333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e6!4m5!1s0x390cfce274e3e18f%3A0x40209eb01fb00526!2sLal%20Qila%2C%20Chandni%20Chowk%2C%20Delhi!3m2!1d28.655812599999997!2d77.2419522!4m5!1s0x390ce19466e19ae1%3A0x45ceeb565fd5de6c!2sdelhi%20ncr!3m2!1d28.4020007!2d76.8259652!5e0!3m2!1sen!2sin!4v1740823139191!5m2!1sen!2sin"
                title="TechBliss office area — Delhi NCR"
                width="100%"
                height="260"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>
          </div>

          {/* Right — form */}
          <motion.div
            className="glass rounded-3xl bg-background p-8 shadow-soft"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                <span className="text-5xl">🎉</span>
                <p className="font-heading text-2xl font-bold text-ink">
                  Message received!
                </p>
                <p className="text-muted-foreground">
                  We'll get back to you today. If it's urgent, call us directly.
                </p>
                <a href={PHONE_HREF} className="btn-primary mt-2 rounded-full px-8 py-3">
                  Call now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-ink">
                  Send us a message
                </h2>
                <p className="text-sm text-muted-foreground">
                  We respond within a few hours on business days.
                </p>
                <input
                  ref={nameRef}
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <input
                  ref={phoneRef}
                  name="phone"
                  required
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <input
                  ref={emailRef}
                  name="email"
                  required
                  type="email"
                  placeholder="Work email"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <textarea
                  ref={msgRef}
                  name="message"
                  rows={4}
                  placeholder="How can we help? (service needed, company size, timeline…)"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-primary w-full rounded-full py-3.5 font-heading font-semibold disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Send message"}
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Or call us directly:{" "}
                  <a href={PHONE_HREF} className="text-primary underline">
                    {PHONE}
                  </a>
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </PageWrapper>
  );
}

function ContactCard({
  icon,
  title,
  line1,
  href,
  linkLabel,
}: {
  icon: React.ReactNode;
  title: string;
  line1: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border bg-surface p-5">
      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        {icon}
      </span>
      <div>
        <p className="font-semibold text-ink">{title}</p>
        <p className="text-muted-foreground">{line1}</p>
        {href && linkLabel && (
          <a
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="mt-1 inline-block text-sm font-medium text-primary hover:underline"
          >
            {linkLabel} →
          </a>
        )}
      </div>
    </div>
  );
}
