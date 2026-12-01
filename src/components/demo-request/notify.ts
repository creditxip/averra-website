import type { DemoForm } from "./schema";

// Web3Forms delivers to the inbox that created the access key, so the site
// never stores that address. The key is public by design. Mail is optional:
// a missing key or a failed request must not undo a saved demo request.
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

const MISSING_KEY_WARNING =
  "[demo-request] VITE_WEB3FORMS_ACCESS_KEY is not set, so this request was saved without an email notification.";
const SEND_FAILED_WARNING =
  "[demo-request] Email notification could not be sent. The request is still saved.";

export type DemoEmailResult =
  { sent: true } | { sent: false; reason: "missing-key" | "request-failed" };

export type DemoEmailDeps = {
  accessKey?: string;
  fetchImpl?: typeof fetch;
  warn?: (message: string) => void;
};

type Web3FormsResponse = {
  success?: boolean;
  message?: string;
  body?: { message?: string };
};

export function readWeb3FormsAccessKey(): string {
  const env = import.meta.env;
  const raw = env["VITE_WEB3FORMS_ACCESS_KEY"];
  return typeof raw === "string" ? raw.trim() : "";
}

export function formatCurrentSoftware(form: Pick<DemoForm, "software" | "otherSoftware">): string {
  const names = form.software.filter((name) => name !== "Other");
  const other = form.otherSoftware.trim();
  if (form.software.includes("Other") && other) names.push(other);
  return names.length > 0 ? names.join(", ") : "None listed";
}

export function demoRequestSubject(schoolName: string): string {
  const school = schoolName.replace(/[\r\n]+/g, " ").trim();
  return `New AVERRA demo request: ${school}`;
}

/** Every answer on the form, in the order a person would read them. */
export function demoRequestLines(form: DemoForm): { label: string; value: string }[] {
  return [
    { label: "Name", value: form.fullName },
    { label: "Role", value: form.jobTitle },
    { label: "Email", value: form.email },
    { label: "School", value: form.schoolName },
    { label: "Location", value: form.schoolLocation },
    { label: "Enrollment", value: form.enrollment },
    { label: "Current software", value: formatCurrentSoftware(form) },
    { label: "Interests", value: form.interests.join(", ") },
    { label: "Package preference", value: form.packagePreference || "Not specified" },
    { label: "Notes", value: form.notes.trim() || "None" },
  ];
}

export function demoRequestEmailBody(form: DemoForm, accessKey: string): Record<string, string> {
  const lines = demoRequestLines(form);
  const fields = Object.fromEntries(lines.map(({ label, value }) => [label, value]));
  return {
    access_key: accessKey,
    subject: demoRequestSubject(form.schoolName),
    from_name: "AVERRA website",
    name: form.fullName,
    email: form.email,
    replyto: form.email,
    botcheck: "",
    message: lines.map(({ label, value }) => `${label}: ${value}`).join("\n"),
    ...fields,
  };
}

function responseDetail(payload: Web3FormsResponse | null, accessKey: string): string {
  const detail = payload?.message ?? payload?.body?.message ?? "";
  if (!detail || detail.includes(accessKey)) return "";
  return detail.replace(/[\r\n]+/g, " ").slice(0, 180);
}

export async function sendDemoRequestEmail(
  form: DemoForm,
  deps: DemoEmailDeps = {},
): Promise<DemoEmailResult> {
  const warn = deps.warn ?? ((message: string) => console.warn(message));
  const accessKey = (deps.accessKey ?? readWeb3FormsAccessKey()).trim();
  if (!accessKey) {
    warn(MISSING_KEY_WARNING);
    return { sent: false, reason: "missing-key" };
  }

  const fetchImpl = deps.fetchImpl ?? globalThis.fetch.bind(globalThis);
  try {
    const response = await fetchImpl(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(demoRequestEmailBody(form, accessKey)),
      signal: AbortSignal.timeout(12_000),
    });
    let payload: Web3FormsResponse | null = null;
    try {
      payload = (await response.json()) as Web3FormsResponse;
    } catch {
      payload = null;
    }
    if (!response.ok || payload?.success !== true) {
      const detail = responseDetail(payload, accessKey);
      warn(detail ? `${SEND_FAILED_WARNING} ${detail}` : SEND_FAILED_WARNING);
      return { sent: false, reason: "request-failed" };
    }
    return { sent: true };
  } catch {
    warn(SEND_FAILED_WARNING);
    return { sent: false, reason: "request-failed" };
  }
}
