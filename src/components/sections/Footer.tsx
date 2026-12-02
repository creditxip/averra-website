import { Wordmark } from "@/components/ui/wordmark";
import { NAV_LINKS } from "./Navbar";

const SERVICES = [
  { label: "School platform", href: "/#platform" },
  { label: "Website creation", href: "/#website-creation" },
  { label: "Website optimization", href: "/#website-optimization" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-hairline-dark bg-navy text-on-dark">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr] lg:items-start">
        <div>
          <Wordmark tone="light" />
          <p className="mt-3 max-w-xs text-sm text-on-dark-muted">
            The Modern School Experience, Powered by AI.
          </p>
        </div>
        <nav aria-label="Services">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark">Services</p>
          <ul className="mt-4 space-y-3 text-sm text-on-dark-muted">
            {SERVICES.map((item) => (
              <li key={item.label}>
                <a href={item.href} className="transition-colors hover:text-on-dark">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-on-dark">
            On this page
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm text-on-dark-muted">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-on-dark">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-hairline-dark">
        <p className="mx-auto max-w-6xl px-6 py-6 text-xs text-on-dark-muted">
          © 2026 AVERRA. All product demonstrations on this site use simulated data.
        </p>
      </div>
    </footer>
  );
}
