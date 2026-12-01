import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, LifeBuoy, Send, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { TypingDots } from "@/components/demos/AppShell";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { cn } from "@/lib/utils";
import { FamilyPhone } from "./FamilyPhone";
import { LaptopFrame } from "./LaptopFrame";
import {
  CAP_MAX,
  CAP_MIN,
  CAP_STEP,
  SAMPLE_SCHOOL,
  SUGGESTED_PROMPTS,
  type AdminSnapshot,
  type TermId,
  formatCount,
  formatPercent,
  formatUsd,
} from "./model";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  flag?: string;
};

export function TeacherScene({
  note,
  polished,
  sentMessage,
  opened,
  reply,
  sending,
  onNote,
  onPolish,
  onRestore,
  onSend,
  onOpen,
  onReply,
  onReplay,
}: {
  note: string;
  polished: boolean;
  sentMessage: string | null;
  opened: boolean;
  reply: string | null;
  sending: boolean;
  onNote: (value: string) => void;
  onPolish: () => void;
  onRestore: () => void;
  onSend: () => void;
  onOpen: () => void;
  onReply: (text: string) => void;
  onReplay: () => void;
}) {
  const sentClean = sentMessage !== null && sentMessage === note.trim();
  return (
    <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-10">
      <LaptopFrame title={`AVERRA Teacher · ${SAMPLE_SCHOOL}`}>
        <div className="flex items-center gap-3">
          <span className="bg-brand grid size-11 shrink-0 place-items-center rounded-full text-sm font-semibold text-primary-foreground">
            ER
          </span>
          <div className="min-w-0">
            <p className="font-semibold tracking-tight">Ms. Elena Rivera</p>
            <p className="truncate text-sm text-muted-foreground">AP Biology · Period 2</p>
          </div>
        </div>

        <div className="mt-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-slate">
              {polished ? "Preview" : "Draft"}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              To Jordan Morgan, parent of Alex Morgan
            </p>
          </div>
          {polished && (
            <span className="shrink-0 rounded-full bg-mint-soft px-2.5 py-1 text-[11px] font-medium text-navy">
              Simulated polish
            </span>
          )}
        </div>

        <textarea
          aria-label="Progress note"
          value={note}
          rows={4}
          onChange={(event) => onNote(event.target.value)}
          className={cn(
            "mt-3 min-h-20 w-full resize-none rounded-2xl border bg-cloud/80 px-4 py-3 text-base leading-relaxed outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring sm:min-h-24 sm:text-sm",
            polished ? "border-mint" : "border-hairline",
          )}
        />

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="subtle"
            className="h-10 rounded-full px-4"
            onClick={onPolish}
          >
            <Sparkles aria-hidden />
            Polish wording
          </Button>
          {polished && (
            <button
              type="button"
              onClick={onRestore}
              className="rounded-full px-3 py-2 text-sm text-muted-foreground hover:text-foreground"
            >
              Restore draft
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <Button
            type="button"
            variant="hero"
            className="h-10 rounded-full px-4"
            onClick={onSend}
            disabled={sending || !note.trim() || sentClean}
          >
            {sentClean ? <Check aria-hidden /> : <Send aria-hidden />}
            {sending
              ? "Sending…"
              : sentClean
                ? "Sent"
                : sentMessage
                  ? "Send update"
                  : "Send to parent"}
          </Button>
          {sentMessage && (
            <p className="text-sm text-muted-foreground">Delivered to Jordan Morgan</p>
          )}
        </div>
        {sentMessage && (
          <button
            type="button"
            onClick={onReplay}
            className="mt-3 text-sm text-muted-foreground underline-offset-4 hover:underline"
          >
            Replay the note
          </button>
        )}
      </LaptopFrame>

      <div className="hidden lg:block">
        <FamilyPhone
          size="compact"
          message={sentMessage}
          opened={opened}
          reply={reply}
          onOpen={onOpen}
          onReply={onReply}
        />
      </div>
    </div>
  );
}

export function ParentScene({
  sentMessage,
  opened,
  reply,
  onOpen,
  onReply,
  onSendSample,
}: {
  sentMessage: string | null;
  opened: boolean;
  reply: string | null;
  onOpen: () => void;
  onReply: (text: string) => void;
  onSendSample: () => void;
}) {
  return (
    <div className="flex flex-col items-center py-2">
      <p className="mb-6 max-w-sm text-center text-sm text-muted-foreground">
        Jordan Morgan · Averra Family
      </p>
      <FamilyPhone
        size="feature"
        message={sentMessage}
        opened={opened}
        reply={reply}
        onOpen={onOpen}
        onReply={onReply}
        onSendSample={onSendSample}
      />
    </div>
  );
}

export function StudentScene({
  messages,
  pending,
  onAsk,
}: {
  messages: ChatMessage[];
  pending: boolean;
  onAsk: (text: string) => void;
}) {
  const scroller = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  useEffect(() => {
    const node = scroller.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, pending]);

  const ask = (text: string) => {
    onAsk(text);
    setDraft("");
  };

  return (
    <LaptopFrame title={`AVERRA Study · ${SAMPLE_SCHOOL}`}>
      <div className="flex flex-col sm:h-[26rem]">
        <div className="grid grid-cols-2 gap-2" aria-label="Guardrails">
          <div className="flex gap-2 rounded-2xl bg-lavender-soft/80 px-2.5 py-2.5 sm:gap-3 sm:px-3 sm:py-3">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 text-lavender" aria-hidden />
            <div>
              <p className="text-xs font-semibold">Guides, doesn't answer</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                Hints and questions. Finished work stays with the student.
              </p>
            </div>
          </div>
          <div className="flex gap-2 rounded-2xl bg-mint-soft px-2.5 py-2.5 sm:gap-3 sm:px-3 sm:py-3">
            <LifeBuoy className="mt-0.5 size-4 shrink-0 text-navy" aria-hidden />
            <div>
              <p className="text-xs font-semibold">Wellbeing is flagged</p>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground sm:text-xs">
                A concern is marked for staff. Simulated in this demo.
              </p>
            </div>
          </div>
        </div>

        <div
          ref={scroller}
          className="mt-3 max-h-36 space-y-3 overflow-y-auto pr-1 pb-1 sm:mt-4 sm:max-h-none sm:min-h-0 sm:flex-1 sm:pb-2"
          aria-live="polite"
        >
          {messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[92%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                message.role === "user"
                  ? "ml-auto rounded-br-md bg-navy text-on-dark"
                  : message.flag
                    ? "mr-auto rounded-bl-md border border-mint bg-mint-soft text-navy"
                    : "mr-auto rounded-bl-md border border-hairline bg-card",
              )}
            >
              <p>{message.text}</p>
              {message.flag && (
                <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold">
                  <LifeBuoy className="size-3.5" aria-hidden />
                  {message.flag}
                </p>
              )}
            </div>
          ))}
          {pending && (
            <div className="mr-auto rounded-2xl rounded-bl-md border border-hairline bg-card px-3.5 py-3">
              <TypingDots />
            </div>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-2" aria-label="Suggested prompts">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <button
              key={prompt.label}
              type="button"
              disabled={pending}
              onClick={() => ask(prompt.text)}
              className="rounded-full border border-hairline bg-card px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-lavender/50 disabled:opacity-50"
            >
              {prompt.label}
            </button>
          ))}
        </div>

        <form
          className="mt-3 flex items-center gap-2 rounded-2xl border border-hairline bg-card p-1.5 pl-4 shadow-soft"
          onSubmit={(event) => {
            event.preventDefault();
            ask(draft);
          }}
        >
          <label className="sr-only" htmlFor="study-message">
            Message the study helper
          </label>
          <input
            id="study-message"
            value={draft}
            disabled={pending}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about the assignment"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground disabled:opacity-60 sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Send message"
            disabled={pending || !draft.trim()}
            className="grid size-9 shrink-0 place-items-center rounded-xl bg-navy text-on-dark disabled:opacity-40"
          >
            <Send className="size-4" aria-hidden />
          </button>
        </form>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Simulated replies. This demo does not call an outside service.
        </p>
      </div>
    </LaptopFrame>
  );
}

export function AdminScene({
  term,
  cap,
  paused,
  snapshot,
  onTerm,
  onCap,
  onPaused,
}: {
  term: TermId;
  cap: number;
  paused: boolean;
  snapshot: AdminSnapshot;
  onTerm: (term: TermId) => void;
  onCap: (cap: number) => void;
  onPaused: (paused: boolean) => void;
}) {
  const spendNote = paused ? "Paused" : snapshot.overCap ? "Over cap" : undefined;
  const stats = [
    { id: "students", label: "Students", value: snapshot.students, format: formatCount },
    { id: "attendance", label: "Attendance", value: snapshot.attendance, format: formatPercent },
    { id: "notes", label: "Family notes", value: snapshot.notes, format: formatCount },
    { id: "spend", label: "AI spend", value: snapshot.spent, format: formatUsd, note: spendNote },
  ] as const;

  return (
    <LaptopFrame title={`AVERRA Admin · ${SAMPLE_SCHOOL}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-tight">This week at {SAMPLE_SCHOOL}</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Simulated figures · schools set the monthly allowance
          </p>
        </div>
        <div
          role="group"
          aria-label="Term"
          className="flex rounded-full border border-hairline p-1"
        >
          {(
            [
              ["this", "This term"],
              ["last", "Last term"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={term === id}
              onClick={() => onTerm(id)}
              className={cn(
                "rounded-full px-3 py-1.5 text-xs font-medium",
                term === id ? "bg-navy text-on-dark" : "text-muted-foreground",
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.id}
            role="group"
            aria-label={stat.label}
            data-value={String(stat.value)}
            className="rounded-2xl border border-hairline px-3.5 py-3 sm:px-4 sm:py-4"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
              {stat.label}
            </p>
            <p className="mt-3 text-[1.65rem] font-semibold leading-none tracking-tight tabular-nums sm:text-[2rem]">
              <span className="sr-only">{stat.format(stat.value)}</span>
              <span aria-hidden>
                <AnimatedNumber value={stat.value} format={stat.format} />
              </span>
            </p>
            {"note" in stat && stat.note && (
              <p
                className={cn(
                  "mt-2 text-xs font-medium",
                  stat.note === "Over cap" ? "text-destructive" : "text-muted-foreground",
                )}
              >
                {stat.note}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-2xl border border-hairline p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-slate">
              AI usage and cost
            </p>
            <p className="mt-2 text-base font-semibold tracking-tight">{snapshot.helperStatus}</p>
          </div>
          <p className="shrink-0 text-right text-sm tabular-nums text-muted-foreground">
            <span className="font-semibold text-foreground">{formatUsd(snapshot.spent)}</span>
            {` of ${formatUsd(cap)}`}
          </p>
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-muted"
          role="meter"
          aria-label="AI spend against the monthly cap"
          aria-valuemin={0}
          aria-valuemax={cap}
          aria-valuenow={Math.min(snapshot.spent, cap)}
        >
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-500",
              snapshot.overCap ? "bg-destructive" : "bg-brand",
            )}
            style={{ width: `${Math.min(100, (snapshot.spent / cap) * 100)}%` }}
          />
        </div>

        <label className="mt-6 block text-sm" htmlFor="monthly-cap">
          <span className="flex items-center justify-between gap-3">
            <span className="font-medium">Monthly cap</span>
            <span className="tabular-nums text-muted-foreground">{formatUsd(cap)}</span>
          </span>
        </label>
        <Slider
          id="monthly-cap"
          className="mt-3"
          min={CAP_MIN}
          max={CAP_MAX}
          step={CAP_STEP}
          value={[cap]}
          onValueChange={(value) => onCap(value[0] ?? cap)}
          aria-label="Monthly cap"
        />

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-hairline pt-5">
          <div>
            <label htmlFor="pause-helper" className="text-sm font-medium">
              Pause the student helper
            </label>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Teachers and families are unaffected in this sample.
            </p>
          </div>
          <Switch id="pause-helper" checked={paused} onCheckedChange={onPaused} />
        </div>
      </div>
    </LaptopFrame>
  );
}

export function CloseScene() {
  return (
    <div
      data-tone="dark"
      className="relative overflow-hidden rounded-[2rem] bg-navy px-6 py-12 text-center text-on-dark shadow-float sm:px-12 sm:py-20"
      style={{
        backgroundImage:
          "radial-gradient(28rem 18rem at 18% 18%, color-mix(in oklab, var(--lavender) 42%, transparent), transparent 70%), radial-gradient(22rem 16rem at 88% 80%, color-mix(in oklab, var(--mint) 24%, transparent), transparent 72%)",
      }}
    >
      <p className="text-sm font-medium text-mint">{SAMPLE_SCHOOL} was a sample</p>
      <h2 className="text-display mx-auto mt-4 max-w-xl text-4xl sm:text-6xl">
        See it for your school.
      </h2>
      <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-on-dark/70">
        Thirty minutes on the live calendar. Your teachers, your families, your students.
      </p>
      <Button variant="hero" size="xl" className="mt-8 rounded-full" asChild>
        <a href="/book">
          See it for your school
          <ArrowRight aria-hidden />
        </a>
      </Button>
      <p className="mt-4 text-xs text-on-dark/55">Sample data stays on this page.</p>
    </div>
  );
}
