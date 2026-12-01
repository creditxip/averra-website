import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DemoRequestProvider } from "@/context/DemoRequestContext";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { GetStartedSection } from "@/components/sections/GetStartedSection";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { PricingSection } from "@/components/sections/PricingSection";

describe("demo calls to action", () => {
  it("sends the nav, hero, pricing, calculator, and final call to action to /book", () => {
    render(
      <DemoRequestProvider>
        <Navbar />
        <Hero />
        <PricingSection />
        <CalculatorSection />
        <GetStartedSection />
      </DemoRequestProvider>,
    );

    expect(screen.getAllByRole("link", { name: "Book a demo" })[0]).toHaveAttribute(
      "href",
      "/book#book",
    );
    expect(screen.getByRole("link", { name: "Platform" })).toHaveAttribute("href", "/#platform");
    expect(screen.getByRole("link", { name: "Schedule a Demo" })).toHaveAttribute("href", "/book");

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const menuDemos = screen.getAllByRole("link", { name: "Schedule a Demo" });
    expect(menuDemos).toHaveLength(2);
    for (const link of menuDemos) expect(link).toHaveAttribute("href", "/book");

    const personalized = screen.getAllByRole("link", { name: /Schedule a Personalized Demo/ });
    const hrefs = personalized.map((link) => link.getAttribute("href"));
    expect(hrefs).toEqual([
      "/book",
      "/book?interest=AVERRA+Essential",
      "/book?interest=AVERRA+Plus",
      "/book",
      "/book",
    ]);
    expect(screen.getByRole("link", { name: "Request a Quote" })).toHaveAttribute(
      "href",
      "/book?interest=AVERRA+Institutional",
    );
  });

  it("offers the interactive demo from the nav, footer, and hero", () => {
    render(
      <>
        <Navbar />
        <Hero />
        <Footer />
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    const demoLinks = screen.getAllByRole("link", { name: "Try the interactive demo" });
    expect(demoLinks.length).toBeGreaterThanOrEqual(4);
    for (const link of demoLinks) expect(link).toHaveAttribute("href", "/demo");
  });

  it("still opens the details form from the proposal button", () => {
    render(
      <DemoRequestProvider>
        <CalculatorSection />
      </DemoRequestProvider>,
    );
    fireEvent.click(screen.getByRole("button", { name: /Request a customized proposal/ }));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toBeInTheDocument();
  });
});
