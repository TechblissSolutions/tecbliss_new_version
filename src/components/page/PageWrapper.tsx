import type { ReactNode } from "react";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Sections";
import { LeadModal } from "@/components/home/LeadModal";

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <main className="overflow-x-clip">
      <Header />
      {children}
      <Footer />
      <LeadModal />
    </main>
  );
}
