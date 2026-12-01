import { readFileSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { IMPLEMENTATION_FEE_NOTE } from "@/components/pricing/plans";
import { PricingSection } from "@/components/sections/PricingSection";

const NOTE =
  "One-time implementation, starting at Essential $1,500, Plus $3,500, and Institutional $7,500. The final implementation fee depends on scope and can be higher.";

/** Surfaces that must not quote an implementation amount at all. */
const WITHOUT_FEE = [
  "README.md",
  "src/components/sections/Hero.tsx",
  "src/components/sections/TrustSection.tsx",
  "src/components/sections/GetStartedSection.tsx",
  "src/components/sections/Footer.tsx",
  "src/components/compare/LmsComparison.tsx",
  "src/components/booking/BookDemo.tsx",
  "src/components/demo-request/DemoRequestForm.tsx",
  "src/components/demo-request/schema.ts",
  "src/components/demo-request/notify.ts",
];

describe("implementation fees are starting prices", () => {
  it("publishes the three floors as a starting-at note", () => {
    expect(IMPLEMENTATION_FEE_NOTE).toBe(NOTE);
  });

  it("shows each package as starting at, with room for a higher fee", () => {
    render(<PricingSection />);
    expect(screen.getByText(/Implementation fees start at the amounts below/)).toBeInTheDocument();
    expect(screen.getAllByText(/starting at/).length).toBeGreaterThanOrEqual(3);
    expect(screen.getByText(NOTE)).toBeInTheDocument();
    fireEvent.click(
      screen.getByRole("button", {
        name: "Can the implementation fee be higher than the starting price?",
      }),
    );
    expect(screen.getAllByText(NOTE).length).toBeGreaterThanOrEqual(2);
    expect(
      screen.getAllByText("The final implementation fee depends on scope and can be higher.")
        .length,
    ).toBeGreaterThanOrEqual(3);
    expect(screen.getByText("$1,500")).toBeInTheDocument();
    expect(screen.getByText("$3,500")).toBeInTheDocument();
    expect(screen.getByText("$7,500")).toBeInTheDocument();
  });

  it("keeps implementation amounts out of pages that do not quote a fee", () => {
    for (const file of WITHOUT_FEE) {
      const text = readFileSync(file, "utf8");
      expect(text, file).not.toMatch(/\$1,500|\$3,500|\$7,500/);
    }
  });
});
