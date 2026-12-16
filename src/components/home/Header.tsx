import { useEffect, useId, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import * as Menu from "@radix-ui/react-navigation-menu";
import { ChevronDown, Menu as MenuIcon, Phone, X } from "lucide-react";
import { openLead, PHONE, PHONE_HREF } from "@/content/home";
import { navigation, type NavigationItem } from "@/content/navigation";

const linkStyle = "block rounded-lg px-2.5 py-2 text-sm text-ink hover:bg-primary/10 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary";
const quoteStyle = "btn-primary rounded-full px-5 py-2.5 font-heading text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary";

function NavigationLinks({ items, mobile = false }: { items: NavigationItem[]; mobile?: boolean }) {
  const groupId = useId();
  const itemStyle = mobile ? `${linkStyle} flex min-h-11 items-center px-3 [overflow-wrap:anywhere]` : linkStyle;
  return (
    <ul className={mobile ? "space-y-1" : "space-y-0.5"}>
      {items.map(({ label, href, children }) => (
        <li key={label}>
          {href && <a className={itemStyle} href={href}>{label}</a>}
          {children && (
            <details name={groupId} className={`navigation-disclosure rounded-lg ${mobile ? "border border-border open:bg-surface" : "border-l border-primary/20 pl-2"}`}>
              <summary className={`${itemStyle} flex ${mobile ? "" : "min-h-10"} cursor-pointer list-none items-center justify-between gap-2 [&::-webkit-details-marker]:hidden`}>
                {href ? `Explore ${label}` : label}
                <ChevronDown aria-hidden="true" className="size-4 shrink-0 motion-safe:transition-transform" />
              </summary>
              {mobile ? <div className="border-t border-border px-2 py-1"><NavigationLinks items={children} mobile /></div> : <NavigationLinks items={children} />}
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}

function DesktopNavigation() {
  const [active, setActive] = useState<string>("");
  const triggers = useRef(new Map<string, HTMLButtonElement>());

  return (
    <Menu.Root aria-label="Primary navigation" className="hidden lg:block" delayDuration={120} value={active} onValueChange={setActive} onKeyDownCapture={(event) => {
      if (event.key !== "Escape" || !active) return;
      event.preventDefault();
      event.stopPropagation();
      triggers.current.get(active)?.focus();
      setActive("");
    }}>
      <Menu.List className="flex items-center gap-0.5 xl:gap-2">
        {navigation.map(({ label, href, children }) => (
          <Menu.Item key={label} value={label}>
            {children ? (
              <>
                <Menu.Trigger ref={(trigger) => {
                  if (trigger) triggers.current.set(label, trigger);
                  else triggers.current.delete(label);
                }} className={`${linkStyle} group inline-flex cursor-pointer items-center gap-1 font-medium data-[state=open]:bg-primary/10 data-[state=open]:text-primary`}>
                  {label}<ChevronDown aria-hidden="true" className="size-3.5 group-data-[state=open]:rotate-180" />
                </Menu.Trigger>
                <Menu.Content className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl border border-border bg-background p-4 shadow-soft motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in-0">
                  {children.every((item) => !item.href && item.children) ? (
                    <ul className="grid w-[min(61rem,calc(100vw-4rem))] grid-cols-4 gap-3 divide-x divide-border">
                      {children.map((group) => (
                        <li key={group.label} className="min-w-0 pr-3">
                          <p className="mb-2 px-2.5 font-heading text-base font-bold text-deep">{group.label}</p>
                          <NavigationLinks items={group.children ?? []} />
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="min-w-56"><NavigationLinks items={children} /></div>
                  )}
                </Menu.Content>
              </>
            ) : href && <Menu.Link className={linkStyle} href={href}>{label}</Menu.Link>}
          </Menu.Item>
        ))}
      </Menu.List>
      <div className="pointer-events-none absolute inset-x-0 top-full flex justify-center px-2 pt-2">
        <Menu.Viewport className="pointer-events-auto min-w-0" />
      </div>
    </Menu.Root>
  );
}

function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const quoteAfterClose = useRef(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open navigation" className="grid size-11 place-items-center rounded-full text-deep hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary lg:hidden">
        <MenuIcon aria-hidden="true" size={22} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="mobile-navigation-overlay fixed inset-0 z-[60] bg-deep/55" />
        <Dialog.Content
          aria-modal="true"
          aria-describedby={undefined}
          onCloseAutoFocus={() => {
            if (!quoteAfterClose.current) return;
            quoteAfterClose.current = false;
            requestAnimationFrame(() => openLead("Header - Get a Quote"));
          }}
          className="mobile-navigation-panel fixed inset-y-0 right-0 z-[60] flex h-dvh w-full max-w-sm flex-col overflow-hidden bg-background shadow-xl"
        >
          <div className="flex shrink-0 items-center justify-between border-b px-4 py-3">
            <Dialog.Title className="font-heading text-xl font-bold text-deep">Navigation</Dialog.Title>
            <Dialog.Close aria-label="Close navigation" className="grid size-11 place-items-center rounded-full text-deep hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary">
              <X aria-hidden="true" size={22} />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile navigation" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-3" onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a[href]")) setOpen(false);
          }}>
            <NavigationLinks items={navigation} mobile />
          </nav>
          <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <a className={`${linkStyle} flex min-h-11 items-center gap-1.5 whitespace-nowrap`} href={PHONE_HREF}><Phone aria-hidden="true" size={15} />{PHONE}</a>
            <button type="button" className={`${quoteStyle} min-h-11`} onClick={() => { quoteAfterClose.current = true; setOpen(false); }}>Get a Quote</button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function Header() {
  const { scrollYProgress } = useScroll();
  const x = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <motion.div aria-hidden="true" style={{ scaleX: x }} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left btn-primary" />
      <header className="fixed inset-x-0 top-3 z-50 px-4">
        <div className="glass relative mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full py-2.5 pl-5 pr-2.5">
          <a href="/" aria-label="TechBliss home" className="shrink-0 rounded focus-visible:outline-2 focus-visible:outline-primary"><img src="/logo/logo.png" alt="TechBliss" width={150} height={36} className="h-8 w-auto" /></a>
          <DesktopNavigation />
          <div className="flex shrink-0 items-center gap-2 xl:gap-3">
            <a href={PHONE_HREF} className="hidden items-center gap-2 rounded text-sm font-medium text-deep focus-visible:outline-2 focus-visible:outline-primary xl:flex"><Phone aria-hidden="true" size={15} />{PHONE}</a>
            <button type="button" onClick={() => openLead("Header - Get a Quote")} className={`${quoteStyle} hidden sm:block`}>Get a Quote</button>
            <MobileNavigation />
          </div>
        </div>
      </header>
    </>
  );
}
