import { afterEach, describe, expect, it, vi } from "vitest";
import {
  BOOK_INTERESTS,
  CAL_BRAND,
  DEFAULT_CAL_LINK,
  bookHref,
  calBookingUrl,
  parseBookInterest,
  readCalLink,
  validateBookSearch,
} from "./booking";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("booking link", () => {
  it("keeps one public default and builds the Cal.com page URL from it", () => {
    expect(DEFAULT_CAL_LINK).toBe("jon-delorme-ac2c6h/averra-demo");
    expect(CAL_BRAND).toBe("#8175F5");
    expect(calBookingUrl()).toBe("https://cal.com/jon-delorme-ac2c6h/averra-demo");
    expect(readCalLink()).toBe(DEFAULT_CAL_LINK);
  });

  it("reads a valid VITE_CAL_LINK and ignores anything else", () => {
    vi.stubEnv("VITE_CAL_LINK", "  team/other-demo  ");
    expect(readCalLink()).toBe("team/other-demo");
    expect(calBookingUrl()).toBe("https://cal.com/team/other-demo");

    vi.stubEnv("VITE_CAL_LINK", "https://evil.example/phish");
    expect(readCalLink()).toBe(DEFAULT_CAL_LINK);
    vi.stubEnv("VITE_CAL_LINK", "");
    expect(readCalLink()).toBe(DEFAULT_CAL_LINK);
  });

  it("only forwards known package interests into the booking path", () => {
    expect(BOOK_INTERESTS).toEqual(["AVERRA Essential", "AVERRA Plus", "AVERRA Institutional"]);
    expect(parseBookInterest(" AVERRA Plus ")).toBe("AVERRA Plus");
    expect(parseBookInterest("Tuesday at 2:00")).toBeNull();
    expect(parseBookInterest(null)).toBeNull();
    expect(bookHref()).toBe("/book");
    expect(bookHref("AVERRA Essential")).toBe("/book?interest=AVERRA+Essential");
    expect(bookHref("not a plan")).toBe("/book");
    expect(validateBookSearch({ interest: "AVERRA Institutional" })).toEqual({
      interest: "AVERRA Institutional",
    });
    expect(validateBookSearch({ interest: ["AVERRA Plus"] })).toEqual({});
    expect(validateBookSearch({})).toEqual({});
  });
});
