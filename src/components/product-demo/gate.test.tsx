import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Navbar } from "@/components/sections/Navbar";
import { DEMO_ACCESS_STORAGE_KEY } from "./access";
import { DemoPage } from "./DemoPage";

const codes = ["customer-one"] as const;

afterEach(() => {
  window.sessionStorage.clear();
});

describe("private demo gate", () => {
  it("stays closed with no code and does not render the tour", () => {
    render(<DemoPage codes={codes} />);
    expect(
      screen.getByRole("heading", { name: "This demo is shared by invitation." }),
    ).toBeInTheDocument();
    expect(screen.getByText(/we'll send you a private link/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Book a time/ })).toHaveAttribute("href", "/book");
    expect(screen.queryByText(/Ms. Elena Rivera/)).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Polish wording" })).not.toBeInTheDocument();
  });

  it("stays closed when the code is not on the list", () => {
    window.sessionStorage.setItem(DEMO_ACCESS_STORAGE_KEY, "customer-one");
    render(<DemoPage urlCode="revoked" codes={codes} />);
    expect(
      screen.getByRole("heading", { name: "This demo is shared by invitation." }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/A short tour of AVERRA/)).not.toBeInTheDocument();
  });

  it("opens the tour for a valid code and remembers it for this tab", async () => {
    const { unmount } = render(<DemoPage urlCode="customer-one" codes={codes} />);
    expect(
      screen.getByRole("heading", { name: "One place for the whole school." }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/Sample data, for demonstration/).length).toBeGreaterThan(0);
    expect(window.sessionStorage.getItem(DEMO_ACCESS_STORAGE_KEY)).toBe("customer-one");
    unmount();

    render(<DemoPage codes={codes} />);
    expect(
      await screen.findByRole("heading", { name: "One place for the whole school." }),
    ).toBeInTheDocument();
  });
});

describe("public site", () => {
  it("does not link to /demo from the nav, hero, or footer", () => {
    render(
      <>
        <Navbar />
        <Hero />
        <Footer />
      </>,
    );
    fireOpen();
    const links = screen.getAllByRole("link");
    for (const link of links) {
      expect(link.getAttribute("href") ?? "").not.toMatch(/\/demo/);
    }
    expect(screen.queryByRole("link", { name: /interactive demo/i })).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Explore the Platform" })).toHaveAttribute(
      "href",
      "#platform",
    );
  });
});

function fireOpen() {
  const menu = screen.queryByRole("button", { name: "Open menu" });
  if (menu) menu.click();
}
