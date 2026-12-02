import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bell } from "lucide-react";
import { PhoneFrame } from "@/components/ui/phone-frame";

export function FamilyPhone({
  message,
  opened,
  reply,
  onOpen,
  onReply,
  onSendSample,
  size,
}: {
  message: string | null;
  opened: boolean;
  reply: string | null;
  onOpen: () => void;
  onReply: (text: string) => void;
  onSendSample?: () => void;
  size: "compact" | "feature";
}) {
  const reduce = useReducedMotion();
  const [draft, setDraft] = useState("");
  useEffect(() => {
    setDraft("");
  }, [message]);

  const frame =
    size === "feature"
      ? "h-[360px] w-[220px] sm:h-[440px] sm:w-[258px]"
      : "h-[380px] w-[200px] sm:h-[420px] sm:w-[220px]";

  const submitReply = () => {
    const text = draft.trim();
    if (!text) return;
    onReply(text);
    setDraft("");
  };

  return (
    <div className="flex flex-col items-center">
      <PhoneFrame label="Jordan Morgan's iPhone, Averra Family" className={frame}>
        {!message || !opened ? (
          <div className="flex h-full flex-col bg-gradient-to-b from-navy via-navy to-lavender/80 px-3.5 pt-8 text-on-dark">
            <p className="text-center text-4xl font-light tracking-tight">9:41</p>
            <p className="text-center text-[11px] text-on-dark/75">Wednesday, March 18</p>
            {message ? (
              <motion.button
                type="button"
                onClick={onOpen}
                initial={reduce ? false : { opacity: 0, y: -18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={
                  reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 30 }
                }
                className="mt-7 w-full rounded-[1.2rem] bg-card p-3 text-left text-navy shadow-float"
                aria-label="Open progress note from Ms. Rivera"
              >
                <span className="flex items-center gap-1.5">
                  <span className="bg-brand grid size-5 place-items-center rounded-md text-primary-foreground">
                    <Bell className="size-3" aria-hidden />
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Averra Family
                  </span>
                  <span className="ml-auto text-[10px] text-muted-foreground">now</span>
                </span>
                <span className="mt-2 block text-[13px] font-semibold leading-snug">
                  Progress note · Ms. Rivera
                </span>
                <span className="mt-1 line-clamp-4 block text-[12px] leading-relaxed text-muted-foreground">
                  {message}
                </span>
              </motion.button>
            ) : (
              <div className="mt-10 text-center">
                <p className="text-[11px] text-on-dark/70">Lock screen</p>
                {onSendSample ? (
                  <button
                    type="button"
                    onClick={onSendSample}
                    className="mt-4 rounded-full bg-on-dark/15 px-3 py-1.5 text-[11px] font-medium text-on-dark"
                  >
                    Send the sample note
                  </button>
                ) : (
                  <p className="mt-2 text-[11px] text-on-dark/60">The note appears here.</p>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex h-full flex-col bg-cloud text-navy">
            <div className="border-b border-hairline px-3.5 py-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-lavender">
                Averra Family
              </p>
              <p className="mt-1 text-sm font-semibold tracking-tight">Ms. Elena Rivera</p>
              <p className="text-[11px] text-muted-foreground">About Alex Morgan · just now</p>
            </div>
            <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 py-3">
              <p className="rounded-2xl rounded-tl-md bg-card p-3 text-[12px] leading-relaxed shadow-soft">
                {message}
              </p>
              {reply && (
                <p className="ml-6 rounded-2xl rounded-br-md bg-lavender-soft p-3 text-[12px] leading-relaxed">
                  {reply}
                </p>
              )}
              <p className="text-center text-[10px] text-muted-foreground">Simulated delivery</p>
            </div>
            <form
              className="border-t border-hairline p-2.5"
              onSubmit={(event) => {
                event.preventDefault();
                submitReply();
              }}
            >
              {reply ? (
                <p className="px-1 py-1.5 text-center text-[11px] text-muted-foreground">
                  Reply stays in this demo.
                </p>
              ) : (
                <div className="flex items-end gap-2">
                  <label className="sr-only" htmlFor={`parent-reply-${size}`}>
                    Reply to teacher
                  </label>
                  <textarea
                    id={`parent-reply-${size}`}
                    value={draft}
                    rows={2}
                    placeholder="Reply to Ms. Rivera"
                    onChange={(event) => setDraft(event.target.value)}
                    className="min-h-0 w-full resize-none rounded-xl border border-hairline bg-card px-2.5 py-1.5 text-[12px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-navy px-2.5 py-1.5 text-[11px] font-medium text-on-dark"
                  >
                    Send
                  </button>
                </div>
              )}
            </form>
          </div>
        )}
      </PhoneFrame>
      <p className="mt-3 text-center text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {message ? "Delivered · simulated" : "Parent iPhone · simulated"}
      </p>
    </div>
  );
}
