import { useState, type ReactNode } from "react";
import { LifeBuoy, Send, ShieldCheck } from "lucide-react";
import { LaptopFrame } from "../LaptopFrame";
import { PhoneFrame } from "@/components/ui/phone-frame";
import { TypingDots } from "@/components/demos/AppShell";
import { STUDY_PROMPTS, replyToStudent } from "../model";
import { useShared } from "../shared";
import { cn } from "@/lib/utils";

const TABS = ["Home", "Work", "Grades", "Messages", "Helper", "Plan"] as const;
type Tab = (typeof TABS)[number];

const SCHEDULE = ["8:15 Period 2 · AP Biology", "9:10 English", "10:05 History"];
const TREND = [38, 41, 44, 46];
const PLAN = ["Read the lab brief", "Sketch the setup", "Write one prediction", "Stop before the answer key"];
const ANNOUNCEMENTS = ["Friday · early dismissal at 12:30", "Next week · conferences open"];

type HelperMessage = { id: string; role: "user" | "assistant"; text: string; flag?: string; citation?: string };

export function StudentSection() {
  const shared = useShared();
  const [tab, setTab] = useState<Tab>("Home");
  const [openLab, setOpenLab] = useState(false);
  const [body, setBody] = useState(shared.lab.body);
  const [fileName, setFileName] = useState<string | null>(shared.lab.fileName);
  const [uploading, setUploading] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [helper, setHelper] = useState<HelperMessage[]>([
    {
      id: "intro",
      role: "assistant",
      text: "Hi Alex. Ask about the lab. I'll ask a question back, and I'll point at sample class material.",
      citation: "Class material · Unit guide (sample)",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [note, setNote] = useState("");
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [mood, setMood] = useState<string | null>(null);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    const reply = replyToStudent(trimmed);
    setHelper((current) => [...current, { id: `u-${current.length}`, role: "user", text: trimmed }]);
    setDraft("");
    setPending(true);
    window.setTimeout(() => {
      setHelper((current) => [
        ...current,
        {
          id: `a-${current.length}`,
          role: "assistant",
          text: reply.text,
          ...(reply.flag ? { flag: reply.flag } : {}),
          ...(reply.citation ? { citation: reply.citation } : {}),
        },
      ]);
      if (reply.kind === "wellbeing") shared.flagWellbeing();
      setPending(false);
    }, 280);
  };

  const attach = () => {
    setUploading(true);
    window.setTimeout(() => {
      setFileName("Lab_notes_sample.pdf");
      setUploading(false);
    }, 300);
  };

  return (
    <div data-section="student" className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_240px]">
      <LaptopFrame title="AVERRA Student · Alex Morgan">
        <p className="text-xs text-muted-foreground">Sample data, for demonstration. Westbrook Academy is fictional.</p>
        <div className="mt-3 flex gap-1 overflow-x-auto" role="tablist" aria-label="Student app">
          {TABS.map((item) => (
            <button key={item} type="button" role="tab" aria-selected={tab === item} onClick={() => setTab(item)} className={cn("shrink-0 rounded-full px-3 py-1.5 text-sm", tab === item ? "bg-navy font-medium text-on-dark" : "text-muted-foreground")}>
              {item}
            </button>
          ))}
        </div>
        <div className="mt-4">
          {tab === "Home" && (
            <div className="grid gap-3 sm:grid-cols-2">
              <Card title="Today">
                <ul className="space-y-1 text-sm">{SCHEDULE.map((item) => <li key={item}>{item}</li>)}</ul>
              </Card>
              <Card title="Due">
                <p className="text-sm">Cellular Respiration Lab · Thursday</p>
                <Badge label={shared.lab.status === "submitted" ? "Submitted" : shared.lab.status === "draft" ? "Draft" : "Missing"} />
              </Card>
              <Card title="Recent grade">
                <p className="text-sm">Cell structure quiz · 46/50</p>
                <p className="text-xs text-muted-foreground">Sample score</p>
              </Card>
              <Card title="From Ms. Rivera">
                <p className="text-sm">{shared.thread[shared.thread.length - 1]?.text}</p>
                <button type="button" className="mt-2 text-xs font-medium text-lavender" onClick={() => setTab("Helper")}>Open the study helper</button>
              </Card>
            </div>
          )}
          {tab === "Work" && (
            <div>
              {!openLab ? (
                <ul className="space-y-2">
                  <li>
                    <button type="button" className="flex w-full items-center justify-between rounded-2xl border border-hairline p-3 text-left" onClick={() => setOpenLab(true)}>
                      <span className="text-sm font-semibold">Cellular Respiration Lab</span>
                      <Badge label={shared.lab.status === "submitted" ? "Submitted" : shared.lab.status === "draft" ? "Draft" : "Missing"} />
                    </button>
                  </li>
                  <li className="flex items-center justify-between rounded-2xl border border-hairline p-3 text-sm"><span>Reading response · due Monday</span><Badge label="Late" /></li>
                  <li className="flex items-center justify-between rounded-2xl border border-hairline p-3 text-sm"><span>Cell structure quiz</span><Badge label="Graded 46/50" /></li>
                </ul>
              ) : (
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    shared.submitLab(body, fileName);
                    setConfirm(true);
                  }}
                >
                  <button type="button" className="text-xs text-lavender" onClick={() => setOpenLab(false)}>All assignments</button>
                  <p className="mt-2 text-sm font-semibold">Cellular Respiration Lab · due Thursday</p>
                  <label className="mt-3 block text-xs font-medium" htmlFor="lab-body">Your write-up</label>
                  <textarea id="lab-body" value={body} onChange={(event) => setBody(event.target.value)} className="mt-1 min-h-24 w-full rounded-2xl border border-hairline p-3 text-sm" />
                  <button type="button" className="mt-2 text-sm font-medium text-lavender" onClick={attach}>{uploading ? "Attaching sample file…" : fileName ? fileName : "Attach a sample file"}</button>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <button type="button" className="rounded-full border border-hairline px-3 py-1.5 text-sm" onClick={() => shared.saveLab(body, fileName)}>Save draft</button>
                    <button type="submit" className="rounded-full bg-navy px-3 py-1.5 text-sm font-medium text-on-dark">{shared.lab.status === "submitted" ? "Resubmit" : "Submit"}</button>
                  </div>
                  {confirm && shared.lab.submittedAt && (
                    <p className="mt-3 text-sm">Submitted · sample time {shared.lab.submittedAt}. Ms. Rivera can see it in the feedback queue.</p>
                  )}
                </form>
              )}
            </div>
          )}
          {tab === "Grades" && (
            <div>
              <p className="text-sm font-semibold">AP Biology · sample</p>
              {shared.lab.status !== "submitted" && <p className="mt-2 text-sm text-destructive">Missing work · Cellular Respiration Lab</p>}
              <ul className="mt-3 space-y-2 text-sm">
                <li className="rounded-xl border border-hairline p-3">Cell structure quiz · 46/50. Comment: strong progress. Sample feedback.</li>
                <li className="rounded-xl border border-hairline p-3">Reading response · not yet scored · Late</li>
                <li className="rounded-xl border border-hairline p-3">Lab · {shared.lab.status === "submitted" ? `received ${shared.lab.submittedAt}` : "not submitted"}</li>
              </ul>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-slate">Quiz trend · sample</p>
              <div className="mt-2 flex h-24 items-end gap-3" aria-hidden>
                {TREND.map((score) => (
                  <div key={score} className="flex-1 rounded-t-md bg-lavender" style={{ height: `${score}%` }} />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">38, 41, 44, 46 out of 50. Sample data.</p>
            </div>
          )}
          {tab === "Messages" && (
            <div>
              <p className="text-xs font-semibold text-lavender">Ms. Rivera sees this conversation.</p>
              <ul className="mt-3 space-y-2">
                {shared.thread.map((line) => (
                  <li key={line.id} className={cn("max-w-[90%] rounded-2xl px-3 py-2 text-sm", line.from === "student" ? "ml-auto bg-navy text-on-dark" : "bg-muted")}>
                    {line.text}
                  </li>
                ))}
              </ul>
              <form className="mt-3 flex gap-2" onSubmit={(event) => { event.preventDefault(); if (!note.trim()) return; shared.studentSays(note.trim()); setNote(""); }}>
                <label className="sr-only" htmlFor="teacher-note">Message Ms. Rivera</label>
                <input id="teacher-note" value={note} onChange={(event) => setNote(event.target.value)} className="min-w-0 flex-1 rounded-2xl border border-hairline px-3 py-2 text-sm" placeholder="Message your teacher" />
                <button type="submit" className="rounded-full bg-navy px-3 text-sm text-on-dark">Send</button>
              </form>
              <p className="mt-2 text-[11px] text-muted-foreground">Read in this demo when you are on this screen. A reply is simulated.</p>
              <button type="button" className="mt-3 text-sm font-medium text-lavender" onClick={() => setTab("Helper")}>Ask the study helper instead</button>
            </div>
          )}
          {tab === "Helper" && (
            <div>
              <p className="text-xs font-semibold text-lavender">Study helper. Ms. Rivera does not see this chat.</p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <p className="flex gap-2 rounded-2xl bg-lavender-soft px-3 py-2 text-xs"><ShieldCheck className="size-4 shrink-0" aria-hidden />Guides, doesn't answer. Teacher-set sample rule.</p>
                <p className="flex gap-2 rounded-2xl bg-mint-soft px-3 py-2 text-xs"><LifeBuoy className="size-4 shrink-0" aria-hidden />Wellbeing hands off to staff. Simulated.</p>
              </div>
              <div className="mt-3 max-h-48 space-y-2 overflow-y-auto" aria-live="polite">
                {helper.map((message) => (
                  <div key={message.id} className={message.role === "user" ? "ml-8 rounded-2xl bg-navy px-3 py-2 text-sm text-on-dark" : "mr-8 rounded-2xl border border-hairline px-3 py-2 text-sm"}>
                    <p>{message.text}</p>
                    {message.citation && <p className="mt-1 text-[11px] text-muted-foreground">{message.citation}</p>}
                    {message.flag && <p className="mt-1 text-[11px] font-semibold">{message.flag}</p>}
                  </div>
                ))}
                {pending && <TypingDots />}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {STUDY_PROMPTS.map((prompt) => (
                  <button key={prompt.label} type="button" className="rounded-full border border-hairline px-3 py-1 text-xs" onClick={() => ask(prompt.text)}>{prompt.label}</button>
                ))}
              </div>
              <form className="mt-2 flex gap-2" onSubmit={(event) => { event.preventDefault(); ask(draft); }}>
                <label className="sr-only" htmlFor="study-message">Message the study helper</label>
                <input id="study-message" value={draft} onChange={(event) => setDraft(event.target.value)} className="min-w-0 flex-1 rounded-2xl border border-hairline px-3 py-2 text-sm" />
                <button type="submit" aria-label="Send message" className="grid size-10 place-items-center rounded-xl bg-navy text-on-dark"><Send className="size-4" aria-hidden /></button>
              </form>
              <p className="mt-2 text-[11px] text-muted-foreground">Simulated replies. This demo does not call an outside service.</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {["I'm okay", "I'm struggling"].map((item) => (
                  <button key={item} type="button" aria-pressed={mood === item} className="rounded-full border border-hairline px-3 py-1.5 text-sm" onClick={() => { setMood(item); if (item === "I'm struggling") shared.flagWellbeing(); }}>{item}</button>
                ))}
              </div>
              {mood === "I'm struggling" && <p className="mt-2 text-sm">Flagged to staff · simulated. A person at Westbrook would follow up. This demo does not contact anyone.</p>}
            </div>
          )}
          {tab === "Plan" && (
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold">This week · sample</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {["Mon · quiz returned", "Thu · lab due", "Fri · early dismissal"].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <ul className="mt-3 space-y-1">
                  {PLAN.map((item) => (
                    <li key={item}><label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={!!done[item]} onChange={() => setDone((current) => ({ ...current, [item]: !current[item] }))} />{item}</label></li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-sm font-semibold">School announcements · sample</p>
                <ul className="mt-2 space-y-2">{ANNOUNCEMENTS.map((item) => <li key={item} className="rounded-xl border border-hairline p-3 text-sm">{item}</li>)}</ul>
              </div>
            </div>
          )}
        </div>
      </LaptopFrame>
      <div className="mx-auto">
        <PhoneFrame label="Alex Morgan's iPhone, Averra Student" className="h-[460px] w-[220px]">
          <div className="flex h-full flex-col bg-cloud px-3 pt-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-lavender">Averra Student</p>
            <p className="text-sm font-semibold">{tab}</p>
            <p className="mt-3 text-[12px] leading-relaxed text-muted-foreground">
              {tab === "Work" && (shared.lab.status === "submitted" ? `Lab submitted · ${shared.lab.submittedAt}` : "Lab is missing. Sample.")}
              {tab === "Grades" && "Quiz trend 38 to 46. Sample."}
              {tab === "Messages" && (shared.thread[shared.thread.length - 1]?.text ?? "")}
              {tab === "Helper" && "Study helper. Your teacher does not see this."}
              {tab === "Home" && "Period 2 AP Biology is next."}
              {tab === "Plan" && "Lab due Thursday. Sample plan."}
            </p>
          </div>
        </PhoneFrame>
        <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">Student phone · sample</p>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-hairline p-3">
      <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">{title}</p>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function Badge({ label }: { label: string }) {
  const late = label === "Late" || label === "Missing";
  return <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", late ? "bg-destructive/10 text-destructive" : "bg-mint-soft text-navy")}>{label}</span>;
}
