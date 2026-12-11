import { motion, useScroll, useSpring } from "framer-motion";
import { Phone } from "lucide-react";
import { nav, PHONE, PHONE_HREF, openLead } from "@/content/home";

export function Header() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left btn-primary" />
      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <div className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full py-2.5 pl-5 pr-2.5">
          <a href="/" aria-label="TechBliss home"><img src="/logo/logo.png" alt="TechBliss" width={150} height={36} className="h-8 w-auto" /></a>
          <nav className="hidden gap-7 text-sm font-medium text-ink lg:flex">
            {nav.map((n) => <a key={n} href="#what-we-do" className="transition-colors hover:text-primary">{n}</a>)}
          </nav>
          <div className="flex items-center gap-3">
            <a href={PHONE_HREF} className="hidden items-center gap-2 text-sm font-medium text-deep md:flex"><Phone size={15} />{PHONE}</a>
            <button onClick={() => openLead("Header - Get a Quote")} className="btn-primary rounded-full px-5 py-2.5 font-heading text-sm font-semibold">Get a Quote</button>
          </div>
        </div>
      </header>
    </>
  );
}
