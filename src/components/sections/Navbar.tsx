import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Wordmark } from "@/components/ui/wordmark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const NAV_LINKS: { label: string; href: string; show?: "lg" | "xl" }[] = [
  { label: "Platform", href: "/#platform" },
  { label: "Teachers", href: "/#teachers" },
  { label: "Families", href: "/#families" },
  { label: "AI", href: "/#ai" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Trust", href: "/#trust" },
  { label: "Try the interactive demo", href: "/demo", show: "lg" },
  { label: "Book a demo", href: "/book#book", show: "xl" },
];

function desktopLinkClass(show?: "lg" | "xl") {
  if (show === "xl") return "hidden xl:list-item";
  if (show === "lg") return "hidden lg:list-item";
  return undefined;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "glass fixed inset-x-0 top-0 z-40 border-b transition-colors",
        scrolled ? "border-hairline" : "border-transparent",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6"
      >
        <a href="/#top" aria-label="AVERRA home">
          <Wordmark />
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href} className={desktopLinkClass(l.show)}>
              <a
                href={l.href}
                className="whitespace-nowrap rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Button variant="hero" size="sm" className="hidden h-9 px-4 sm:inline-flex" asChild>
            <a href="/book">Schedule a Demo</a>
          </Button>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-hairline md:hidden"
          >
            <ul className="flex flex-col px-6 py-4">
              {NAV_LINKS.filter((l) => l.href === "/demo" || !l.show).map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block whitespace-nowrap py-3 text-lg font-medium tracking-tight"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <Button variant="hero" size="xl" className="w-full" asChild>
                  <a href="/book" onClick={() => setOpen(false)}>
                    Schedule a Demo
                  </a>
                </Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
