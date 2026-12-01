import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { DemoForm } from "./schema";
import {
  WEB3FORMS_ENDPOINT,
  demoRequestEmailBody,
  demoRequestLines,
  demoRequestSubject,
  readWeb3FormsAccessKey,
  sendDemoRequestEmail,
} from "./notify";

const bookingsInbox = ["Crewistrybookings", "gmail.com"].join("@");

const sample: DemoForm = {
  fullName: "Ada Lovelace",
  email: "ada@northshore.edu",
  jobTitle: "Director of Technology",
  schoolName: "North Shore Academy",
  schoolLocation: "Boston, MA",
  enrollment: "500–999",
  software: ["Canvas", "Other"],
  otherSoftware: "FACTS",
  interests: ["Teacher workflows", "Parent communication"],
  packagePreference: "Plus",
  notes: "Please include the head of school.",
};

function filesUnder(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? filesUnder(full) : [full];
  });
}

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("demo request email", () => {
  it("uses the school name in the subject and lists every answer", () => {
    expect(demoRequestSubject("North Shore Academy")).toBe(
      "New AVERRA demo request: North Shore Academy",
    );
    expect(demoRequestSubject("Line\nBreak Academy")).toBe(
      "New AVERRA demo request: Line Break Academy",
    );

    const lines = Object.fromEntries(
      demoRequestLines(sample).map(({ label, value }) => [label, value]),
    );
    expect(lines).toEqual({
      Name: "Ada Lovelace",
      Role: "Director of Technology",
      Email: "ada@northshore.edu",
      School: "North Shore Academy",
      Location: "Boston, MA",
      Enrollment: "500–999",
      "Current software": "Canvas, FACTS",
      Interests: "Teacher workflows, Parent communication",
      "Package preference": "Plus",
      Notes: "Please include the head of school.",
    });
  });

  it("says when optional answers were left blank", () => {
    const lines = Object.fromEntries(
      demoRequestLines({
        ...sample,
        software: [],
        otherSoftware: "",
        packagePreference: "",
        notes: "  ",
      }).map(({ label, value }) => [label, value]),
    );
    expect(lines["Current software"]).toBe("None listed");
    expect(lines["Package preference"]).toBe("Not specified");
    expect(lines["Notes"]).toBe("None");
  });

  it("posts a readable Web3Forms payload and never the bookings inbox", () => {
    const body = demoRequestEmailBody(sample, "public-access-key");
    expect(body["access_key"]).toBe("public-access-key");
    expect(body["subject"]).toBe("New AVERRA demo request: North Shore Academy");
    expect(body["from_name"]).toBe("AVERRA website");
    expect(body["replyto"]).toBe("ada@northshore.edu");
    expect(body["message"]).toContain("Role: Director of Technology");
    expect(body["message"]).toContain("School: North Shore Academy");
    expect(body["message"]).toContain("Enrollment: 500–999");
    expect(body["Role"]).toBe("Director of Technology");
    expect(JSON.stringify(body).toLowerCase()).not.toContain(bookingsInbox.toLowerCase());
  });

  it("reads a trimmed access key and treats a blank one as unset", () => {
    expect(readWeb3FormsAccessKey()).toBe("");
    vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "  public-access-key  ");
    expect(readWeb3FormsAccessKey()).toBe("public-access-key");
    vi.stubEnv("VITE_WEB3FORMS_ACCESS_KEY", "   ");
    expect(readWeb3FormsAccessKey()).toBe("");
  });

  it("does not call the network or throw when the access key is missing", async () => {
    const fetchImpl = vi.fn();
    const warn = vi.fn();
    const result = await sendDemoRequestEmail(sample, { accessKey: "  ", fetchImpl, warn });
    expect(result).toEqual({ sent: false, reason: "missing-key" });
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("VITE_WEB3FORMS_ACCESS_KEY"));
  });

  it("posts to Web3Forms when a key is configured", async () => {
    const fetchImpl = vi.fn(async () => Response.json({ success: true, message: "ok" }));
    const warn = vi.fn();
    const result = await sendDemoRequestEmail(sample, {
      accessKey: "public-access-key",
      fetchImpl,
      warn,
    });
    expect(result).toEqual({ sent: true });
    expect(warn).not.toHaveBeenCalled();
    expect(fetchImpl).toHaveBeenCalledTimes(1);
    const [url, init] = fetchImpl.mock.calls[0]!;
    expect(url).toBe(WEB3FORMS_ENDPOINT);
    expect(init?.method).toBe("POST");
    expect(new Headers(init?.headers).get("Accept")).toBe("application/json");
    expect(JSON.parse(String(init?.body))["subject"]).toBe(
      "New AVERRA demo request: North Shore Academy",
    );
  });

  it("reports a rejected or failed response without throwing", async () => {
    const warn = vi.fn();
    const rejected = await sendDemoRequestEmail(sample, {
      accessKey: "public-access-key",
      fetchImpl: vi.fn(async () =>
        Response.json({ success: false, message: "Invalid access key" }),
      ),
      warn,
    });
    expect(rejected).toEqual({ sent: false, reason: "request-failed" });
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Invalid access key"));

    const down = await sendDemoRequestEmail(sample, {
      accessKey: "public-access-key",
      fetchImpl: vi.fn(async () => {
        throw new Error("offline");
      }),
      warn,
    });
    expect(down).toEqual({ sent: false, reason: "request-failed" });
  });

  it("does not echo the access key when Web3Forms returns it in an error", async () => {
    const warn = vi.fn();
    await sendDemoRequestEmail(sample, {
      accessKey: "public-access-key",
      fetchImpl: vi.fn(async () =>
        Response.json({ success: false, message: "bad key public-access-key" }, { status: 400 }),
      ),
      warn,
    });
    expect(warn.mock.calls[0]?.[0]).not.toContain("public-access-key");
  });

  it("keeps the bookings inbox out of client source", () => {
    const hits = filesUnder(path.resolve("src")).filter((file) =>
      readFileSync(file, "utf8").toLowerCase().includes(bookingsInbox.toLowerCase()),
    );
    expect(hits).toEqual([]);
  });
});
