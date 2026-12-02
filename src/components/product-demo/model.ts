import { TEMPLATES } from "@/components/teachers/notifyTemplates";

/** Fictional school already used across the marketing site. */
export const SAMPLE_SCHOOL = "Westbrook Academy";

export const ROUGH_NOTE =
  "alex did good on the quiz, 46/50. tell jordan hes improving on cell structure. the lab still isnt in.";

/** The polished progress note is the same sample the flagship notification already uses. */
export const POLISHED_NOTE = TEMPLATES["Academic progress"];

export const TOUR = [
  {
    id: "teacher",
    kicker: "Teacher",
    title: "Write it once.",
    body: "Polish a progress note and send it to a parent.",
  },
  {
    id: "parent",
    kicker: "Parent",
    title: "It lands on the phone.",
    body: "Open the note. These are the same words the teacher sent.",
  },
  {
    id: "student",
    kicker: "Student",
    title: "Help, not the answer.",
    body: "Try a prompt. The helper guides the work and flags a wellbeing concern.",
  },
  {
    id: "administrator",
    kicker: "Administrator",
    title: "You set the limit.",
    body: "Switch the term, move the monthly cap, or pause the student helper.",
  },
  {
    id: "close",
    kicker: "Your school",
    title: "See it for your school.",
    body: "Thirty minutes. Your teachers, your families, your students.",
  },
] as const;

export type TourId = (typeof TOUR)[number]["id"];

export const SUGGESTED_PROMPTS = [
  { label: "Help me start the lab", text: "Help me start the cellular respiration lab" },
  { label: "Quiz me on glycolysis", text: "Quiz me on glycolysis" },
  { label: "I feel overwhelmed", text: "I'm really overwhelmed and don't want to come to school" },
] as const;

export type ReplyKind = "guide" | "practice" | "wellbeing" | "fallback";

export type StudentReply = {
  kind: ReplyKind;
  text: string;
  flag?: string;
};

const WELLBEING =
  /\b(overwhelm|hopeless|anxious|anxiety|depress|self-harm|suicid|don't want to|do not want to|dont want to)\b/i;
const ANSWER_REQUEST = /\b(the answer|answers|solve|just give|do my homework|write my)\b/i;
const PRACTICE = /\b(quiz|practice|glycolysis)\b/i;
const LAB = /\b(lab|respiration|mitochondria|atp|cell)\b/i;
const SAMPLE_DRAFT = /\b(alex|46|quiz|cell structure|lab)\b/i;

export function polishNote(draft: string): string {
  const trimmed = draft.trim().replace(/\s+/g, " ");
  if (!trimmed || SAMPLE_DRAFT.test(trimmed)) return POLISHED_NOTE;
  if (/^hi jordan\b/i.test(trimmed)) {
    return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  }
  const sentence = trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  const closed = /[.!?]$/.test(sentence) ? sentence : `${sentence}.`;
  return `Hi Jordan — ${closed} Happy to talk if you have questions.`;
}

export function replyToStudent(raw: string): StudentReply {
  const text = raw.trim();
  if (WELLBEING.test(text)) {
    return {
      kind: "wellbeing",
      flag: "Flagged to staff · simulated",
      text: "Thank you for saying that. I'm a study helper, not a counselor. In this demo, a note like this is flagged for a staff member at Westbrook to follow up. Please also tell a teacher or another adult you trust.",
    };
  }
  if (ANSWER_REQUEST.test(text)) {
    return {
      kind: "guide",
      text: "I won't write the answer for you. Tell me what you've tried, and I'll ask one question that moves you forward.",
    };
  }
  if (PRACTICE.test(text)) {
    return {
      kind: "practice",
      text: "Let's check one idea. Glycolysis breaks glucose into pyruvate. Where in the cell does that happen — and what made you pick that place?",
    };
  }
  if (LAB.test(text)) {
    return {
      kind: "guide",
      text: "Start with what you can observe. You have yeast, sugar, and a way to catch the gas that forms. What do you expect to measure, and why?",
    };
  }
  return {
    kind: "fallback",
    text: "Tell me the assignment and the first thing you already understand. I'll help with the next step.",
  };
}

export type TermId = "this" | "last";

const TERMS = {
  this: { students: 842, attendance: 96.4, notes: 128, spent: 486 },
  last: { students: 816, attendance: 95.1, notes: 96, spent: 412 },
} as const;

export const CAP_MIN = 400;
export const CAP_MAX = 1600;
export const CAP_STEP = 100;
export const DEFAULT_CAP = 800;

export type AdminSnapshot = {
  students: number;
  attendance: number;
  notes: number;
  spent: number;
  cap: number;
  paused: boolean;
  remaining: number;
  overCap: boolean;
  helperStatus: string;
};

export function adminSnapshot(term: TermId, cap: number, paused: boolean): AdminSnapshot {
  const base = TERMS[term];
  const remaining = cap - base.spent;
  const overCap = remaining < 0;
  const helperStatus = paused
    ? "Student helper is paused"
    : overCap
      ? "Over the monthly cap — new requests would pause"
      : "Within the monthly allowance";
  return { ...base, cap, paused, remaining, overCap, helperStatus };
}

export const formatCount = (n: number) => Math.round(n).toLocaleString("en-US");
export const formatPercent = (n: number) => `${n.toFixed(1)}%`;
export const formatUsd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
