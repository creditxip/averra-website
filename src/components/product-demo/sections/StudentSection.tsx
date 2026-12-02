import { useState } from "react";
import { LifeBuoy, Send, ShieldCheck } from "lucide-react";
import { LaptopFrame } from "../LaptopFrame";
import { STUDY_PROMPTS, replyToStudent } from "../model";
import { useShared } from "../shared";
import { TypingDots } from "@/components/demos/AppShell";

const PLAN = [
  "Read the lab brief",
  "Sketch the setup",
  "Write one prediction",
  "Stop before the answer key",
];

type Message = {
  id: string;
  role: "user" | "assistant";
  text: string;
  flag?: string;
  citation?: string;
};

export function StudentSection() {
  const shared = useShared();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      role: "assistant",
      text: "Hi Alex. Ask about the lab. I'll ask a question back, and I'll point at sample class material.",
      citation: "Class material · Unit guide (sample)",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [mood, setMood] = useState<string | null>(null);

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    const reply = replyToStudent(trimmed);
    setMessages((current) => [
      ...current,
      { id: `u-${current.length}`, role: "user", text: trimmed },
    ]);
    setDraft("");
    setPending(true);
    window.setTimeout(() => {
      setMessages((current) => [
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

  return (
    <div data-section="student" className="mx-auto max-w-3xl">
      <LaptopFrame title="AVERRA Study · Westbrook Academy">
        <div className="grid gap-2 sm:grid-cols-2">
          <p className="flex gap-2 rounded-2xl bg-lavender-soft px-3 py-3 text-xs leading-relaxed">
            <ShieldCheck className="size-4 shrink-0 text-lavender" aria-hidden />
            Guides, doesn't answer. Teacher-set sample rule: no finished answers.
          </p>
          <p className="flex gap-2 rounded-2xl bg-mint-soft px-3 py-3 text-xs leading-relaxed">
            <LifeBuoy className="size-4 shrink-0" aria-hidden />A wellbeing concern is flagged for
            staff. Simulated in this demo.
          </p>
        </div>
        <div className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1" aria-live="polite">
          {messages.map((message) => (
            <div
              key={message.id}
              className={
                message.role === "user"
                  ? "ml-8 rounded-2xl bg-navy px-3 py-2 text-sm text-on-dark"
                  : "mr-8 rounded-2xl border border-hairline px-3 py-2 text-sm"
              }
            >
              <p>{message.text}</p>
              {message.citation && (
                <p className="mt-1 text-[11px] text-muted-foreground">{message.citation}</p>
              )}
              {message.flag && <p className="mt-1 text-[11px] font-semibold">{message.flag}</p>}
            </div>
          ))}
          {pending && <TypingDots />}
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {STUDY_PROMPTS.map((prompt) => (
            <button
              key={prompt.label}
              type="button"
              disabled={pending}
              className="rounded-full border border-hairline px-3 py-1 text-xs"
              onClick={() => ask(prompt.text)}
            >
              {prompt.label}
            </button>
          ))}
        </div>
        <form
          className="mt-3 flex gap-2"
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
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask about the assignment"
            className="min-w-0 flex-1 rounded-2xl border border-hairline px-3 py-2 text-sm"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="grid size-10 place-items-center rounded-xl bg-navy text-on-dark"
          >
            <Send className="size-4" aria-hidden />
          </button>
        </form>
        <p className="mt-2 text-[11px] text-muted-foreground">
          Simulated replies. This demo does not call an outside service.
        </p>
        <div className="mt-5 border-t border-hairline pt-4">
          <p className="text-sm font-semibold">Study plan · sample</p>
          <ul className="mt-2 space-y-1.5">
            {PLAN.map((item) => (
              <li key={item}>
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={!!done[item]}
                    onChange={() => setDone((current) => ({ ...current, [item]: !current[item] }))}
                  />
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-5 border-t border-hairline pt-4">
          <p className="text-sm font-semibold">Wellbeing check-in</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {["I'm okay", "I'm struggling"].map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={mood === item}
                className="rounded-full border border-hairline px-3 py-1.5 text-sm"
                onClick={() => {
                  setMood(item);
                  if (item === "I'm struggling") shared.flagWellbeing();
                }}
              >
                {item}
              </button>
            ))}
          </div>
          {mood === "I'm struggling" && (
            <p className="mt-3 text-sm">
              Flagged to staff · simulated. A person at Westbrook would follow up. This demo does
              not contact anyone.
            </p>
          )}
        </div>
      </LaptopFrame>
    </div>
  );
}
