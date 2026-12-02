import { ArrowRight, Check, Gauge, LayoutTemplate } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionShell } from "@/components/ui/section-shell";

const CREATION = [
  "A new public website for your school",
  "Pages a visiting family can follow",
  "An admissions and enrollment pathway, from first look to how to inquire",
  "Room for news, dates, and program pages your staff can update",
];

const OPTIMIZATION = [
  "Speed",
  "Mobile experience",
  "Clearer navigation and page content",
  "Accessibility basics: readable type, keyboard access, and labeled controls",
  "Admissions and enrollment pathways on the site you already have",
  "SEO basics: titles, headings, and links that say where they go",
  "A practical way for staff to keep content current",
];

export function WebsitesSection() {
  return (
    <SectionShell
      id="websites"
      eyebrow="Website services"
      title="Your School's Website, Created or Improved."
    >
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        AVERRA builds new school websites and improves the ones you already have. This is the public
        site families find before they have an account. It is separate from the AVERRA portal and
        apps.
      </p>
      <p className="mt-4 text-sm font-medium text-foreground">
        Scoped to your school, custom quote.
      </p>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div className="grid gap-4">
          <ServiceCard
            id="website-creation"
            icon={LayoutTemplate}
            title="Website creation"
            lede="A new school website, planned around how families actually look for a school."
            items={CREATION}
          />
          <ServiceCard
            id="website-optimization"
            icon={Gauge}
            title="Website optimization"
            lede="Improvements to a site you already have, focused on the basics that make it easier to use and easier to keep up to date."
            items={OPTIMIZATION}
          />
        </div>
        <PlanningSketch />
      </div>

      <Reveal className="mt-12 flex flex-col items-start gap-5 rounded-3xl border border-border bg-card/80 p-6 shadow-soft backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="max-w-xl">
          <p className="font-semibold tracking-tight">Scoped to your school, custom quote.</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            SEO work covers the basics of how pages are titled and structured. AVERRA does not
            guarantee rankings, placement, or traffic. Accessibility work covers the basics. It is
            not a certification.
          </p>
        </div>
        <Button variant="hero" size="xl" className="shrink-0" asChild>
          <a href="/book">
            Schedule a website conversation
            <ArrowRight aria-hidden />
          </a>
        </Button>
      </Reveal>
    </SectionShell>
  );
}

function ServiceCard({
  id,
  icon: Icon,
  title,
  lede,
  items,
}: {
  id: string;
  icon: typeof LayoutTemplate;
  title: string;
  lede: string;
  items: string[];
}) {
  return (
    <Reveal
      id={id}
      className="rounded-3xl border border-border bg-card/80 p-6 shadow-soft backdrop-blur sm:p-8"
    >
      <div className="grid size-10 place-items-center rounded-xl bg-lavender-soft text-lavender">
        <Icon className="size-5" aria-hidden />
      </div>
      <h3 id={`${id}-title`} className="mt-5 text-xl font-semibold tracking-tight">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{lede}</p>
      <ul className="mt-5 space-y-2.5 text-sm">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** Decorative planning frame. The caption is the only text assistive tech needs. */
function PlanningSketch() {
  return (
    <Reveal>
      <figure className="overflow-hidden rounded-3xl border border-border bg-card shadow-float">
        <div className="border-b border-border bg-cloud px-4 py-3" aria-hidden>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-slate/30" />
            <span className="size-2.5 rounded-full bg-slate/30" />
            <span className="size-2.5 rounded-full bg-slate/30" />
            <span className="ml-3 h-6 flex-1 rounded-full bg-muted" />
          </div>
        </div>
        <div className="p-5 sm:p-6" aria-hidden>
          <div className="flex flex-wrap gap-2">
            {["About", "Admissions", "Campus", "News"].map((item) => (
              <span
                key={item}
                className="rounded-full bg-lavender-soft px-3 py-1 text-xs font-medium text-navy"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-[1.25fr_0.75fr]">
            <div>
              <p className="text-xs font-medium text-lavender">Public website</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight text-navy">
                A front door families can follow.
              </p>
              <div className="mt-4 space-y-2">
                <div className="h-2.5 w-full rounded-full bg-muted" />
                <div className="h-2.5 w-4/5 rounded-full bg-muted" />
                <div className="h-2.5 w-3/5 rounded-full bg-muted" />
              </div>
              <div className="mt-5 inline-flex rounded-full bg-lavender px-4 py-2 text-xs font-semibold text-primary-foreground">
                Admissions pathway
              </div>
            </div>
            <div className="min-h-36 rounded-2xl bg-gradient-to-br from-lavender/30 to-mint/50 p-3">
              <div className="h-full rounded-xl border border-white/60 bg-white/45" />
            </div>
          </div>
        </div>
        <figcaption className="border-t border-border px-5 py-3 text-xs text-slate">
          A planning sketch. Not a client website, and not a result.
        </figcaption>
      </figure>
    </Reveal>
  );
}
