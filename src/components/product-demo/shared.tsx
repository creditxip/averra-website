import { createContext, useContext, useMemo, useRef, useState, type ReactNode } from "react";
import type { Language } from "./model";

export type LabStatus = "missing" | "draft" | "submitted";

export type LabWork = {
  status: LabStatus;
  body: string;
  fileName: string | null;
  submittedAt: string | null;
};

export type ThreadLine = { id: string; from: "student" | "teacher"; text: string };

type Shared = {
  sentBody: string | null;
  language: Language;
  read: boolean;
  reply: string | null;
  sendNote: (body: string, language: Language) => void;
  markRead: () => void;
  sendReply: (text: string) => void;
  wellbeingOpen: boolean;
  wellbeingReviewed: boolean;
  flagWellbeing: () => void;
  reviewWellbeing: () => void;
  lab: LabWork;
  saveLab: (body: string, fileName: string | null) => void;
  submitLab: (body: string, fileName: string | null) => void;
  thread: ThreadLine[];
  studentSays: (text: string) => void;
  teacherReplies: (text: string) => void;
};

const Ctx = createContext<Shared | null>(null);

export function SharedProvider({ children }: { children: ReactNode }) {
  const [sentBody, setSentBody] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>("English");
  const [read, setRead] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [wellbeingOpen, setWellbeingOpen] = useState(false);
  const [wellbeingReviewed, setWellbeingReviewed] = useState(false);
  const [lab, setLab] = useState<LabWork>({
    status: "missing",
    body: "",
    fileName: null,
    submittedAt: null,
  });
  const [thread, setThread] = useState<ThreadLine[]>([
    {
      id: "t0",
      from: "teacher",
      text: "Lab groups are posted. Bring your brief on Thursday. Sample message.",
    },
  ]);
  const replies = useRef(0);

  const value = useMemo<Shared>(
    () => ({
      sentBody,
      language,
      read,
      reply,
      sendNote: (body, nextLanguage) => {
        setSentBody(body);
        setLanguage(nextLanguage);
        setRead(false);
      },
      markRead: () => setRead(true),
      sendReply: (text) => setReply(text),
      wellbeingOpen,
      wellbeingReviewed,
      flagWellbeing: () => {
        setWellbeingOpen(true);
        setWellbeingReviewed(false);
      },
      reviewWellbeing: () => setWellbeingReviewed(true),
      lab,
      saveLab: (body, fileName) =>
        setLab({ status: "draft", body, fileName, submittedAt: null }),
      submitLab: (body, fileName) => {
        replies.current += 1;
        setLab({
          status: "submitted",
          body,
          fileName,
          submittedAt: replies.current === 1 ? "Wed Mar 18, 9:42" : "Wed Mar 18, 9:43",
        });
      },
      thread,
      studentSays: (text) =>
        setThread((current) => [
          ...current,
          { id: `s-${current.length}`, from: "student", text },
          {
            id: `r-${current.length}`,
            from: "teacher",
            text: "Thanks, Alex. I'll look at this in class. Simulated reply from Ms. Rivera.",
          },
        ]),
      teacherReplies: (text) =>
        setThread((current) => [...current, { id: `tr-${current.length}`, from: "teacher", text }]),
    }),
    [sentBody, language, read, reply, wellbeingOpen, wellbeingReviewed, lab, thread],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShared(): Shared {
  const value = useContext(Ctx);
  if (!value) throw new Error("Demo shared state is missing");
  return value;
}
