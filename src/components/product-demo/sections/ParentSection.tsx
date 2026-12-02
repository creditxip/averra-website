import { useState } from "react";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { cn } from "@/lib/utils";
import { SectionIntro } from "./TeacherSection";
import { useShared } from "../shared";

const TABS = ["Notes", "Today", "Events", "Reply", "Alerts"] as const;
type Tab = (typeof TABS)[number];

const OLDER = [
  "Tuesday: Alex arrived on time to Period 2. Sample attendance note.",
  "Monday: Lab groups are set. Alex is with Priya and Daniel. Sample.",
];

const EVENTS = [
  "Thursday · Lab write-up due",
  "Next week · Conferences open",
  "Friday · Early dismissal, 12:30",
];

export function ParentSection() {
  const shared = useShared();
  const [tab, setTab] = useState<Tab>("Notes");
  const [spanish, setSpanish] = useState(shared.language === "Spanish");
  const [push, setPush] = useState(true);
  const [email, setEmail] = useState(false);
  const [draft, setDraft] = useState("");
  const latest = shared.sentBody ?? "No new note yet. Send one from the teacher workspace.";
  const showingSpanish = spanish && shared.language === "Spanish" && shared.sentBody;

  return (
    <div data-section="family" className="mx-auto max-w-3xl">
      <SectionIntro
        kicker="Family"
        title="Jordan's phone."
        text="Averra Family for Alex Morgan. Sample data. Open the latest note to mark it read."
      />
      <div className="mt-6 flex justify-center">
        <PhoneFrame
          label="Jordan Morgan's iPhone, Averra Family"
          className="h-[520px] w-[270px] sm:h-[560px] sm:w-[290px]"
        >
          <div className="flex h-full flex-col bg-cloud">
            <div className="border-b border-hairline px-3 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lavender">
                Averra Family
              </p>
              <p className="text-sm font-semibold">Jordan Morgan</p>
              <div
                className="mt-2 flex gap-1 overflow-x-auto"
                role="tablist"
                aria-label="Family app"
              >
                {TABS.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="tab"
                    aria-selected={tab === item}
                    onClick={() => setTab(item)}
                    className={cn(
                      "shrink-0 rounded-full px-2 py-1 text-[11px]",
                      tab === item ? "bg-navy text-on-dark" : "text-muted-foreground",
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3 text-[12px] leading-relaxed">
              {tab === "Notes" && (
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => shared.sentBody && shared.markRead()}
                    className="w-full rounded-2xl bg-card p-3 text-left shadow-soft"
                  >
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                      Ms. Rivera · {shared.read ? "Read" : "New"}
                    </span>
                    <span className="mt-1 block">{showingSpanish ? shared.sentBody : latest}</span>
                  </button>
                  {OLDER.map((item) => (
                    <p
                      key={item}
                      className="rounded-2xl border border-hairline p-3 text-muted-foreground"
                    >
                      {item}
                    </p>
                  ))}
                  <button
                    type="button"
                    aria-pressed={spanish}
                    className="text-[11px] font-medium text-lavender"
                    onClick={() => setSpanish((value) => !value)}
                  >
                    {spanish
                      ? "Showing the family's language · simulated"
                      : "Show the family's language · simulated"}
                  </button>
                </div>
              )}
              {tab === "Today" && (
                <ul className="space-y-2">
                  <li className="rounded-2xl border border-hairline p-3">
                    Attendance · On time for Period 2. Sample.
                  </li>
                  <li className="rounded-2xl border border-hairline p-3">
                    Class · Participated in the lab setup. Sample.
                  </li>
                </ul>
              )}
              {tab === "Events" && (
                <ul className="space-y-2">
                  {EVENTS.map((item) => (
                    <li key={item} className="rounded-2xl border border-hairline p-3">
                      {item}
                    </li>
                  ))}
                </ul>
              )}
              {tab === "Reply" && (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    if (draft.trim()) shared.sendReply(draft.trim());
                  }}
                >
                  <label htmlFor="family-reply" className="text-[11px] font-medium">
                    Message Ms. Rivera
                  </label>
                  <textarea
                    id="family-reply"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    className="mt-1 w-full rounded-xl border border-hairline p-2"
                    rows={3}
                  />
                  <button
                    type="submit"
                    className="mt-2 rounded-full bg-navy px-3 py-1.5 text-[11px] font-medium text-on-dark"
                  >
                    Send reply
                  </button>
                  {shared.reply && (
                    <p className="mt-3 rounded-2xl bg-lavender-soft p-3">
                      Sent in this demo: {shared.reply}
                    </p>
                  )}
                </form>
              )}
              {tab === "Alerts" && (
                <div className="space-y-3">
                  <Toggle label="Phone alerts" checked={push} onChange={setPush} />
                  <Toggle label="Email copy" checked={email} onChange={setEmail} />
                  <p className="text-muted-foreground">
                    Preferences stay in this demo. Nothing is sent to a real device.
                  </p>
                </div>
              )}
            </div>
          </div>
        </PhoneFrame>
      </div>
    </div>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-xl border border-hairline px-3 py-2"
    >
      <span>{label}</span>
      <span
        className={cn(
          "rounded-full px-2 py-0.5 text-[10px] font-semibold",
          checked ? "bg-mint-soft text-navy" : "bg-muted text-muted-foreground",
        )}
      >
        {checked ? "On" : "Off"}
      </span>
    </button>
  );
}
