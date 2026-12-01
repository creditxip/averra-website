import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  LayoutDashboard,
  MessageCircle,
  PenLine,
  Smartphone,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DEFAULT_CAP,
  ROUGH_NOTE,
  TOUR,
  adminSnapshot,
  polishNote,
  replyToStudent,
  type TermId,
} from "./model";
import {
  AdminScene,
  CloseScene,
  ParentScene,
  StudentScene,
  TeacherScene,
  type ChatMessage,
} from "./scenes";

const ROLES = [
  { id: "teacher", label: "Teacher", short: "Teacher", step: 0, icon: PenLine },
  { id: "parent", label: "Parent", short: "Parent", step: 1, icon: Smartphone },
  { id: "student", label: "Student", short: "Student", step: 2, icon: MessageCircle },
  { id: "administrator", label: "Administrator", short: "Admin", step: 3, icon: LayoutDashboard },
] as const;

const INTRO: ChatMessage = {
  id: "intro",
  role: "assistant",
  text: "Hi Alex. I can help you start the cellular respiration lab. Tell me what you already understand, and I'll ask the next question.",
};

const ease = [0.22, 1, 0.36, 1] as const;

export function DemoExperience() {
  const reduce = useReducedMotion() ?? false;
  const [step, setStep] = useState(0);
  const [note, setNote] = useState(ROUGH_NOTE);
  const [baseline, setBaseline] = useState(ROUGH_NOTE);
  const [polished, setPolished] = useState(false);
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [opened, setOpened] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INTRO]);
  const [pending, setPending] = useState(false);
  const [term, setTerm] = useState<TermId>("this");
  const [cap, setCap] = useState(DEFAULT_CAP);
  const [paused, setPaused] = useState(false);
  const sendTimer = useRef<number | null>(null);
  const askTimer = useRef<number | null>(null);
  const busy = useRef(false);
  const messageId = useRef(1);

  useEffect(() => {
    return () => {
      if (sendTimer.current !== null) window.clearTimeout(sendTimer.current);
      if (askTimer.current !== null) window.clearTimeout(askTimer.current);
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.altKey || event.ctrlKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [role='slider'], [role='switch']")
      ) {
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setStep((current) => Math.min(TOUR.length - 1, current + 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setStep((current) => Math.max(0, current - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const snapshot = useMemo(() => adminSnapshot(term, cap, paused), [term, cap, paused]);
  const tour = TOUR[step] ?? TOUR[0];

  const deliver = (text: string) => {
    const message = text.trim();
    if (!message || sending) return;
    setSending(true);
    if (sendTimer.current !== null) window.clearTimeout(sendTimer.current);
    sendTimer.current = window.setTimeout(
      () => {
        setSentMessage(message);
        setOpened(false);
        setReply(null);
        setSending(false);
        sendTimer.current = null;
      },
      reduce ? 0 : 420,
    );
  };

  const polish = () => {
    setBaseline(note);
    setNote(polishNote(note));
    setPolished(true);
  };

  const restore = () => {
    setNote(baseline);
    setPolished(false);
  };

  const replay = () => {
    if (sendTimer.current !== null) window.clearTimeout(sendTimer.current);
    setNote(ROUGH_NOTE);
    setBaseline(ROUGH_NOTE);
    setPolished(false);
    setSentMessage(null);
    setOpened(false);
    setReply(null);
    setSending(false);
  };

  const sendSample = () => {
    const next = polishNote(note);
    setBaseline(note);
    setNote(next);
    setPolished(true);
    deliver(next);
  };

  const ask = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || busy.current) return;
    busy.current = true;
    const userId = `m${messageId.current++}`;
    const answer = replyToStudent(trimmed);
    setMessages((current) => [...current, { id: userId, role: "user", text: trimmed }]);
    setPending(true);
    if (askTimer.current !== null) window.clearTimeout(askTimer.current);
    askTimer.current = window.setTimeout(
      () => {
        const id = `m${messageId.current++}`;
        setMessages((current) => [
          ...current,
          {
            id,
            role: "assistant",
            text: answer.text,
            ...(answer.flag ? { flag: answer.flag } : {}),
          },
        ]);
        setPending(false);
        busy.current = false;
        askTimer.current = null;
      },
      reduce ? 0 : 320,
    );
  };

  const scene =
    tour.id === "teacher" ? (
      <TeacherScene
        note={note}
        polished={polished}
        sentMessage={sentMessage}
        opened={opened}
        reply={reply}
        sending={sending}
        onNote={setNote}
        onPolish={polish}
        onRestore={restore}
        onSend={() => deliver(note)}
        onOpen={() => setOpened(true)}
        onReply={setReply}
        onReplay={replay}
      />
    ) : tour.id === "parent" ? (
      <ParentScene
        sentMessage={sentMessage}
        opened={opened}
        reply={reply}
        onOpen={() => setOpened(true)}
        onReply={setReply}
        onSendSample={sendSample}
      />
    ) : tour.id === "student" ? (
      <StudentScene messages={messages} pending={pending} onAsk={ask} />
    ) : tour.id === "administrator" ? (
      <AdminScene
        term={term}
        cap={cap}
        paused={paused}
        snapshot={snapshot}
        onTerm={setTerm}
        onCap={setCap}
        onPaused={setPaused}
      />
    ) : (
      <CloseScene />
    );

  return (
    <section className="relative min-h-[100svh] pb-40 pt-[4.5rem] sm:pt-20" data-tone="light">
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-lavender">
            Interactive demo
          </p>
          <h1 className="text-display mt-2 text-[1.65rem] sm:text-3xl">A short tour of AVERRA.</h1>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:mt-2 sm:text-base">
            Westbrook Academy is fictional.{" "}
            <span className="font-medium text-foreground">Sample data, for demonstration.</span>
          </p>
        </div>

        <div className="mt-3 flex justify-center sm:mt-4">
          <div
            role="group"
            aria-label="Choose a role"
            className="flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-hairline bg-card/80 p-1 shadow-soft backdrop-blur-md [scrollbar-width:none] sm:gap-1 [&::-webkit-scrollbar]:hidden"
          >
            {ROLES.map((role) => {
              const Icon = role.icon;
              const active = step === role.step;
              return (
                <button
                  key={role.id}
                  type="button"
                  aria-pressed={active}
                  aria-label={role.label}
                  onClick={() => setStep(role.step)}
                  className={cn(
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] transition-colors sm:gap-2 sm:px-3.5 sm:py-2 sm:text-sm",
                    active
                      ? "bg-navy font-medium text-on-dark shadow-soft"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-3.5 sm:size-4" aria-hidden />
                  <span className="sm:hidden">{role.short}</span>
                  <span className="hidden sm:inline">{role.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-4">
          <motion.div
            key={tour.id}
            data-scene={tour.id}
            initial={reduce ? false : { y: 8 }}
            animate={{ y: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease }}
          >
            {scene}
          </motion.div>
        </div>
      </div>

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 px-4 pb-4 sm:pb-6">
        <div
          className="pointer-events-auto mx-auto max-w-lg rounded-3xl border border-hairline bg-card/90 p-3 shadow-float backdrop-blur-xl sm:p-5"
          aria-label="Guided tour"
        >
          <div
            className="flex gap-1.5"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOUR.length}
            aria-valuenow={step + 1}
            aria-label="Tour progress"
          >
            {TOUR.map((item, index) => (
              <span
                key={item.id}
                className={cn("h-1 flex-1 rounded-full", index <= step ? "bg-navy" : "bg-muted")}
              />
            ))}
          </div>
          <div className="mt-3" aria-live="polite">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-lavender">
              {tour.kicker} · {step + 1} of {TOUR.length}
            </p>
            <p className="mt-1 text-[15px] font-semibold tracking-tight">{tour.title}</p>
            <p className="mt-1 hidden text-sm leading-relaxed text-muted-foreground sm:block">
              {tour.body}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="subtle"
              className="h-10 rounded-full px-4"
              onClick={() => setStep((current) => Math.max(0, current - 1))}
              disabled={step === 0}
            >
              <ArrowLeft aria-hidden />
              Back
            </Button>
            <p className="hidden items-center gap-1 text-[11px] text-muted-foreground sm:flex">
              <kbd className="rounded-md border border-hairline bg-muted px-1.5 py-0.5 font-sans">
                ←
              </kbd>
              <kbd className="rounded-md border border-hairline bg-muted px-1.5 py-0.5 font-sans">
                →
              </kbd>
            </p>
            {step < TOUR.length - 1 ? (
              <Button
                type="button"
                variant="hero"
                className="h-10 rounded-full px-4"
                onClick={() => setStep((current) => Math.min(TOUR.length - 1, current + 1))}
              >
                Next
                <ArrowRight aria-hidden />
              </Button>
            ) : (
              <Button variant="hero" className="h-10 rounded-full px-4" asChild>
                <a href="/book">
                  Book a time
                  <ArrowRight aria-hidden />
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
