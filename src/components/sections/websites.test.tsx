import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { PricingSection } from "./PricingSection";
import { WebsitesSection } from "./WebsitesSection";

const PUBLIC_SURFACES = [
  "src/components/sections/WebsitesSection.tsx",
  "src/components/sections/Footer.tsx",
  "src/components/sections/Navbar.tsx",
  "src/components/sections/PricingSection.tsx",
  "src/routes/index.tsx",
];

describe("school website services", () => {
  it("describes creation and optimization without promises, prices, or a public demo link", () => {
    render(
      <>
        <Navbar />
        <WebsitesSection />
        <Footer />
      </>,
    );

    expect(
      screen.getByRole("heading", { name: "Your School's Website, Created or Improved." }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Website creation" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Website optimization" })).toBeInTheDocument();

    const text = document.getElementById("websites")?.textContent ?? "";
    expect(text).toMatch(/new public website/i);
    expect(text).toMatch(/speed/i);
    expect(text).toMatch(/mobile experience/i);
    expect(text).toMatch(/clearer navigation/i);
    expect(text).toMatch(/accessibility basics/i);
    expect(text).toMatch(/admissions and enrollment pathway/i);
    expect(text).toMatch(/SEO basics/i);
    expect(text).toMatch(/keep content current/i);
    expect(text).toMatch(/Scoped to your school, custom quote/i);
    expect(text).toMatch(/does not guarantee rankings, placement, or traffic/i);
    expect(text).toMatch(/not a certification/i);
    expect(text).toMatch(/Not a client website, and not a result/i);

    expect(text).not.toMatch(/\$\d/);
    expect(text).not.toMatch(/starting at/i);
    expect(text).not.toMatch(/Canvas|LMS|WCAG|FERPA|testimonial|% /i);
    expect(text).not.toMatch(/page 1|more traffic|guaranteed/i);

    expect(screen.getByRole("link", { name: "Schedule a website conversation" })).toHaveAttribute(
      "href",
      "/book",
    );
    const websites = screen.getAllByRole("link", { name: "Websites" });
    expect(websites.length).toBeGreaterThan(0);
    for (const link of websites) expect(link).toHaveAttribute("href", "/#websites");
    expect(screen.getByRole("link", { name: "Website creation" })).toHaveAttribute(
      "href",
      "/#website-creation",
    );
    expect(screen.getByRole("link", { name: "Website optimization" })).toHaveAttribute(
      "href",
      "/#website-optimization",
    );
    expect(document.getElementById("website-creation")).toBeTruthy();
    expect(document.getElementById("website-optimization")).toBeTruthy();

    for (const link of screen.getAllByRole("link")) {
      expect(link.getAttribute("href") ?? "").not.toMatch(/\/demo/);
    }
  });

  it("mentions website services in the pricing questions", () => {
    render(<PricingSection />);
    fireEvent.click(
      screen.getByRole("button", { name: "Do you create or improve school websites?" }),
    );
    expect(screen.getByText(/scoped to your school, with a custom quote/i)).toBeInTheDocument();
    expect(screen.getByText(/does not guarantee search rankings or traffic/i)).toBeInTheDocument();
    const answer = screen.getByText(/Website optimization improves a site you already have/);
    expect(answer.textContent ?? "").not.toMatch(/\$\d/);
    expect(answer.textContent ?? "").not.toMatch(/Canvas|LMS|WCAG/i);
  });

  it("keeps /demo off the public surfaces this service touches", () => {
    for (const file of PUBLIC_SURFACES) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/href=["'`][^"'`]*\/demo\b/);
    }
  });
});
