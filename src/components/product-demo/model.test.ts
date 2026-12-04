import { describe, expect, it } from "vitest";
import {
  announcementDraft,
  composeFamilyNote,
  draftFeedback,
  illustrativeHours,
  illustrativeNoteValue,
  replyToStudent,
  weeklyDigest,
} from "./model";

describe("family note composer", () => {
  it("changes tone, length, and language without inventing a new student", () => {
    const warm = composeFamilyNote("Warm", "Standard", "English");
    const brief = composeFamilyNote("Brief", "Short", "English");
    const formal = composeFamilyNote("Formal", "Standard", "English");
    const spanish = composeFamilyNote("Warm", "Standard", "Spanish");
    expect(warm).toMatch(/46\/50/);
    expect(brief.length).toBeLessThan(warm.length);
    expect(formal.startsWith("Dear Jordan")).toBe(true);
    expect(spanish).toMatch(/46\/50/);
    expect(spanish).not.toBe(warm);
  });
});

describe("teacher approval draft", () => {
  it("keeps the comment with the teacher until they approve it", () => {
    const draft = draftFeedback("Alex Morgan", "cell structure");
    expect(draft).toMatch(/Alex Morgan/);
    expect(draft).toMatch(/simulated draft/i);
    expect(draft).toMatch(/approve/i);
  });
});

describe("study helper", () => {
  it("guides, cites sample class material, and flags wellbeing", () => {
    const lab = replyToStudent("Help me start the cellular respiration lab");
    expect(lab.text).toMatch(/what do you expect to measure/i);
    expect(lab.citation).toMatch(/sample/i);
    expect(replyToStudent("just give me the answer").text).toMatch(/won't write the answer/i);
    const flagged = replyToStudent("I'm really overwhelmed");
    expect(flagged.flag).toMatch(/Flagged to staff/);
  });
});

describe("digest and announcement", () => {
  it("includes the sent note when one exists", () => {
    expect(weeklyDigest("Alex scored 46/50.")).toMatch(/Alex scored 46\/50/);
    expect(weeklyDigest(null)).toMatch(/Simulated weekly update/);
    expect(announcementDraft("Conferences are open.", "Families")).toMatch(
      /simulated announcement/i,
    );
  });
});

describe("illustrative hours", () => {
  it("multiplies the note inputs without treating them as a promise", () => {
    expect(illustrativeNoteValue(2, 1, 60, 10)).toEqual({ hours: 80, labor: 800 });
    expect(illustrativeNoteValue(Number.NaN, -4, 10, 20).hours).toBe(0);
  });

  it("moves when the inputs move and stays an estimate", () => {
    const low = illustrativeHours(4, "conservative");
    const high = illustrativeHours(8, "ambitious");
    expect(high).toBeGreaterThan(low);
    expect(low).toBeGreaterThan(0);
  });
});
