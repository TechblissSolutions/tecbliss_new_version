import * as Dialog from "@radix-ui/react-dialog";
import { useEffect, useRef, useState } from "react";
import { X, Phone } from "lucide-react";
import { PHONE, PHONE_HREF } from "@/content/home";
import { useLeadSubmission } from "@/hooks/use-lead-submission";

const popupSessionKey = "techbliss-enquiry-shown";

export function LeadModal() {
  const [session, setSession] = useState<{ source: string; id: number } | null>(null);
  const nextId = useRef(0);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function show(source: string) {
      returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setSession({ source, id: ++nextId.current });
      try { sessionStorage.setItem(popupSessionKey, "1"); } catch { /* The manual enquiry remains available. */ }
    }

    const manual = (event: Event) => show((event as CustomEvent<string>).detail);
    window.addEventListener("open-lead", manual);
    const timeout = window.setTimeout(() => {
      try {
        if (sessionStorage.getItem(popupSessionKey)) return;
      } catch {
        return;
      }
      const chat = (window as Window & { leadConnector?: { chatWidget?: { isActive?: () => boolean } } }).leadConnector?.chatWidget;
      if (document.visibilityState !== "visible" || document.querySelector('[aria-modal="true"], iframe[data-video-player="manual"]') || chat?.isActive?.()) return;
      if (document.activeElement?.matches("input, textarea, select, [contenteditable]")) return;
      show("Automatic quote popup");
    }, 5_000);

    return () => {
      window.removeEventListener("open-lead", manual);
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <Dialog.Root open={session !== null} onOpenChange={(open) => { if (!open) setSession(null); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in" />
        <Dialog.Content
          aria-modal="true"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            if (returnFocus.current?.isConnected) returnFocus.current.focus();
          }}
          className="glass fixed inset-0 z-[70] m-auto h-fit max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-[28px] bg-background p-8 motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:fade-in"
        >
          <Dialog.Title className="mb-4 pr-8 font-heading text-2xl font-bold text-ink">Get a quote</Dialog.Title>
          <Dialog.Close aria-label="Close" className="absolute right-3 top-3 inline-flex size-11 items-center justify-center rounded-full text-muted-foreground focus-visible:outline-2 focus-visible:outline-primary"><X /></Dialog.Close>
          {session && <LeadForm key={session.id} source={session.source} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function LeadForm({ source }: { source: string }) {
  const { submit, sent, submitting, error } = useLeadSubmission(source);
  if (sent) {
    return <div role="status" className="py-8 text-center"><p className="font-heading text-xl font-semibold text-ink">Enquiry sent</p></div>;
  }
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="name" required aria-label="Your name" placeholder="Your name" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
      <input name="phone" required type="tel" aria-label="Phone" placeholder="Phone" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
      <input name="email" required type="email" aria-label="Work email" placeholder="Work email" className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
      <textarea name="message" aria-label="What do you need?" placeholder="What do you need?" rows={3} className="w-full rounded-xl border bg-background px-4 py-3 outline-none focus:border-primary" />
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <button type="submit" disabled={submitting} className="btn-primary w-full rounded-full py-3.5 font-heading font-semibold disabled:opacity-60">
        {submitting ? "Sending…" : "Send enquiry"}
      </button>
      <a href={PHONE_HREF} className="flex items-center justify-center gap-2 pt-1 text-sm text-deep"><Phone size={14} />Or call {PHONE}</a>
    </form>
  );
}
