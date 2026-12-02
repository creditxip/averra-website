import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Shown when the private link is missing or no longer valid. No product UI. */
export function DemoLocked() {
  return (
    <section className="relative min-h-[100svh] px-6 pb-24 pt-32" data-tone="light">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto max-w-lg text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lavender">AVERRA</p>
        <h1 className="text-display mt-4 text-4xl sm:text-5xl">
          This demo is shared by invitation.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Book a time and we'll send you a private link.
        </p>
        <Button variant="hero" size="xl" className="mt-8 rounded-full" asChild>
          <a href="/book">
            Book a time
            <ArrowRight aria-hidden />
          </a>
        </Button>
      </div>
    </section>
  );
}
