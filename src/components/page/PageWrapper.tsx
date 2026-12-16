import type { ReactNode } from "react";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Sections";

interface PageWrapperProps {
  children: ReactNode;
  template?: "hub" | "city" | "pricing" | "comparison";
}

export function PageWrapper({ children, template }: PageWrapperProps) {
  return (
    <>
      <Header />
      <main className="overflow-x-clip" data-page-template={template}>
        {children}
      </main>
      <Footer />
    </>
  );
}
