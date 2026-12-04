import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { illustrativeNoteValue } from "../model";
import { IMPLEMENTATION_FEE_HIGHER, PLANS } from "@/components/pricing/plans";
import { SectionIntro } from "./TeacherSection";
import { TrustedBy } from "./TrustedBy";
import { cn } from "@/lib/utils";

const ROLES = ["Student", "Parent", "Teacher", "Administrator"] as const;
type PrivacyRole = (typeof ROLES)[number];

const MATRIX: { item: string; see: Record<PrivacyRole, string> }[] = [
  {
    item: "Own classwork",
    see: { Student: "Yes", Parent: "If the school allows", Teacher: "Yes", Administrator: "No" },
  },
  {
    item: "Grades",
    see: { Student: "Own", Parent: "If the school allows", Teacher: "Their classes", Administrator: "School summary" },
  },
  {
    item: "Family notes",
    see: { Student: "No", Parent: "Their child", Teacher: "The ones they send", Administrator: "Activity only" },
  },
  {
    item: "Wellbeing queue",
    see: { Student: "No", Parent: "No", Teacher: "If permitted", Administrator: "Designated staff" },
  },
];

const LIFECYCLE = [
  ["Collect", "The school decides what is collected: classwork, notes, and school-approved sources."],
  ["Use", "Each role sees only what that role permits. The helper uses sources the school approves."],
  ["Retain", "Retention periods are something your school can configure."],
  ["Delete", "A school can ask for an export or a deletion. A person reviews the request."],
] as const;

export function SafetySection() {
  const [role, setRole] = useState<PrivacyRole>("Teacher");
  const [step, setStep] = useState<(typeof LIFECYCLE)[number][0]>("Collect");
  const [days, setDays] = useState(90);
  const [exportAsked, setExportAsked] = useState(false);
  const [deleteAsked, setDeleteAsked] = useState(false);
  const [familyGrades, setFamilyGrades] = useState(true);
  const [helperOn, setHelperOn] = useState(true);
  const life = LIFECYCLE.find((item) => item[0] === step) ?? LIFECYCLE[0];

  return (
    <div data-section="safety" className="mx-auto max-w-3xl space-y-4">
      <SectionIntro
        kicker="Safety"
        title="Who sees what."
        text="Designed with student privacy in mind. Ask us for our privacy and security documentation. This screen uses sample settings."
      />
      <div className="rounded-2xl border border-hairline bg-card p-4">
        <p className="text-sm font-semibold">Who can see what</p>
        <div className="mt-3 flex flex-wrap gap-1" role="group" aria-label="Role">
          {ROLES.map((item) => (
            <button key={item} type="button" aria-pressed={role === item} onClick={() => setRole(item)} className={cn("rounded-full px-3 py-1 text-xs", role === item ? "bg-navy text-on-dark" : "border border-hairline")}>{item}</button>
          ))}
        </div>
        <ul className="mt-3 space-y-2 text-sm">
          {MATRIX.map((row) => (
            <li key={row.item} className="flex items-center justify-between gap-3 rounded-xl bg-muted/50 px-3 py-2">
              <span>{row.item}</span>
              <span className="font-medium">{row.see[role]}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-hairline bg-card p-4">
        <p className="text-sm font-semibold">Data lifecycle · sample</p>
        <div className="mt-3 flex flex-wrap gap-1">
          {LIFECYCLE.map(([label]) => (
            <button key={label} type="button" aria-pressed={step === label} onClick={() => setStep(label)} className={cn("rounded-full px-3 py-1 text-xs", step === label ? "bg-navy text-on-dark" : "border border-hairline")}>{label}</button>
          ))}
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{life[1]}</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-hairline bg-card p-4 text-sm">
          <p className="font-semibold">What the helper can use</p>
          <p className="mt-2 text-muted-foreground">Class material the school approves, and the assignment the student is working on.</p>
        </div>
        <div className="rounded-2xl border border-hairline bg-card p-4 text-sm">
          <p className="font-semibold">What stays out</p>
          <p className="mt-2 text-muted-foreground">Other students' private notes, and anything the school has not approved as a source.</p>
        </div>
      </div>
      <div className="rounded-2xl border border-hairline bg-card p-4">
        <p className="text-sm font-semibold">School controls · sample</p>
        <label className="mt-3 block text-sm" htmlFor="retention-days">Retention period: {days} days</label>
        <input id="retention-days" type="range" min={30} max={365} step={30} value={days} onChange={(event) => setDays(Number(event.target.value))} className="mt-2 w-full accent-[var(--lavender)]" />
        <p className="mt-2 text-xs text-muted-foreground">Privacy by default, with retention periods your school can configure.</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="rounded-full border border-hairline px-3 py-1.5 text-sm" onClick={() => setExportAsked(true)}>{exportAsked ? "Export requested · sample" : "Request an export"}</button>
          <button type="button" className="rounded-full border border-hairline px-3 py-1.5 text-sm" onClick={() => setDeleteAsked(true)}>{deleteAsked ? "Delete requested · sample" : "Request a deletion"}</button>
        </div>
        <ul className="mt-3 space-y-1 text-xs text-muted-foreground">
          <li>Sample log · Teacher opened a family note</li>
          <li>Sample log · Student asked the helper for a hint</li>
          <li>Sample log · Administrator left the allowance unchanged</li>
        </ul>
      </div>
      <div className="rounded-2xl border border-hairline bg-card p-4">
        <p className="text-sm font-semibold">Family controls · sample</p>
        <button type="button" aria-pressed={familyGrades} className="mt-2 block text-sm" onClick={() => setFamilyGrades((value) => !value)}>{familyGrades ? "Family can see grades" : "Family cannot see grades"}</button>
        <button type="button" aria-pressed={helperOn} className="mt-1 block text-sm" onClick={() => setHelperOn((value) => !value)}>{helperOn ? "Study helper allowed" : "Study helper off for this student"}</button>
        <p className="mt-2 text-xs text-muted-foreground">Schools control what families can view, per student and per data type.</p>
      </div>
      <ul className="space-y-2 text-sm text-muted-foreground">
        <li>Role-based access. Students, families, teachers, and administrators each see only what their role permits.</li>
        <li>Designed for SSO-ready sign-in, encrypted connections, and session controls.</li>
        <li>No selling of student data, and no use of student data for advertising.</li>
        <li>The school decides what the helper can use, and remains in control of its data.</li>
        <li>Answers stay grounded in school-approved sources. AI-generated text is labeled. A person reviews family-facing drafts.</li>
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

const VALUE_ROLES = [
  ["Teacher", "One note instead of a separate email, with a draft you still approve."],
  ["Family", "The same note on the phone, with a reply and a read receipt."],
  ["Student", "Help that stays inside class material, with a person if they are struggling."],
  ["Administrator", "A cap, a pause switch, and a queue a person can clear."],
  ["Cost control", "An allowance the school sets. Use can be paused at the cap."],
] as const;

export function ValueSection() {
  const [teachers, setTeachers] = useState(12);
  const [notes, setNotes] = useState(8);
  const [minutes, setMinutes] = useState(6);
  const [rate, setRate] = useState(45);
  const result = illustrativeNoteValue(teachers, notes, minutes, rate);
  return (
    <div data-section="value" className="mx-auto max-w-3xl">
      <SectionIntro
        kicker="Value"
        title="What changes for each role."
        text="Illustrative estimate, not a promise. Nothing here is a measured result from a school."
      />
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {VALUE_ROLES.map(([title, text]) => (
          <li key={title} className="rounded-2xl border border-hairline bg-card p-4">
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-hairline p-4 text-sm">
          <p className="font-semibold">Before</p>
          <p className="mt-2 text-muted-foreground">A note in email, a grade in another tool, and a student using an outside helper.</p>
        </div>
        <div className="rounded-2xl border border-hairline bg-lavender-soft/60 p-4 text-sm">
          <p className="font-semibold">With AVERRA</p>
          <p className="mt-2 text-muted-foreground">The note, the phone, and the helper follow the school's rules. A person still approves.</p>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-hairline bg-card p-5">
        <p className="text-sm font-semibold">Illustrative estimate, not a promise</p>
        <NumberField id="roi-teachers" label="Teachers" value={teachers} min={1} max={80} onChange={setTeachers} />
        <NumberField id="roi-notes" label="Notes per week" value={notes} min={1} max={40} onChange={setNotes} />
        <NumberField id="roi-minutes" label="Minutes per note" value={minutes} min={1} max={30} onChange={setMinutes} />
        <NumberField id="roi-rate" label="Hourly cost ($)" value={rate} min={0} max={150} onChange={setRate} />
        <p className="mt-4 text-sm text-muted-foreground">Illustrative hours a year on these notes</p>
        <p className="text-3xl font-semibold tabular-nums">{Math.round(result.hours).toLocaleString("en-US")}</p>
        <p className="mt-2 text-sm text-muted-foreground">Illustrative labor figure from your hourly cost</p>
        <p className="text-3xl font-semibold tabular-nums">${Math.round(result.labor).toLocaleString("en-US")}</p>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
        Illustrative estimate based on the figures and assumptions you enter. Not a quote or a guarantee of savings.
      </p>
      <div className="mt-4">
        <p className="text-sm font-semibold">What your school gets</p>
        <ul className="mt-2 grid gap-2 sm:grid-cols-3">
          {PLANS.map((plan) => (
            <li key={plan.name} className="rounded-2xl border border-hairline p-3 text-sm">
              <p className="font-semibold">{plan.name}</p>
              <p className="mt-1 text-muted-foreground">Implementation starting at {plan.impl}</p>
              <p className="text-muted-foreground">{plan.monthly.startsWith("$") ? `Monthly starting at ${plan.monthly}` : plan.monthly}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-muted-foreground">{IMPLEMENTATION_FEE_HIGHER}</p>
        <a href="/#pricing" className="mt-2 inline-flex text-sm font-medium text-lavender">See starting prices</a>
      </div>
      <Button variant="hero" className="mt-6 h-11 rounded-full px-5" asChild>
        <a href="/book">Book a time <ArrowRight aria-hidden /></a>
      </Button>
    </div>
  );
}

function NumberField({ id, label, value, min, max, onChange }: { id: string; label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return (
    <label htmlFor={id} className="mt-3 block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="tabular-nums">{value}</span></span>
      <input id={id} type="range" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} className="mt-1 w-full accent-[var(--lavender)]" />
    </label>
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
