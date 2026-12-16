import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  TrendingUp,
  Users,
  Heart,
  Lightbulb,
  Phone,
  Mail,
  Send,
} from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { PHONE, PHONE_HREF, openLead } from "@/content/home";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";

export const Route = createFileRoute("/careers")({
  component: CareersPage,
  head: () => ({
    meta: [
      { title: "Careers at TechBliss | Join Our Innovative IT Team" },
      {
        name: "description",
        content:
          "Explore career opportunities at TechBliss — a Google Workspace & Microsoft 365 partner and leading IT services provider in India.",
      },
      {
        name: "keywords",
        content:
          "TechBliss careers, IT jobs, cloud computing jobs, Google Workspace expert, Microsoft 365 partner, Zoho specialist, digital transformation jobs, technology careers",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "Join Our Team at TechBliss Solution" },
      {
        property: "og:description",
        content:
          "Become part of a passionate team driving cloud computing, automation, and digital marketing innovation. Browse open roles at TechBliss Solution today.",
      },
      { property: "og:url", content: "https://www.techbliss.in/careers" },
      {
        property: "og:image",
        content: "https://www.techbliss.in/assets/images/careers-og.jpg",
      },
    ],
    links: [{ rel: "canonical", href: "https://techbliss.in/careers" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildLocalBusinessLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbLd([{ label: "Careers", href: "/careers" }])
        ),
      },
    ],
  }),
});

const WHY_JOIN = [
  {
    icon: Lightbulb,
    title: "Innovative Work Environment",
    desc: "Work with the latest technologies and innovative solutions in cloud, AI, and digital marketing.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "We invest in training, mentorship, and career development at every stage.",
  },
  {
    icon: Users,
    title: "Diverse Opportunities",
    desc: "Roles across IT, cloud solutions, digital marketing, and more.",
  },
  {
    icon: Heart,
    title: "Employee-Centric Culture",
    desc: "We prioritise work-life balance, employee well-being, and professional development.",
  },
  {
    icon: Rocket,
    title: "Collaborative Team",
    desc: "Join passionate professionals dedicated to driving digital transformation.",
  },
];

const OPEN_ROLES = [
  {
    title: "Google Workspace Consultant",
    type: "Full-time",
    location: "Delhi NCR",
    dept: "Cloud",
  },
  {
    title: "Microsoft 365 Support Engineer",
    type: "Full-time",
    location: "Delhi NCR",
    dept: "Cloud",
  },
  {
    title: "Digital Marketing Executive",
    type: "Full-time",
    location: "Delhi NCR / Remote",
    dept: "Marketing",
  },
  {
    title: "CRM & Zoho Specialist",
    type: "Full-time",
    location: "Delhi NCR",
    dept: "Cloud",
  },
  {
    title: "IT Sales Executive",
    type: "Full-time",
    location: "Delhi NCR",
    dept: "Sales",
  },
];

const GHL_URL = import.meta.env.VITE_GHL_WEBHOOK_URL as string | undefined;

function CareersPage() {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const roleRef = useRef<HTMLSelectElement>(null);
  const msgRef = useRef<HTMLTextAreaElement>(null);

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
      message: `Role: ${roleRef.current?.value ?? ""}\n\n${msgRef.current?.value.trim() ?? ""}`,
      source: "careers-page",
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
      /* fail silently */
    } finally {
      setSubmitting(false);
      setSent(true);
    }
  }

  return (
    <PageWrapper>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-sm text-blue-200 mb-2">
            <a href="/" className="hover:text-white transition-colors">
              Home
            </a>{" "}
            / <span className="text-white">Careers</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Careers at{" "}
            <span className="text-[oklch(0.77_0.17_66)]">TechBliss</span>
          </h1>
          <p className="mt-4 text-blue-100 max-w-2xl text-lg">
            Join a team passionate about innovation, technology, and digital
            transformation.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Join Our Team at TechBliss Solution
            </h2>
            <p className="text-slate-600 text-lg">
              At TechBliss Solution, we are passionate about innovation,
              technology, and digital transformation. As a leading technology
              solutions provider, we empower businesses with cutting-edge cloud
              computing, IT services, and automation solutions. Our expertise in
              Google Workspace, Microsoft 365, Zoho, and digital marketing
              allows us to create impactful solutions that drive business
              success.
            </p>
          </div>
        </div>
      </section>

      {/* Why join us */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">
              Why Work With Us?
            </h2>
            <p className="text-slate-500 mt-2 max-w-xl mx-auto">
              We believe in growth, learning, and collaboration. Whether you're
              a seasoned professional or fresh talent, TechBliss is the right
              platform.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_JOIN.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
              >
                <item.icon
                  className="text-[oklch(0.6_0.16_245)] mb-4"
                  size={28}
                />
                <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="mb-10">
            <h2 className="text-3xl font-bold text-slate-900">Open Roles</h2>
            <p className="text-slate-500 mt-2">
              Don't see the right fit? Send your resume — we hire on talent.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            {OPEN_ROLES.map((role) => (
              <div
                key={role.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl border border-slate-200 hover:border-[oklch(0.6_0.16_245)] hover:shadow-sm transition-all"
              >
                <div>
                  <h3 className="font-semibold text-slate-900">{role.title}</h3>
                  <p className="text-sm text-slate-500 mt-0.5">
                    {role.dept} · {role.location} · {role.type}
                  </p>
                </div>
                <button
                  onClick={() =>
                    openLead(`Careers - Apply: ${role.title}`)
                  }
                  className="shrink-0 bg-[oklch(0.6_0.16_245)] text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors"
                >
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application form */}
      <section className="py-20 bg-slate-50" id="apply">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Have Any Questions?
              </h2>
              <p className="text-slate-600 mb-8">
                At Techbliss Solution, we are here to help! Whether you need to
                know about open roles, work culture, or anything else — reach
                out and our HR team will respond same day.
              </p>
              <div className="flex flex-col gap-4">
                <a
                  href="mailto:ansh@techbliss.in?subject=Job%20Application"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:border-[oklch(0.6_0.16_245)] transition-colors"
                >
                  <Mail
                    className="text-[oklch(0.6_0.16_245)] shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">
                      Email Your Resume
                    </p>
                    <p className="text-slate-500 text-xs">ansh@techbliss.in</p>
                  </div>
                </a>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white border border-slate-200 hover:border-[oklch(0.6_0.16_245)] transition-colors"
                >
                  <Phone
                    className="text-[oklch(0.6_0.16_245)] shrink-0"
                    size={20}
                  />
                  <div>
                    <p className="font-semibold text-slate-800 text-sm">
                      Call HR Team
                    </p>
                    <p className="text-slate-500 text-xs">{PHONE}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              {sent ? (
                <div className="text-center py-8">
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Send className="text-green-600" size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    Application Sent!
                  </h3>
                  <p className="text-slate-500 text-sm mb-6">
                    Our HR team will reach out within 24 hours.
                  </p>
                  <a
                    href={PHONE_HREF}
                    className="inline-flex items-center gap-2 bg-[oklch(0.6_0.16_245)] text-white font-semibold px-6 py-2.5 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors"
                  >
                    <Phone size={16} /> Call to Follow Up
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <h3 className="font-bold text-slate-900 text-lg">
                    Send Us a Message
                  </h3>
                  <input
                    ref={nameRef}
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[oklch(0.6_0.16_245)]"
                  />
                  <input
                    ref={emailRef}
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[oklch(0.6_0.16_245)]"
                  />
                  <input
                    ref={phoneRef}
                    type="tel"
                    name="phone"
                    placeholder="Phone Number"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[oklch(0.6_0.16_245)]"
                  />
                  <select
                    ref={roleRef}
                    name="subject"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-500 focus:outline-none focus:border-[oklch(0.6_0.16_245)]"
                  >
                    <option value="" disabled selected>
                      Select Role / Department
                    </option>
                    <option value="Cloud / IT">Cloud / IT</option>
                    <option value="Digital Marketing">Digital Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Other">Other</option>
                  </select>
                  <textarea
                    ref={msgRef}
                    name="message"
                    placeholder="Tell us about yourself or your query…"
                    rows={3}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[oklch(0.6_0.16_245)] resize-none"
                  />
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 bg-[oklch(0.6_0.16_245)] text-white font-semibold py-3 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors disabled:opacity-60"
                    >
                      {submitting ? "Sending…" : "Send Message"}
                    </button>
                    <button
                      type="button"
                      onClick={() => openLead("Career Page - Quick Chat")}
                      className="flex-1 border-2 border-[oklch(0.6_0.16_245)] text-[oklch(0.6_0.16_245)] font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors"
                    >
                      Or Quick Chat
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-3">
            Want to Join TechBliss?
          </h2>
          <p className="text-slate-500 mb-8">
            Send us your resume or talk to our HR team about current openings.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="mailto:ansh@techbliss.in?subject=Job%20Application"
              className="flex items-center justify-center gap-2 bg-[oklch(0.6_0.16_245)] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors"
            >
              <Mail size={18} /> Email Your Resume
            </a>
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 border-2 border-[oklch(0.6_0.16_245)] text-[oklch(0.6_0.16_245)] font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              <Phone size={18} /> Call {PHONE}
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
