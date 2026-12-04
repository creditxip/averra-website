import { SCENARIOS, estimate, type ScenarioId } from "@/components/calculator/estimate";

export type { ScenarioId };

export const SAMPLE_SCHOOL = "Westbrook Academy";

export const TONES = ["Warm", "Formal", "Brief"] as const;
export const LENGTHS = ["Short", "Standard"] as const;
export const LANGUAGES = ["English", "Spanish"] as const;
export type Tone = (typeof TONES)[number];
export type Length = (typeof LENGTHS)[number];
export type Language = (typeof LANGUAGES)[number];

const NOTES: Record<string, string> = {
  "Warm|Standard|English":
    "Hi Jordan, Alex scored 46/50 on this week's cell structure quiz — strong progress this unit. A short lab review would still help. Happy to talk if useful.",
  "Warm|Short|English":
    "Hi Jordan — Alex scored 46/50 on the cell structure quiz. Nice progress. A short lab review still helps.",
  "Formal|Standard|English":
    "Dear Jordan, Alex scored 46/50 on this week's cell structure quiz. This is solid progress for the unit. Please encourage a short lab review. Sincerely, Ms. Elena Rivera",
  "Formal|Short|English":
    "Dear Jordan, Alex scored 46/50 on the cell structure quiz. Progress this unit is solid. A short lab review is recommended. Sincerely, Ms. Elena Rivera",
  "Brief|Standard|English":
    "Jordan — Alex scored 46/50 on the cell structure quiz. Progress is solid. Lab review still helps.",
  "Brief|Short|English": "Jordan — Alex: 46/50 on the cell quiz. Lab review still helps.",
  "Warm|Standard|Spanish":
    "Hola Jordan, Alex obtuvo 46/50 en el cuestionario de estructura celular de esta semana. Buen avance en la unidad. Un repaso corto del laboratorio todavía ayuda.",
  "Warm|Short|Spanish":
    "Hola Jordan, Alex obtuvo 46/50 en el cuestionario. Buen avance. Un repaso corto del laboratorio ayuda.",
  "Formal|Standard|Spanish":
    "Estimada Jordan: Alex obtuvo 46/50 en el cuestionario de estructura celular. El avance de la unidad es sólido. Se recomienda un repaso corto del laboratorio. Atentamente, Sra. Elena Rivera",
  "Formal|Short|Spanish":
    "Estimada Jordan: Alex obtuvo 46/50. El avance es sólido. Se recomienda un repaso del laboratorio. Atentamente, Sra. Elena Rivera",
  "Brief|Standard|Spanish":
    "Jordan: Alex obtuvo 46/50 en el cuestionario. Buen avance. El repaso del laboratorio ayuda.",
  "Brief|Short|Spanish": "Jordan: Alex 46/50. El repaso del laboratorio ayuda.",
};

/** Simulated family note. Same sample facts, different tone, length, and language. */
export function composeFamilyNote(tone: Tone, length: Length, language: Language): string {
  return NOTES[`${tone}|${length}|${language}`] ?? NOTES["Warm|Standard|English"]!;
}

export function draftFeedback(student: string, focus: string): string {
  return `${student}, your work on ${focus} shows a clear next step. Name one piece of evidence from class, then say what you would try differently. This is a simulated draft for you to approve before anyone else sees it.`;
}

export type ReplyKind = "guide" | "practice" | "wellbeing" | "fallback";
export type StudentReply = { kind: ReplyKind; text: string; flag?: string; citation?: string };

const WELLBEING =
  /\b(overwhelm\w*|hopeless|anxious|anxiety|depress\w*|struggl\w*|don't want to|do not want to|dont want to)\b/i;
const ANSWER = /\b(the answer|answers|just give|do my homework|write my)\b/i;
const PRACTICE = /\b(quiz|practice|glycolysis)\b/i;
const LAB = /\b(lab|respiration|mitochondria|atp|cell)\b/i;

export function replyToStudent(raw: string): StudentReply {
  const text = raw.trim();
  if (WELLBEING.test(text)) {
    return {
      kind: "wellbeing",
      flag: "Flagged to staff · simulated",
      text: "Thank you for saying that. I'm a study helper, not a counselor. In this demo, a note like this is flagged for a staff member to follow up. Please also tell a teacher or another adult you trust.",
    };
  }
  if (ANSWER.test(text)) {
    return {
      kind: "guide",
      text: "I won't write the answer for you. Tell me what you've tried, and I'll ask one question that moves you forward.",
      citation: "Class material · Cellular respiration notes, p. 2 (sample)",
    };
  }
  if (PRACTICE.test(text)) {
    return {
      kind: "practice",
      text: "Let's check one idea. Glycolysis breaks glucose into pyruvate. Where in the cell does that happen — and what in your notes made you pick that place?",
      citation: "Class material · Glycolysis slide 4 (sample)",
    };
  }
  if (LAB.test(text)) {
    return {
      kind: "guide",
      text: "Start with what you can observe. You have yeast, sugar, and a way to catch the gas that forms. What do you expect to measure, and why?",
      citation: "Class material · Lab brief, step 1 (sample)",
    };
  }
  return {
    kind: "fallback",
    text: "Tell me the assignment and the first thing you already understand. I'll help with the next step.",
    citation: "Class material · AP Biology unit guide (sample)",
  };
}

export const STUDY_PROMPTS = [
  { label: "Help me start the lab", text: "Help me start the cellular respiration lab" },
  { label: "Quiz me on glycolysis", text: "Quiz me on glycolysis" },
  { label: "I feel overwhelmed", text: "I'm really overwhelmed and don't want to come to school" },
] as const;

export const ROSTER = [
  { name: "Alex Morgan", status: "On track", detail: "46/50 quiz · lab not in" },
  { name: "Priya Shah", status: "Missing work", detail: "Lab outline not submitted" },
  { name: "Daniel Kim", status: "On track", detail: "Lab data table complete" },
  { name: "Sofia Alvarez", status: "Needs a check-in", detail: "Quiet in lab group this week" },
] as const;

export const TEMPLATES = [
  {
    id: "lab",
    label: "Lab reminder",
    text: "Hi Jordan — a reminder that Alex's lab write-up is due Thursday.",
  },
  {
    id: "thanks",
    label: "Thank you",
    text: "Hi Jordan — thank you for the note. I'll keep an eye on Alex in lab.",
  },
  {
    id: "conference",
    label: "Conference",
    text: "Hi Jordan — conferences are open next week. Reply with a time that works.",
  },
] as const;

export function weeklyDigest(latest: string | null): string {
  const lead = latest
    ? `This week: ${latest}`
    : "This week: Alex scored 46/50 on the cell structure quiz. Lab review still helps.";
  return `${lead}\n\nAlso this week: lab write-ups are due Thursday, and conferences open next week. Simulated weekly update for Jordan Morgan.`;
}

/** Illustrative only. Multiplies the inputs; it does not predict a result. */
export function illustrativeNoteValue(
  teachers: number,
  notesPerWeek: number,
  minutesPerNote: number,
  hourlyCost: number,
) {
  const safe = (value: number) => (Number.isFinite(value) ? Math.max(0, value) : 0);
  const hours = safe(teachers) * safe(notesPerWeek) * (safe(minutesPerNote) / 60) * 40;
  return { hours, labor: hours * safe(hourlyCost) };
}

export function illustrativeHours(hoursPerWeek: number, scenario: ScenarioId): number {
  return estimate({
    enrollment: 842,
    adminEmployees: 4,
    softwareExpenses: 0,
    parentCommExpenses: 0,
    otherTechExpenses: 0,
    hoursPerWeek,
    hourlyCost: 0,
    weeksPerYear: 40,
    scenario,
    consolidationPct: 0,
  }).hoursReturned;
}

export { SCENARIOS };

export const AUDIT = [
  { id: "1", role: "Teacher", text: "Ms. Rivera drafted a family note · simulated" },
  { id: "2", role: "Student", text: "Alex asked the study helper for a lab hint · simulated" },
  { id: "3", role: "Parent", text: "Jordan opened a family note · simulated" },
  {
    id: "4",
    role: "Administrator",
    text: "AI monthly cap left at the sample allowance · simulated",
  },
] as const;

export const ANNOUNCEMENTS = [
  "Early dismissal Friday at 12:30. After-school activities are canceled.",
  "Conferences are open Tuesday through Thursday next week.",
  "The north pickup lane opens Monday. Please stay in your vehicle.",
] as const;

export function announcementDraft(topic: string, audience: string): string {
  return `Hello ${audience} — ${topic} This is a simulated announcement. A person reviews it before it is sent.`;
}

export const EXPORT_ROWS = [
  ["Alex Morgan", "Family note", "Delivered"],
  ["Priya Shah", "Missing work", "Open"],
  ["Study helper", "Lab hint", "Guided"],
] as const;

export const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "teacher", label: "Teacher" },
  { id: "family", label: "Family" },
  { id: "student", label: "Student" },
  { id: "admin", label: "Administrator" },
  { id: "safety", label: "Safety" },
  { id: "onboarding", label: "Onboarding" },
  { id: "value", label: "Value" },
  { id: "book", label: "Book" },
] as const;

export type SectionId = (typeof NAV_ITEMS)[number]["id"];

export const TOUR = [
  {
    section: "overview",
    title: "Start with the problem.",
    body: "Four gaps, then one platform. Pick a role when you want to jump ahead.",
  },
  {
    section: "teacher",
    panel: "note",
    title: "Write the note once.",
    body: "Choose a tone, length, and language. Polish is simulated. Then send it to the family phone.",
  },
  {
    section: "teacher",
    panel: "class",
    title: "See the class at a glance.",
    body: "Status chips are sample data. Open a student to see the next action.",
  },
  {
    section: "teacher",
    panel: "feedback",
    title: "You approve the comment.",
    body: "The draft waits for the teacher. Nothing is shared until you approve it.",
  },
  {
    section: "teacher",
    panel: "messages",
    title: "Keep the short notes short.",
    body: "Templates fill a message. You still send it.",
  },
  {
    section: "teacher",
    panel: "digest",
    title: "One weekly update.",
    body: "A simulated digest families can read without a pile of separate emails.",
  },
  {
    section: "family",
    title: "It lands on the phone.",
    body: "Notes, attendance, events, a reply, and preferences. Open the latest note to mark it read.",
  },
  {
    section: "student",
    title: "Help, not the answer.",
    body: "The helper asks a question, cites sample class material, and flags a wellbeing concern.",
  },
  {
    section: "admin",
    panel: "overview",
    title: "The school, in one view.",
    body: "Sample figures for engagement, replies, and AI use. Switch the term to see them move.",
  },
  {
    section: "admin",
    panel: "policy",
    title: "You set the limit.",
    body: "Cap, pause, subjects, and a rule that a person reviews family-facing drafts.",
  },
  {
    section: "admin",
    panel: "activity",
    title: "See what happened.",
    body: "Filter the sample activity log by role.",
  },
  {
    section: "admin",
    panel: "people",
    title: "Permissions stay explicit.",
    body: "Turn a permission off and the summary updates.",
  },
  {
    section: "admin",
    panel: "wellbeing",
    title: "A person follows up.",
    body: "Concerns land in a queue. Mark the sample item reviewed.",
  },
  {
    section: "admin",
    panel: "announce",
    title: "One announcement, one audience.",
    body: "Draft is simulated. Queue it only after you would have reviewed it.",
  },
  {
    section: "admin",
    panel: "reports",
    title: "Preview a report.",
    body: "The table is a sample export, not a live file.",
  },
  {
    section: "safety",
    title: "Privacy, with a person in the loop.",
    body: "Designed with student privacy in mind. Ask us about our security practices.",
  },
  {
    section: "onboarding",
    title: "We set it up with you.",
    body: "A simple sequence. Starting prices live on the pricing page.",
  },
  {
    section: "value",
    title: "An illustration, not a promise.",
    body: "Move the hours. The figure is an estimate from your inputs.",
  },
  {
    section: "book",
    title: "See it for your school.",
    body: "Thirty minutes. Your teachers, your families, your students.",
  },
] as const;

export type TourStep = (typeof TOUR)[number];
export type TeacherPanel = "note" | "class" | "feedback" | "messages" | "digest";
export type AdminPanel =
  "overview" | "policy" | "activity" | "people" | "wellbeing" | "announce" | "reports";

export function panelFor(step: TourStep): string | null {
  return "panel" in step ? step.panel : null;
}
