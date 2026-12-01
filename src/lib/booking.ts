import { PLANS } from "@/components/pricing/plans";

/**
 * Public Cal.com event link (username/event). Not a secret.
 * Availability is whatever Cal.com returns for this event — this module never lists times.
 * Set VITE_CAL_LINK to replace it. An invalid value falls back to the default.
 */
export const DEFAULT_CAL_LINK = "jon-delorme-ac2c6h/averra-demo";

export const CAL_BRAND = "#8175F5";
export const CAL_LAYOUT = "month_view" as const;
export const CAL_THEME = "light" as const;
export const CAL_NAMESPACE = "averra-demo";

const CAL_LINK_PATTERN = /^[a-z0-9_-]+\/[a-z0-9_-]+$/i;

/** Package names the pricing cards pass through to the optional details form. */
export const BOOK_INTERESTS = PLANS.map((plan) => `AVERRA ${plan.name}`);

export function readCalLink(): string {
  const raw = import.meta.env["VITE_CAL_LINK"];
  const value = typeof raw === "string" ? raw.trim() : "";
  return CAL_LINK_PATTERN.test(value) ? value : DEFAULT_CAL_LINK;
}

export function calBookingUrl(calLink = readCalLink()): string {
  return `https://cal.com/${calLink}`;
}

export function parseBookInterest(value: string | null): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  return BOOK_INTERESTS.includes(trimmed) ? trimmed : null;
}

export type BookSearch = { interest?: string };

export function validateBookSearch(search: Record<string, unknown>): BookSearch {
  const raw = search["interest"];
  const interest = parseBookInterest(typeof raw === "string" ? raw : null);
  return interest ? { interest } : {};
}

/** In-app path for the booking page. Unknown interests are dropped. */
export function bookHref(interest?: string): string {
  const parsed = parseBookInterest(interest ?? null);
  if (!parsed) return "/book";
  return `/book?${new URLSearchParams({ interest: parsed }).toString()}`;
}
