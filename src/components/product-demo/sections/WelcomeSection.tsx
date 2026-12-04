import { MessagesSquare, ShieldAlert, Sparkles, Unplug } from "lucide-react";
import type { SectionId } from "../model";
import { TrustedBy } from "./TrustedBy";

const GAPS = [
  {
    icon: Sparkles,
    title: "Teacher workload",
    text: "Progress notes, feedback, and family updates are rewritten in separate tools.",
  },
  {
    icon: MessagesSquare,
    title: "Parent gaps",
    text: "Families hear about a concern days later, or they do not hear at all.",
  },
  {
    icon: ShieldAlert,
    title: "Ungoverned student AI",
    text: "Students use outside tools with no school rules and no adult in the loop.",
  },
  {
    icon: Unplug,
    title: "Scattered tools",
    text: "Attendance, events, and messages sit in different places.",
  },
] as const;

const ROLES: { id: SectionId; title: string; text: string }[] = [
  { id: "teacher", title: "Teacher", text: "One note, one class view, comments you approve." },
  { id: "family", title: "Family", text: "The same note, on the phone, in the family's language." },
  {
    id: "student",
    title: "Student",
    text: "A helper that asks questions and stays inside class material.",
  },
  { id: "admin", title: "Administrator", text: "Usage, a cap, and a person who can pause it." },
];

export function WelcomeSection({ onOpen }: { onOpen: (id: SectionId) => void }) {
  return (
    <div data-section="overview" className="mx-auto max-w-3xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lavender">Overview</p>
      <h1 className="text-display mt-2 text-3xl sm:text-4xl">One place for the whole school.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
        Westbrook Academy is fictional. Sample data, for demonstration. The tour shows how a note, a
        helper, and a school rule can live together.
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {GAPS.map((gap) => (
          <li key={gap.title} className="rounded-2xl border border-hairline bg-card p-4">
            <gap.icon className="size-4 text-lavender" aria-hidden />
            <p className="mt-3 text-sm font-semibold">{gap.title}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{gap.text}</p>
          </li>
        ))}
      </ul>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {ROLES.map((role) => (
          <button
            key={role.id}
            type="button"
            onClick={() => onOpen(role.id)}
            className="rounded-2xl border border-hairline bg-card p-4 text-left transition-colors hover:border-lavender/50"
          >
            <p className="text-sm font-semibold">{role.title}</p>
            <p className="mt-1 text-sm text-muted-foreground">{role.text}</p>
          </button>
        ))}
      </div>
      <TrustedBy />
    </div>
  );
}
