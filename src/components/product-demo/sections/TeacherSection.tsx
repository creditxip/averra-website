import { useState } from "react";
import { Check, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { LaptopFrame } from "../LaptopFrame";
import { PhoneFrame } from "@/components/ui/phone-frame";
import {
  LENGTHS,
  LANGUAGES,
  ROSTER,
  TEMPLATES,
  TONES,
  composeFamilyNote,
  draftFeedback,
  weeklyDigest,
  type Language,
  type Length,
  type TeacherPanel,
  type Tone,
} from "../model";
import { useShared } from "../shared";

const PANELS: { id: TeacherPanel; label: string }[] = [
  { id: "note", label: "Note" },
  { id: "class", label: "Class" },
  { id: "feedback", label: "Feedback" },
  { id: "messages", label: "Messages" },
  { id: "digest", label: "Digest" },
];

export function TeacherSection({
  panel,
  onPanel,
}: {
  panel: TeacherPanel;
  onPanel: (panel: TeacherPanel) => void;
}) {
  return (
    <div data-section="teacher">
      <SectionIntro
        kicker="Teacher"
        title="From the gradebook to a family."
        text="Ms. Elena Rivera, AP Biology. Every draft below is simulated sample data."
      />
      <div className="mt-4 flex gap-1 overflow-x-auto" role="tablist" aria-label="Teacher tools">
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
        {panel === "note" && <NotePanel />}
        {panel === "class" && <ClassPanel />}
        {panel === "feedback" && <FeedbackPanel />}
        {panel === "messages" && <MessagesPanel />}
        {panel === "digest" && <DigestPanel />}
      </div>
    </div>
  );
}

function NotePanel() {
  const shared = useShared();
  const [tone, setTone] = useState<Tone>("Warm");
  const [length, setLength] = useState<Length>("Standard");
  const [language, setLanguage] = useState<Language>("English");
  const [polished, setPolished] = useState(false);
  const preview = composeFamilyNote(tone, length, language);
  const sentThis = shared.sentBody === preview;

  return (
    <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_230px]">
      <LaptopFrame title="AVERRA Teacher · Westbrook Academy">
        <p className="text-sm text-muted-foreground">To Jordan Morgan, parent of Alex Morgan</p>
        <fieldset className="mt-4">
          <legend className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
            Tone
          </legend>
          <Choice
            value={tone}
            options={TONES}
            onChange={(value) => {
              setTone(value);
              setPolished(false);
            }}
          />
        </fieldset>
        <fieldset className="mt-3">
          <legend className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
            Length
          </legend>
          <Choice
            value={length}
            options={LENGTHS}
            onChange={(value) => {
              setLength(value);
              setPolished(false);
            }}
          />
        </fieldset>
        <fieldset className="mt-3">
          <legend className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
            Family language
          </legend>
          <Choice
            value={language}
            options={LANGUAGES}
            onChange={(value) => {
              setLanguage(value);
              setPolished(false);
            }}
          />
        </fieldset>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="subtle"
            className="h-10 rounded-full px-4"
            onClick={() => setPolished(true)}
          >
            <Sparkles aria-hidden /> Polish wording
          </Button>
          {polished && (
            <span className="rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-medium text-navy">
              {language === "Spanish" ? "Simulated translation" : "Simulated polish"}
            </span>
          )}
        </div>
        <p className="mt-4 whitespace-pre-wrap rounded-2xl border border-hairline bg-cloud/80 p-4 text-sm leading-relaxed">
          {polished
            ? preview
            : "alex did good on the quiz, 46/50. tell jordan. lab still needs a review."}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button
            type="button"
            variant="hero"
            className="h-10 rounded-full px-4"
            disabled={!polished || sentThis}
            onClick={() => shared.sendNote(preview, language)}
          >
            {sentThis ? <Check aria-hidden /> : <Send aria-hidden />}
            {sentThis ? "Sent" : "Send to family"}
          </Button>
          {shared.sentBody && (
            <p className="text-sm text-muted-foreground">
              {shared.read ? "Read by Jordan Morgan" : "Delivered to Jordan Morgan"}
            </p>
          )}
        </div>
      </LaptopFrame>
      <div className="mx-auto">
        <PhoneFrame label="Live family phone preview" className="h-[420px] w-[220px]">
          <div className="flex h-full flex-col bg-gradient-to-b from-navy to-lavender/80 px-3 pt-8 text-on-dark">
            <p className="text-center text-3xl font-light">9:41</p>
            <p className="text-center text-[11px] text-on-dark/70">Wednesday, March 18</p>
            {shared.sentBody ? (
              <div className="mt-6 rounded-2xl bg-card p-3 text-navy">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Averra Family · now
                </p>
                <p className="mt-1 text-[13px] font-semibold">Progress note · Ms. Rivera</p>
                <p className="mt-1 line-clamp-6 text-[12px] leading-relaxed text-muted-foreground">
                  {shared.sentBody}
                </p>
              </div>
            ) : (
              <p className="mt-8 text-center text-[11px] text-on-dark/70">
                The note appears here when you send it.
              </p>
            )}
          </div>
        </PhoneFrame>
        <p className="mt-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          {shared.sentBody ? "Delivered · simulated" : "Parent phone · simulated"}
        </p>
      </div>
    </div>
  );
}

function Choice<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: readonly T[];
  onChange: (value: T) => void;
}) {
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            "rounded-full border px-3 py-1 text-xs",
            value === option ? "border-lavender bg-lavender-soft font-medium" : "border-hairline",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function ClassPanel() {
  const shared = useShared();
  const [name, setName] = useState<string>(ROSTER[0]?.name ?? "Alex Morgan");
  const student = ROSTER.find((item) => item.name === name) ?? ROSTER[0];
  return (
    <LaptopFrame title="Class · AP Biology, Period 2">
      <ul className="grid gap-2 sm:grid-cols-2">
        {ROSTER.map((item) => (
          <li key={item.name}>
            <button
              type="button"
              aria-pressed={name === item.name}
              onClick={() => setName(item.name)}
              className={cn(
                "w-full rounded-2xl border p-3 text-left",
                name === item.name ? "border-lavender bg-lavender-soft" : "border-hairline",
              )}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold">{item.name}</span>
                <span className="rounded-full bg-card px-2 py-0.5 text-[11px]">{item.status}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-muted-foreground">
        {student ? `${student.name}: ${student.detail}. ` : ""}Sample status, not a live gradebook.
      </p>
      {shared.lab.status === "submitted" && (
        <p className="mt-2 text-sm">Gradebook · Alex Morgan lab received · {shared.lab.submittedAt}. Sample.</p>
      )}
    </LaptopFrame>
  );
}

function FeedbackPanel() {
  const shared = useShared();
  const [approved, setApproved] = useState(false);
  const [reply, setReply] = useState("I have your lab. We'll talk through the prediction in class.");
  const [sentReply, setSentReply] = useState(false);
  const draft = draftFeedback("Alex Morgan", "cell structure");
  return (
    <LaptopFrame title="Feedback assistant">
      <p className="text-sm text-muted-foreground">
        A person approves this before it is shared. Simulated draft.
      </p>
      {shared.lab.status === "submitted" && (
        <p className="mt-3 rounded-2xl bg-mint-soft p-3 text-sm">
          Alex Morgan submitted the lab{shared.lab.fileName ? ` · ${shared.lab.fileName}` : ""} · sample time {shared.lab.submittedAt}.
        </p>
      )}
      <p className="mt-4 whitespace-pre-wrap rounded-2xl border border-hairline p-4 text-sm leading-relaxed">
        {draft}
      </p>
      <Button
        type="button"
        variant="hero"
        className="mt-4 h-10 rounded-full px-4"
        disabled={approved}
        onClick={() => setApproved(true)}
      >
        {approved ? "Approved by teacher" : "Approve comment"}
      </Button>
      {approved && (
        <p className="mt-3 text-sm text-muted-foreground">
          Ready for the teacher to share. Not sent automatically.
        </p>
      )}
      <label className="mt-4 block text-xs font-medium" htmlFor="reply-alex">Reply to Alex</label>
      <textarea id="reply-alex" value={reply} onChange={(event) => setReply(event.target.value)} className="mt-1 min-h-20 w-full rounded-2xl border border-hairline p-3 text-sm" />
      <Button
        type="button"
        variant="subtle"
        className="mt-2 h-10 rounded-full px-4"
        disabled={sentReply || !reply.trim()}
        onClick={() => {
          shared.teacherReplies(reply.trim());
          setSentReply(true);
        }}
      >
        {sentReply ? "Sent to Alex · simulated" : "Send to Alex"}
      </Button>
    </LaptopFrame>
  );
}

function MessagesPanel() {
  const shared = useShared();
  const [text, setText] = useState<string>(TEMPLATES[0].text);
  const [sent, setSent] = useState(false);
  return (
    <LaptopFrame title="Quick messages">
      <div className="flex flex-wrap gap-1.5">
        {TEMPLATES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="rounded-full border border-hairline px-3 py-1 text-xs"
            onClick={() => {
              setText(item.text);
              setSent(false);
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
      <textarea
        aria-label="Quick message"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSent(false);
        }}
        className="mt-3 min-h-24 w-full rounded-2xl border border-hairline bg-cloud/80 p-3 text-sm"
      />
      <Button
        type="button"
        variant="hero"
        className="mt-3 h-10 rounded-full px-4"
        disabled={sent || !text.trim()}
        onClick={() => setSent(true)}
      >
        {sent ? "Sent · simulated" : "Send message"}
      </Button>
      {shared.reply && (
        <p className="mt-4 rounded-2xl bg-lavender-soft p-3 text-sm">
          Reply from Jordan: {shared.reply}
        </p>
      )}
    </LaptopFrame>
  );
}

function DigestPanel() {
  const shared = useShared();
  const [included, setIncluded] = useState(true);
  return (
    <LaptopFrame title="Weekly family update">
      <p className="whitespace-pre-wrap text-sm leading-relaxed">
        {weeklyDigest(included ? shared.sentBody : null)}
      </p>
      <Button
        type="button"
        variant="subtle"
        className="mt-4 h-10 rounded-full px-4"
        aria-pressed={included}
        onClick={() => setIncluded((value) => !value)}
      >
        {included ? "Latest note included" : "Include latest note"}
      </Button>
    </LaptopFrame>
  );
}

export function SectionIntro({
  kicker,
  title,
  text,
}: {
  kicker: string;
  title: string;
  text: string;
}) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lavender">{kicker}</p>
      <h2 className="text-display mt-2 text-2xl sm:text-3xl">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{text}</p>
    </div>
  );
}
