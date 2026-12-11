import type { ReactNode } from "react";
import { Header } from "@/components/home/Header";
import { Footer, LeadModal } from "@/components/home/Sections";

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
