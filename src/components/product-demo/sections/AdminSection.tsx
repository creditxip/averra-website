import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";
import { LaptopFrame } from "../LaptopFrame";
import { ANNOUNCEMENTS, AUDIT, EXPORT_ROWS, announcementDraft, type AdminPanel } from "../model";
import { SectionIntro } from "./TeacherSection";
import { useShared } from "../shared";

const PANELS: { id: AdminPanel; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "policy", label: "AI policy" },
  { id: "activity", label: "Activity" },
  { id: "people", label: "People" },
  { id: "wellbeing", label: "Wellbeing" },
  { id: "announce", label: "Announce" },
  { id: "reports", label: "Reports" },
];

const SUBJECTS = ["Biology", "Writing", "History"] as const;

export function AdminSection({
  panel,
  onPanel,
}: {
  panel: AdminPanel;
  onPanel: (panel: AdminPanel) => void;
}) {
  return (
    <div data-section="admin">
      <SectionIntro
        kicker="Administrator"
        title="The school stays in control."
        text="Sample figures for Westbrook Academy. Not a report from a live school."
      />
      <div
        className="mt-4 flex gap-1 overflow-x-auto"
        role="tablist"
        aria-label="Administrator tools"
      >
        {PANELS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={panel === item.id}
            onClick={() => onPanel(item.id)}
            className={cn(
              "shrink-0 rounded-full px-3 py-1.5 text-sm",
              panel === item.id ? "bg-navy font-medium text-on-dark" : "text-muted-foreground",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="mt-4">
        {panel === "overview" && <Overview />}
        {panel === "policy" && <Policy />}
        {panel === "activity" && <Activity />}
        {panel === "people" && <People />}
        {panel === "wellbeing" && <Wellbeing />}
        {panel === "announce" && <Announce />}
        {panel === "reports" && <Reports />}
      </div>
    </div>
  );
}

function Overview() {
  const [term, setTerm] = useState<"This term" | "Last term">("This term");
  const figures =
    term === "This term"
      ? [
          ["Family notes opened", "64%"],
          ["Students using the helper", "71%"],
          ["AI requests", "190"],
        ]
      : [
          ["Family notes opened", "58%"],
          ["Students using the helper", "66%"],
          ["AI requests", "154"],
        ];
  return (
    <LaptopFrame title="School overview">
      <div className="flex gap-1" role="group" aria-label="Term">
        {(["This term", "Last term"] as const).map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={term === item}
            onClick={() => setTerm(item)}
            className={cn(
              "rounded-full px-3 py-1 text-xs",
              term === item ? "bg-navy text-on-dark" : "text-muted-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {figures.map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-hairline p-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
              {label}
            </p>
            <p className="mt-2 text-3xl font-semibold tracking-tight">{value}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        Sample figures. They are not measured results from a customer.
      </p>
    </LaptopFrame>
  );
}

function Policy() {
  const [cap, setCap] = useState(800);
  const [paused, setPaused] = useState(false);
  const [subjects, setSubjects] = useState<string[]>(["Biology", "Writing"]);
  const [review, setReview] = useState(true);
  const spent = 486;
  const over = spent > cap;
  const status = paused
    ? "Student helper is paused"
    : over
      ? "Over the monthly cap — new requests would pause"
      : "Within the monthly allowance";
  return (
    <LaptopFrame title="AI policy">
      <p className="text-sm font-semibold">{status}</p>
      <p className="mt-1 text-sm text-muted-foreground">
        ${spent} of ${cap} this month · sample
      </p>
      <label className="mt-4 block text-sm font-medium" htmlFor="demo-cap">
        Monthly cap ${cap}
      </label>
      <Slider
        id="demo-cap"
        className="mt-3"
        aria-label="Monthly cap"
        min={400}
        max={1600}
        step={100}
        value={[cap]}
        onValueChange={(value) => setCap(value[0] ?? cap)}
      />
      <button
        type="button"
        aria-pressed={paused}
        className="mt-4 rounded-full border border-hairline px-3 py-1.5 text-sm"
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Helper paused" : "Pause the student helper"}
      </button>
      <fieldset className="mt-4">
        <legend className="text-sm font-medium">Allowed subjects</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SUBJECTS.map((subject) => {
            const on = subjects.includes(subject);
            return (
              <button
                key={subject}
                type="button"
                aria-pressed={on}
                className={cn(
                  "rounded-full border px-3 py-1 text-xs",
                  on ? "border-lavender bg-lavender-soft" : "border-hairline",
                )}
                onClick={() =>
                  setSubjects((current) =>
                    on ? current.filter((item) => item !== subject) : [...current, subject],
                  )
                }
              >
                {subject}
              </button>
            );
          })}
        </div>
      </fieldset>
      <p className="mt-3 text-sm">Allowed now: {subjects.length ? subjects.join(", ") : "none"}.</p>
      <button
        type="button"
        aria-pressed={review}
        className="mt-3 text-sm font-medium text-lavender"
        onClick={() => setReview((value) => !value)}
      >
        {review
          ? "A person reviews family-facing drafts before they send."
          : "Review rule off in this sample."}
      </button>
      <p className="mt-3 text-xs text-muted-foreground">
        Schools set a monthly allowance. Requests pause at the cap.
      </p>
    </LaptopFrame>
  );
}

function Activity() {
  const [role, setRole] = useState("All");
  const roles = ["All", "Teacher", "Student", "Parent", "Administrator"];
  const rows = AUDIT.filter((item) => role === "All" || item.role === role);
  return (
    <LaptopFrame title="Activity">
      <div className="flex flex-wrap gap-1" role="group" aria-label="Activity role">
        {roles.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={role === item}
            onClick={() => setRole(item)}
            className={cn(
              "rounded-full px-3 py-1 text-xs",
              role === item ? "bg-navy text-on-dark" : "text-muted-foreground",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {rows.map((item) => (
          <li key={item.id} className="rounded-xl border border-hairline px-3 py-2 text-sm">
            {item.text}
          </li>
        ))}
      </ul>
    </LaptopFrame>
  );
}

function People() {
  const [send, setSend] = useState(true);
  const [queue, setQueue] = useState(false);
  return (
    <LaptopFrame title="Roles">
      <p className="text-sm">Teacher · Ms. Elena Rivera. Sample role, not a directory.</p>
      <Toggle label="Send family notes" on={send} onClick={() => setSend((value) => !value)} />
      <Toggle
        label="View the wellbeing queue"
        on={queue}
        onClick={() => setQueue((value) => !value)}
      />
      <p className="mt-4 text-sm text-muted-foreground">
        {send ? "Teachers can send family notes." : "Teachers cannot send family notes."}{" "}
        {queue
          ? "They can open the wellbeing queue."
          : "The wellbeing queue stays with designated staff."}
      </p>
    </LaptopFrame>
  );
}

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="mt-3 flex w-full items-center justify-between rounded-xl border border-hairline px-3 py-2 text-sm"
    >
      <span>{label}</span>
      <span>{on ? "On" : "Off"}</span>
    </button>
  );
}

function Wellbeing() {
  const shared = useShared();
  return (
    <LaptopFrame title="Wellbeing queue">
      <article className="rounded-2xl border border-hairline p-4">
        <p className="text-sm font-semibold">Sample · Maya Chen asked to talk</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Already in the sample queue. Not a real student.
        </p>
      </article>
      {shared.wellbeingOpen && (
        <article className="mt-3 rounded-2xl border border-mint bg-mint-soft p-4">
          <p className="text-sm font-semibold">Alex Morgan · check-in just now</p>
          <p className="mt-1 text-sm">
            Flagged from the study helper. Simulated.{" "}
            {shared.wellbeingReviewed ? "Marked reviewed." : "Waiting for a staff member."}
          </p>
          <Button
            type="button"
            variant="subtle"
            className="mt-3 h-9 rounded-full"
            disabled={shared.wellbeingReviewed}
            onClick={shared.reviewWellbeing}
          >
            {shared.wellbeingReviewed ? "Reviewed" : "Mark reviewed"}
          </Button>
        </article>
      )}
    </LaptopFrame>
  );
}

function Announce() {
  const [topic, setTopic] = useState<(typeof ANNOUNCEMENTS)[number]>(ANNOUNCEMENTS[0]);
  const [audience, setAudience] = useState("Families");
  const [queued, setQueued] = useState(false);
  return (
    <LaptopFrame title="Communications">
      <label className="text-sm font-medium">
        Topic
        <select
          className="mt-1 w-full rounded-xl border border-hairline bg-card px-3 py-2"
          value={topic}
          onChange={(event) => {
            setTopic(event.target.value as (typeof ANNOUNCEMENTS)[number]);
            setQueued(false);
          }}
        >
          {ANNOUNCEMENTS.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <div className="mt-3 flex gap-2" role="group" aria-label="Audience">
        {["Families", "Staff"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={audience === item}
            onClick={() => {
              setAudience(item);
              setQueued(false);
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs",
              audience === item ? "border-lavender bg-lavender-soft" : "border-hairline",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="mt-4 rounded-2xl border border-hairline p-4 text-sm">
        {announcementDraft(topic, audience)}
      </p>
      <Button
        type="button"
        variant="hero"
        className="mt-3 h-10 rounded-full px-4"
        disabled={queued}
        onClick={() => setQueued(true)}
      >
        {queued ? "Queued · simulated" : "Queue announcement"}
      </Button>
    </LaptopFrame>
  );
}

function Reports() {
  const [open, setOpen] = useState(false);
  return (
    <LaptopFrame title="Reporting">
      <p className="text-sm text-muted-foreground">
        Preview only. This does not download a file or show live school data.
      </p>
      <Button
        type="button"
        variant="subtle"
        className="mt-4 h-10 rounded-full px-4"
        onClick={() => setOpen(true)}
      >
        Preview sample export
      </Button>
      {open && (
        <table className="mt-4 w-full text-left text-sm">
          <caption className="mb-2 text-left text-xs text-muted-foreground">
            Sample export preview
          </caption>
          <thead>
            <tr className="text-xs text-slate">
              <th className="py-1">Name</th>
              <th>Item</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {EXPORT_ROWS.map((row) => (
              <tr key={row.join()} className="border-t border-hairline">
                {row.map((cell) => (
                  <td key={cell} className="py-2 pr-3">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </LaptopFrame>
  );
}
