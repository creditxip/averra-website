import type { ReactNode } from "react";
import { BackgroundOrbs } from "@/components/orbs/BackgroundOrbs";
import { DemoRequestProvider } from "@/context/DemoRequestContext";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Shared chrome: demo-request modal, fixed orbs, nav, and footer. */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <DemoRequestProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main" className="relative z-10">
        <BackgroundOrbs />
        {children}
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </DemoRequestProvider>
  );
}
