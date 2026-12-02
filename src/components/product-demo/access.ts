/** Session key for a code that already passed the gate in this tab. */
export const DEMO_ACCESS_STORAGE_KEY = "averra.demo.access";

/**
 * Used only when `import.meta.env.DEV` is true and `VITE_DEMO_ACCESS_CODES` is unset.
 * A production build never accepts this value unless it is also listed in the env var.
 */
export const LOCAL_DEV_ACCESS_CODE = "local-demo";

export function parseAccessCodes(raw: string | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    const code = part.trim();
    if (code) seen.add(code);
  }
  return [...seen];
}

/**
 * Fail closed. Configured codes win. A dev server with no codes gets the local fallback.
 * A production build with no codes returns an empty list, so nobody gets in.
 */
export function accessCodes(raw: string | undefined, dev: boolean): readonly string[] {
  const configured = parseAccessCodes(raw);
  if (configured.length > 0) return configured;
  if (dev) return [LOCAL_DEV_ACCESS_CODE];
  return [];
}

export function readAccessCodes(): readonly string[] {
  const raw = import.meta.env["VITE_DEMO_ACCESS_CODES"];
  return accessCodes(typeof raw === "string" ? raw : undefined, import.meta.env.DEV);
}

/**
 * A code in the URL is the only thing that counts for that visit.
 * With no code in the URL, a previously validated code from this tab can reopen the demo.
 */
export function demoAllowed(
  urlCode: string | undefined,
  storedCode: string | null,
  codes: readonly string[],
): boolean {
  if (urlCode) return codes.includes(urlCode);
  if (!storedCode) return false;
  return codes.includes(storedCode);
}

export type DemoSearch = { access?: string };

export function validateDemoSearch(search: Record<string, unknown>): DemoSearch {
  const raw = search["access"];
  if (typeof raw !== "string") return {};
  const access = raw.trim();
  return access ? { access } : {};
}
