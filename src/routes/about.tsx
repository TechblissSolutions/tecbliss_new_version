import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CheckCircle2, Phone } from "lucide-react";
import { PageWrapper } from "@/components/page/PageWrapper";
import { FACTS } from "@/content/facts";
import { PHONE, PHONE_HREF, openLead } from "@/content/home";
import { buildLocalBusinessLd, buildBreadcrumbLd } from "@/utils/json-ld";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About TechBliss | Cloud & Digital Transformation Experts" },
      {
        name: "description",
        content:
          "Discover TechBliss — your partner in cloud services, digital transformation, and round-the-clock IT support for growing businesses.",
      },
      {
        name: "keywords",
        content:
          "TechBliss Solution, cloud services, digital transformation, IT support, Google Workspace partner, Microsoft 365 partner, Zoho solutions, cybersecurity, data migration, East Delhi IT company",
      },
      { name: "robots", content: "index,follow" },
      { property: "og:title", content: "About TechBliss Solution" },
      {
        property: "og:description",
        content:
          "TechBliss Solution delivers cloud, security, and digital transformation services that empower businesses to thrive. Learn more about our mission and expertise.",
      },
      { property: "og:url", content: "https://techbliss.in/about-techbliss" },
      {
        property: "og:image",
        content: "https://techbliss.in/assets/images/about-techbliss-og.jpg",
      },
    ],
    links: [
      { rel: "canonical", href: "https://techbliss.in/about-techbliss" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildLocalBusinessLd()),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          buildBreadcrumbLd([{ label: "About Us", href: "/about" }])
        ),
      },
    ],
  }),
});

const SERVICES = [
  "Google Workspace Solutions",
  "24/7 Online Support",
  "Web Development & Promotion",
  "High Quality Security",
  "Google Workspace Training",
  "Easy Solutions",
];

const TESTIMONIALS = [
  {
    quote:
      "Switching to Google Workspace through TechBliss was the best decision we made this year. The migration was seamless, and their team's training sessions helped our staff go from 'confused' to 'power users' in just a few days. They don't just sell software; they truly enable business.",
    name: "Rohan Mehta",
    role: "Operations Director",
  },
  {
    quote:
      "TechBliss helped us integrate an AI-powered lead generation system that completely transformed our sales pipeline. Their expertise in automation allowed us to cut down manual data entry by 40%. They are a forward-thinking partner that genuinely cares about ROI.",
    name: "Sana Kapoor",
    role: "Founder, SK Digital",
  },
  {
    quote:
      "Finding a partner that offers 24/7 support is rare, but TechBliss consistently delivers. Whether it's a cloud telephony issue or a simple email configuration, their response time is incredible. It's a huge relief knowing our IT infrastructure is in such capable hands.",
    name: "Amit Verma",
    role: "CEO, AV Logistics",
  },
];

const STATS = [
  { value: `${FACTS.experienceYears}+`, label: "Years Experience" },
  { value: FACTS.businessesServed, label: "Businesses Served" },
  { value: FACTS.usersManaged, label: "Users Managed" },
  { value: FACTS.support, label: "Human Support" },
];

function AboutPage() {
  return (
    <PageWrapper>
      {/* Hero / breadcrumb */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-[oklch(0.43_0.15_258)] to-[oklch(0.6_0.16_245)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <p className="text-sm text-blue-200 mb-2">
            <a href="/" className="hover:text-white transition-colors">Home</a>
            {" / "}
            <span className="text-white">About Us</span>
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            About <span className="text-[oklch(0.77_0.17_66)]">TechBliss</span>
          </h1>
          <p className="mt-4 text-blue-100 max-w-2xl text-lg">
            Your trusted IT &amp; cloud solutions partner since {FACTS.foundedYear}.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-3xl font-bold text-[oklch(0.6_0.16_245)]">{s.value}</p>
                <p className="text-sm text-slate-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 aspect-square flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-7xl font-black text-[oklch(0.6_0.16_245)]">{FACTS.experienceYears}+</p>
                  <p className="text-xl font-semibold text-slate-600 mt-2">Years of Experience</p>
                  <p className="text-sm text-slate-400 mt-1">Since {FACTS.foundedYear}</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-[oklch(0.77_0.17_66)]">About Us</span>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2 mb-6">
                About Us — <span className="text-[oklch(0.6_0.16_245)]">Techbliss Solutions</span>
              </h2>
              <p className="text-slate-600 text-lg mb-6">
                At Techbliss Solutions, we revolutionize business operations with cutting-edge digital solutions tailored to your needs. Our expertise covers cloud computing, digital transformation, IT services, and cybersecurity.
              </p>
              <div className="flex flex-col gap-3 mb-8">
                <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50">
                  <CheckCircle2 className="text-[oklch(0.6_0.16_245)] shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-slate-800">Certified Company</p>
                    <p className="text-sm text-slate-500">Best Provide Skills Services</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl bg-blue-50">
                  <CheckCircle2 className="text-[oklch(0.6_0.16_245)] shrink-0" size={20} />
                  <div>
                    <p className="font-semibold text-slate-800">Expert Team</p>
                    <p className="text-sm text-slate-500">100% Expert Team</p>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-2 bg-[oklch(0.6_0.16_245)] text-white px-5 py-3 rounded-xl font-semibold hover:bg-[oklch(0.43_0.15_258)] transition-colors"
                >
                  <Phone size={18} />
                  Call Us: {PHONE}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-[oklch(0.77_0.17_66)]">Why Choose Us</span>
              <h2 className="text-3xl font-bold text-slate-900 mt-2 mb-4">
                Your Trusted IT &amp; Cloud Solutions Partner
              </h2>
              <p className="text-slate-600 mb-8">
                At Techbliss Solution, we provide expert services to enhance business productivity and growth:
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SERVICES.map((s) => (
                  <div key={s} className="flex items-center gap-2 text-slate-700">
                    <CheckCircle2 size={16} className="text-[oklch(0.6_0.16_245)] shrink-0" />
                    <span className="text-sm">{s}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-blue-700 p-8 text-white">
              <h3 className="text-2xl font-bold mb-3">Ready to Transform Your Business?</h3>
              <p className="text-blue-100 mb-6">
                Talk to our team about Google Workspace, Microsoft 365, cloud, or AI automation — no obligation, just a clear plan.
              </p>
              <button
                onClick={() => openLead("About Page - Talk to Us")}
                className="w-full bg-white text-[oklch(0.6_0.16_245)] font-semibold py-3 rounded-xl hover:bg-blue-50 transition-colors"
              >
                Talk to Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-[oklch(0.43_0.15_258)]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-sm font-semibold uppercase tracking-wide text-[oklch(0.77_0.17_66)]">Customer Feedback</span>
            <h2 className="text-3xl font-bold text-white mt-2">
              What Happy Clients Say About Us
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white"
              >
                <p className="text-blue-100 text-sm leading-relaxed mb-4">"{t.quote}"</p>
                <p className="font-semibold">{t.name}</p>
                <p className="text-blue-200 text-sm">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-3">Ready to Work With TechBliss?</h2>
          <p className="text-slate-500 mb-8">
            Talk to our team about Google Workspace, Microsoft 365, cloud, or AI automation — no obligation, just a clear plan.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => openLead("About Page - CTA")}
              className="bg-[oklch(0.6_0.16_245)] text-white font-semibold px-8 py-3 rounded-xl hover:bg-[oklch(0.43_0.15_258)] transition-colors"
            >
              Talk to Us
            </button>
            <a
              href={PHONE_HREF}
              className="flex items-center justify-center gap-2 border-2 border-[oklch(0.6_0.16_245)] text-[oklch(0.6_0.16_245)] font-semibold px-8 py-3 rounded-xl hover:bg-blue-50 transition-colors"
            >
              <Phone size={18} />
              Call {PHONE}
            </a>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
