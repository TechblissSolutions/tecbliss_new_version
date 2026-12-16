import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { Breadcrumbs } from "@/components/page/Breadcrumbs";
import { useLeadSubmission } from "@/hooks/use-lead-submission";
import { PHONE, PHONE_HREF, WHATSAPP_HREF, EMAIL } from "@/content/home";
import { v1SchemaScripts } from "@/content/legacy-schema";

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
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/contact" }],
    scripts: v1SchemaScripts("/contact"),
  }),
});

function ContactPage() {
  const { submit, sent, submitting, error } = useLeadSubmission("contact-page");

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="bg-panel pb-16 pt-[var(--site-header-clearance)] text-center text-primary-foreground">
        <div className="mx-auto max-w-2xl px-6">
          <Breadcrumbs items={[{ label: "Contact Us" }]} className="mb-4 text-left" />
          <h1 className="font-heading text-4xl font-bold leading-tight md:text-5xl">
            Contact <span className="text-amber-grad">Us</span>
          </h1>
          <a href="#contact-form" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-background px-5 font-semibold text-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background">Send a message</a>
        </div>
      </section>

      {/* Contact cards + form */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 lg:grid-cols-2">
          {/* Left — contact info */}
          <div className="space-y-6">
            <ContactCard
              icon={<Phone size={22} />}
              title="Phone"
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
            id="contact-form"
            tabIndex={-1}
            className="glass scroll-mt-[var(--site-header-clearance)] rounded-3xl bg-background p-5 shadow-soft sm:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {sent ? (
              <div role="status" className="flex h-full flex-col items-center justify-center gap-4 py-16 text-center">
                <p className="font-heading text-2xl font-bold text-ink">
                  Message received!
                </p>
                <p className="text-muted-foreground">
                  If it's urgent, call us directly.
                </p>
                <a href={PHONE_HREF} className="btn-primary mt-2 rounded-full px-8 py-3">
                  Call now
                </a>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <h2 className="font-heading text-2xl font-bold text-ink">
                  Send us a message
                </h2>
                <label htmlFor="contact-name" className="block text-sm font-medium text-ink">Your name</label>
                <input
                  id="contact-name"
                  name="name"
                  required
                  placeholder="Your name"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <label htmlFor="contact-phone" className="block text-sm font-medium text-ink">Phone number</label>
                <input
                  id="contact-phone"
                  name="phone"
                  required
                  type="tel"
                  placeholder="Phone number"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <label htmlFor="contact-email" className="block text-sm font-medium text-ink">Work email</label>
                <input
                  id="contact-email"
                  name="email"
                  required
                  type="email"
                  placeholder="Work email"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                <label htmlFor="contact-message" className="block text-sm font-medium text-ink">Message <span className="font-normal text-muted-foreground">(optional)</span></label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="How can we help? (service needed, company size, timeline…)"
                  className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary"
                />
                {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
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
