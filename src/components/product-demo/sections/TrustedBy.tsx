import { PARTNER_SCHOOLS } from "@/components/school-logos/schools";

/** First six schools in the public strip. Same names, assets, and heading. */
export const DEMO_TRUSTED_SCHOOLS = PARTNER_SCHOOLS.slice(0, 6);

export function TrustedBy({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <section aria-labelledby="demo-trusted-title" className="mt-8">
      <h2
        id="demo-trusted-title"
        className={tone === "dark" ? "text-display text-2xl text-on-dark" : "text-display text-2xl"}
      >
        Trusted by leading independent schools
      </h2>
      <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {DEMO_TRUSTED_SCHOOLS.map((school) => (
          <li key={school.name}>
            <figure className="flex h-28 flex-col items-center justify-center rounded-2xl border border-hairline bg-card px-3">
              <img src={school.src} alt="" className="h-12 w-full object-contain" />
              <figcaption className="mt-2 line-clamp-2 text-center text-[11px] leading-snug text-muted-foreground">
                {school.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
