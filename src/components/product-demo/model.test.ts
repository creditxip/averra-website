import { describe, expect, it } from "vitest";
import {
  DEFAULT_CAP,
  POLISHED_NOTE,
  ROUGH_NOTE,
  SUGGESTED_PROMPTS,
  adminSnapshot,
  polishNote,
  replyToStudent,
} from "./model";

describe("progress note polish", () => {
  it("turns the sample draft into the shared parent note", () => {
    expect(polishNote(ROUGH_NOTE)).toBe(POLISHED_NOTE);
    expect(POLISHED_NOTE).toMatch(/Alex scored 46\/50/);
    expect(polishNote("")).toBe(POLISHED_NOTE);
  });

  it("keeps a note that is not about the sample quiz", () => {
    const polished = polishNote("field trip is friday");
    expect(polished.startsWith("Hi Jordan")).toBe(true);
    expect(polished).toMatch(/field trip is friday/i);
    expect(polished).not.toMatch(/46\/50/);
  });

  it("does not stack a second greeting", () => {
    expect(polishNote("Hi Jordan, the field trip is Friday")).toBe(
      "Hi Jordan, the field trip is Friday.",
    );
  });
});

describe("study helper replies", () => {
  it("guides the lab instead of finishing it", () => {
    const reply = replyToStudent(SUGGESTED_PROMPTS[0]!.text);
    expect(reply.kind).toBe("guide");
    expect(reply.text).toMatch(/what do you expect to measure/i);
    expect(reply.flag).toBeUndefined();
  });

  it("asks a question instead of giving the glycolysis answer", () => {
    const reply = replyToStudent(SUGGESTED_PROMPTS[1]!.text);
    expect(reply.kind).toBe("practice");
    expect(reply.text).not.toMatch(/cytoplasm/i);
  });

  it("flags a wellbeing concern for staff", () => {
    const reply = replyToStudent(SUGGESTED_PROMPTS[2]!.text);
    expect(reply.kind).toBe("wellbeing");
    expect(reply.flag).toBe("Flagged to staff · simulated");
    expect(reply.text).toMatch(/not a counselor/i);
  });

  it("refuses a request for the finished answer", () => {
    expect(replyToStudent("just give me the answer to the lab").text).toMatch(
      /won't write the answer/i,
    );
  });

  it("falls back to a next step", () => {
    expect(replyToStudent("hello there").kind).toBe("fallback");
  });
});

describe("administrator snapshot", () => {
  it("changes the key numbers with the term", () => {
    const current = adminSnapshot("this", DEFAULT_CAP, false);
    const previous = adminSnapshot("last", DEFAULT_CAP, false);
    expect(current.students).toBe(842);
    expect(previous.students).toBe(816);
    expect(current.notes).not.toBe(previous.notes);
    expect(current.helperStatus).toBe("Within the monthly allowance");
  });

  it("pauses new requests when the cap is below spend", () => {
    const over = adminSnapshot("this", 400, false);
    expect(over.overCap).toBe(true);
    expect(over.spent).toBeGreaterThan(over.cap);
    expect(over.helperStatus).toMatch(/new requests would pause/i);
  });

  it("reports a paused helper without calling the allowance unlimited", () => {
    const paused = adminSnapshot("this", DEFAULT_CAP, true);
    expect(paused.helperStatus).toBe("Student helper is paused");
    expect(paused.helperStatus.toLowerCase()).not.toMatch(/unlimited/);
  });
});
