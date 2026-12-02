import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SCENARIOS, illustrativeHours, type ScenarioId } from "../model";
import { IMPLEMENTATION_FEE_HIGHER } from "@/components/pricing/plans";
import { SectionIntro } from "./TeacherSection";
import { TrustedBy } from "./TrustedBy";

export function SafetySection() {
  const points = [
    [
      "Privacy by design",
      "Student work and family notes stay with the school. The demo on this page uses fictional sample data only.",
    ],
    [
      "Data controls",
      "A school can pause the helper, limit subjects, and require a person to review family-facing drafts.",
    ],
    [
      "Human oversight",
      "AI drafts wait for a teacher or administrator. The product is designed with student privacy in mind.",
    ],
  ];
  return (
    <div data-section="safety" className="mx-auto max-w-3xl">
      <SectionIntro
        kicker="Safety"
        title="A person stays in the loop."
        text="Designed with student privacy in mind. Ask us about our security practices."
      />
      <ul className="mt-6 grid gap-3">
        {points.map(([title, text]) => (
          <li key={title} className="rounded-2xl border border-hairline bg-card p-4">
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

const STEPS = [
  ["Discover", "We learn how notes, classes, and families work today."],
  ["Configure", "Branding, roles, and the AI allowance are set with you."],
  ["Train", "Teachers and front office staff practice on sample data."],
  ["Go live", "You decide when families see it."],
];

export function OnboardingSection() {
  return (
    <div data-section="onboarding" className="mx-auto max-w-3xl">
      <SectionIntro
        kicker="Onboarding"
        title="We set it up with you."
        text="Integrations are scoped during onboarding. Implementation fees stay starting at the prices on the pricing page."
      />
      <ol className="mt-6 space-y-3">
        {STEPS.map(([title, text], index) => (
          <li key={title} className="flex gap-4 rounded-2xl border border-hairline bg-card p-4">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-navy text-sm font-semibold text-on-dark">
              {index + 1}
            </span>
            <div>
              <p className="text-sm font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-muted-foreground">{IMPLEMENTATION_FEE_HIGHER}</p>
      <a href="/#pricing" className="mt-3 inline-flex text-sm font-medium text-lavender">
        See starting prices
      </a>
    </div>
  );
}

export function ValueSection() {
  const [hours, setHours] = useState(6);
  const [scenario, setScenario] = useState<ScenarioId>("moderate");
  const returned = illustrativeHours(hours, scenario);
  return (
    <div data-section="value" className="mx-auto max-w-3xl">
      <SectionIntro
        kicker="Value"
        title="Hours, as an illustration."
        text="Move the inputs. This is not a measured result, a quote, or a guarantee."
      />
      <div className="mt-6 rounded-2xl border border-hairline bg-card p-5">
        <label htmlFor="hours-week" className="text-sm font-medium">
          Hours a week on family updates: {hours}
        </label>
        <input
          id="hours-week"
          type="range"
          min={1}
          max={20}
          value={hours}
          onChange={(event) => setHours(Number(event.target.value))}
          className="mt-3 w-full accent-[var(--lavender)]"
        />
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Illustration">
          {SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={scenario === item.id}
              onClick={() => setScenario(item.id)}
              className="rounded-full border border-hairline px-3 py-1 text-xs"
            >
              {item.label}
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          Illustrative hours over 40 school weeks
        </p>
        <p className="mt-1 text-4xl font-semibold tracking-tight tabular-nums">
          {Math.round(returned).toLocaleString("en-US")}
        </p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Illustrative estimate based on the figures and assumptions you enter. Not a quote or a
        guarantee of savings. Actual results and AVERRA pricing depend on enrollment, AI usage,
        integrations, customization, support requirements and implementation scope.
      </p>
    </div>
  );
}

export function BookSection() {
  return (
    <div
      data-section="book"
      data-tone="dark"
      className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-navy px-6 py-14 text-center text-on-dark sm:px-10"
    >
      <p className="text-sm font-medium text-mint">Westbrook Academy was a sample</p>
      <h2 className="text-display mt-3 text-4xl sm:text-5xl">See it for your school.</h2>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-on-dark/75">
        Thirty minutes on the live calendar. Your teachers, your families, your students.
      </p>
      <Button variant="hero" size="xl" className="mt-8 rounded-full" asChild>
        <a href="/book">
          Book a time <ArrowRight aria-hidden />
        </a>
      </Button>
      <TrustedBy tone="dark" />
    </div>
  );
}
