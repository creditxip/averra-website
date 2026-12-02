import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Language } from "./model";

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
};

const Ctx = createContext<Shared | null>(null);

export function SharedProvider({ children }: { children: ReactNode }) {
  const [sentBody, setSentBody] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>("English");
  const [read, setRead] = useState(false);
  const [reply, setReply] = useState<string | null>(null);
  const [wellbeingOpen, setWellbeingOpen] = useState(false);
  const [wellbeingReviewed, setWellbeingReviewed] = useState(false);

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
    }),
    [sentBody, language, read, reply, wellbeingOpen, wellbeingReviewed],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShared(): Shared {
  const value = useContext(Ctx);
  if (!value) throw new Error("Demo shared state is missing");
  return value;
}
