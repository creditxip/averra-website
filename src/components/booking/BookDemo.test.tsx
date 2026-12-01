import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DemoRequestProvider } from "@/context/DemoRequestContext";
import { CAL_BRAND, CAL_LAYOUT, CAL_NAMESPACE, CAL_THEME } from "@/lib/booking";
import { BookDemo } from "./BookDemo";

const { getCalApi, ui } = vi.hoisted(() => {
  const ui = vi.fn();
  return { ui, getCalApi: vi.fn(async () => ui) };
});

vi.mock("@calcom/embed-react", () => ({
  default: (props: {
    calLink: string;
    namespace?: string;
    config?: { layout?: string; theme?: string };
  }) => (
    <div
      data-testid="cal-embed"
      data-cal-link={props.calLink}
      data-namespace={props.namespace}
      data-layout={props.config?.layout}
      data-theme={props.config?.theme}
    />
  ),
  getCalApi,
}));

const BOOKING_FILES = [
  "src/lib/booking.ts",
  "src/components/booking/BookDemo.tsx",
  "src/components/booking/CalEmbed.tsx",
  "src/routes/book.tsx",
];

function renderBook(interest?: string) {
  return render(
    <DemoRequestProvider>
      <BookDemo {...(interest ? { interest } : {})} />
    </DemoRequestProvider>,
  );
}

afterEach(() => {
  ui.mockClear();
  getCalApi.mockClear();
  vi.unstubAllEnvs();
});

describe("book a demo page", () => {
  it("explains the visit, embeds the live calendar, and does not confirm a booking", async () => {
    renderBook();

    expect(screen.getByRole("heading", { name: "Book a demo." })).toBeInTheDocument();
    expect(
      screen.getByText(
        "30 minutes. See the teacher-to-parent notification flow and your own branded school app.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choose an open time" })).toBeInTheDocument();
    expect(screen.getByText(/in your local time zone/)).toBeInTheDocument();
    expect(screen.getByText(/Budget is optional/)).toBeInTheDocument();
    expect(screen.getByText(/only on Cal.com's own confirmation screen/)).toBeInTheDocument();

    const fallback = screen.getByRole("link", {
      name: "https://cal.com/jon-delorme-ac2c6h/averra-demo",
    });
    expect(fallback).toHaveAttribute("href", "https://cal.com/jon-delorme-ac2c6h/averra-demo");

    const embed = await screen.findByTestId("cal-embed");
    expect(embed).toHaveAttribute("data-cal-link", "jon-delorme-ac2c6h/averra-demo");
    expect(embed).toHaveAttribute("data-namespace", CAL_NAMESPACE);
    expect(embed).toHaveAttribute("data-layout", CAL_LAYOUT);
    expect(embed).toHaveAttribute("data-theme", CAL_THEME);

    await waitFor(() => expect(getCalApi).toHaveBeenCalledWith({ namespace: CAL_NAMESPACE }));
    expect(ui).toHaveBeenCalledWith(
      "ui",
      expect.objectContaining({
        theme: CAL_THEME,
        layout: CAL_LAYOUT,
        cssVarsPerTheme: {
          light: { "cal-brand": CAL_BRAND },
          dark: { "cal-brand": CAL_BRAND },
        },
        styles: { branding: { brandColor: CAL_BRAND } },
      }),
    );

    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/you(?:'|’)re booked/i);
    expect(text).not.toMatch(/booking is confirmed/i);
    expect(text).not.toMatch(/your booking/i);
    expect(text).not.toMatch(/\b\d{1,2}:\d{2}\s*(?:a\.?m\.?|p\.?m\.?)\b/i);
    expect(text).toMatch(/does not book a meeting/i);
    expect(document.getElementById("book")).toBeInTheDocument();
  });

  it("keeps the details form as a secondary option and notes a known package", async () => {
    renderBook("AVERRA Plus");
    expect(screen.getByText(/we will include AVERRA Plus/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Prefer to send details first?" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Schedule a Personalized Demo" }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
    expect(screen.getByText(/Tell us a little about you and your school/)).toBeInTheDocument();
  });

  it("does not invent time slots in the booking source", () => {
    const root = path.resolve(import.meta.dirname, "../../..");
    const combined = BOOKING_FILES.map((file) => readFileSync(path.join(root, file), "utf8")).join(
      "\n",
    );
    expect(combined).not.toMatch(/\b\d{1,2}:\d{2}\s*(?:am|pm)\b/i);
    expect(combined).not.toMatch(/available slots/i);
    expect(combined).toContain("jon-delorme-ac2c6h/averra-demo");
  });
});
