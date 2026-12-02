import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DEMO_HEAD_META } from "@/routes/demo";
import {
  LOCAL_DEV_ACCESS_CODE,
  accessCodes,
  demoAllowed,
  parseAccessCodes,
  validateDemoSearch,
} from "./access";

describe("demo access codes", () => {
  it("parses a comma-separated list and drops blanks", () => {
    expect(parseAccessCodes(" alpha , beta,, alpha ")).toEqual(["alpha", "beta"]);
    expect(parseAccessCodes(undefined)).toEqual([]);
    expect(parseAccessCodes("   ")).toEqual([]);
  });

  it("fails closed when no codes are configured outside dev", () => {
    expect(accessCodes(undefined, false)).toEqual([]);
    expect(accessCodes("", false)).toEqual([]);
    expect(demoAllowed(LOCAL_DEV_ACCESS_CODE, null, accessCodes(undefined, false))).toBe(false);
  });

  it("uses the documented local code only for a dev server with no env var", () => {
    expect(accessCodes(undefined, true)).toEqual([LOCAL_DEV_ACCESS_CODE]);
    expect(accessCodes("customer-one", true)).toEqual(["customer-one"]);
  });

  it("allows a matching url code and ignores storage when the url code is wrong", () => {
    const codes = ["customer-one"];
    expect(demoAllowed("customer-one", null, codes)).toBe(true);
    expect(demoAllowed("nope", "customer-one", codes)).toBe(false);
    expect(demoAllowed(undefined, "customer-one", codes)).toBe(true);
    expect(demoAllowed(undefined, "revoked", codes)).toBe(false);
    expect(demoAllowed(undefined, null, codes)).toBe(false);
  });

  it("keeps the route out of search indexes", () => {
    expect(DEMO_HEAD_META).toContainEqual({ name: "robots", content: "noindex,nofollow" });
    const robots = readFileSync("public/robots.txt", "utf8");
    const groups = robots.split(/\n\s*\n/).filter((block) => block.includes("User-agent:"));
    expect(groups.length).toBeGreaterThan(0);
    for (const group of groups) expect(group).toMatch(/Disallow:\s*\/demo\b/);
  });

  it("reads only a non-empty access string from the query", () => {
    expect(validateDemoSearch({ access: " customer-one " })).toEqual({ access: "customer-one" });
    expect(validateDemoSearch({})).toEqual({});
    expect(validateDemoSearch({ access: "  " })).toEqual({});
    expect(validateDemoSearch({ access: ["customer-one"] })).toEqual({});
  });
});
