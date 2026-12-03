import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BookDemo } from "@/components/booking/BookDemo";
import { DemoRequestProvider } from "@/context/DemoRequestContext";
import { GetStartedSection } from "@/components/sections/GetStartedSection";
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { SUBPROCESSOR_PARAGRAPH } from "./content";
import { TrustPage } from "./TrustPage";

describe("Trust page", () => {
  it("answers security, privacy, AI, uptime, and subprocessor questions without over-claiming", () => {
    const { container } = render(<TrustPage />);
    const text = container.textContent ?? "";

    expect(screen.getByRole("heading", { name: /Student security/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Access control" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Encryption" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Audit logging" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "School-owned data" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Role permissions" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Labeled as AI" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Teacher approval" })).toBeInTheDocument();
    expect(screen.getByText("Vercel")).toBeInTheDocument();
    expect(screen.getByText("Supabase")).toBeInTheDocument();
    expect(screen.getByText("OpenAI")).toBeInTheDocument();
    expect(screen.getByText("Resend")).toBeInTheDocument();
    expect(screen.getByText("Sentry")).toBeInTheDocument();
    expect(screen.getByText("Stripe")).toBeInTheDocument();
    expect(text).toContain(SUBPROCESSOR_PARAGRAPH);
    expect(text).toContain("Where this page and a signed agreement differ, the agreement governs.");
    expect(text).toContain(
      "Processing details are determined during implementation with each school.",
    );
    expect(text).toContain(
      "Availability and support terms are set out in each school's signed agreement.",
    );
    expect(text).toMatch(/Monitoring is in place via error monitoring/);
    expect(text).toMatch(/not be used to train provider models/);
    expect(text).toMatch(/to the extent available under the applicable agreement and settings/);
    expect(text).toMatch(/designed to support/i);
    expect(text).toMatch(/not legal advice/i);
    expect(text).toMatch(/own counsel/i);
    expect(text).toMatch(/Integrations are scoped during implementation/);
    expect(text).toMatch(/privacy@averraedu\.com/);

    expect(text).not.toMatch(/FERPA[-\s]?compliant/i);
    expect(text).not.toMatch(/COPPA[-\s]?compliant/i);
    expect(text).not.toMatch(/GDPR[-\s]?compliant/i);
    expect(text).not.toMatch(/SOC\s*2/i);
    expect(text).not.toMatch(/certified/i);
    expect(text).not.toMatch(/zero[-\s]?data[-\s]?retention/i);
    expect(text).not.toMatch(/unlimited AI/i);
    expect(text).not.toMatch(/Canvas/i);
    expect(text).not.toMatch(/\bLMS\b/);
    expect(text).not.toMatch(/\bSIS\b/);
    expect(text).not.toMatch(/99\.9/);
    expect(text).not.toMatch(/status page/i);
    expect(text).not.toMatch(/\bSLA\b/);

    const documentLinks = screen.getAllByRole("link", {
      name: "Request our security and privacy document",
    });
    expect(documentLinks.length).toBeGreaterThan(0);
    for (const link of documentLinks) {
      expect(link.getAttribute("href") ?? "").toMatch(/^mailto:privacy@averraedu\.com/);
    }
    const demos = screen.getAllByRole("link", { name: "Book a demo" });
    expect(demos.length).toBeGreaterThan(0);
    for (const link of demos) expect(link).toHaveAttribute("href", "/book");
  });

  it("is linked from the nav, footer, demo page, and final call to action", () => {
    render(
      <DemoRequestProvider>
        <Navbar />
        <GetStartedSection />
        <BookDemo />
        <Footer />
      </DemoRequestProvider>,
    );

    const trustLinks = screen.getAllByRole("link", { name: "Trust" });
    expect(trustLinks.length).toBeGreaterThan(0);
    for (const link of trustLinks) expect(link).toHaveAttribute("href", "/trust");
    expect(screen.getByRole("link", { name: "Read student security and privacy" })).toHaveAttribute(
      "href",
      "/trust",
    );
    expect(screen.getByRole("link", { name: "Student security and privacy" })).toHaveAttribute(
      "href",
      "/trust",
    );
  });
});
