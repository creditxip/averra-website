import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { NAV_ITEMS } from "./model";
import { PlatformDemo } from "./PlatformDemo";
import { DEMO_TRUSTED_SCHOOLS } from "./sections/TrustedBy";
import { PARTNER_SCHOOLS } from "@/components/school-logos/schools";

const forbidden = /FERPA|SOC\s*2|HIPAA|COPPA|Canvas|Blackboard|unlimited|certified|compliant/i;

function openNav(label: string) {
  const buttons = screen.getAllByRole("button", { name: label });
  const nav = buttons.find((button) => button.getAttribute("aria-current") !== null) ?? buttons[0];
  if (!nav) throw new Error(`missing ${label}`);
  fireEvent.click(nav);
}

describe("platform demo", () => {
  it("walks the tour with the keyboard and can be skipped", () => {
    render(<PlatformDemo />);
    expect(
      screen.getByRole("heading", { name: "One place for the whole school." }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Trusted by leading independent schools" }),
    ).toBeInTheDocument();
    expect(DEMO_TRUSTED_SCHOOLS).toEqual(PARTNER_SCHOOLS.slice(0, 6));
    for (const school of DEMO_TRUSTED_SCHOOLS) {
      expect(screen.getByText(school.name)).toBeInTheDocument();
      expect(document.querySelector(`img[src="${school.src}"]`)).toBeTruthy();
    }
    expect(screen.queryByText("Milton Academy")).not.toBeInTheDocument();
    expect(screen.getAllByText(/Sample data, for demonstration/).length).toBeGreaterThan(0);
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "Note", selected: true })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(
      screen.getByRole("heading", { name: "One place for the whole school." }),
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Skip tour" }));
    expect(screen.getByRole("button", { name: "Guided tour" })).toBeInTheDocument();
  });

  it("sends a polished note onto the family phone", () => {
    render(<PlatformDemo />);
    openNav("Teacher");
    fireEvent.click(screen.getByRole("button", { name: "Polish wording" }));
    expect(screen.getByText(/Simulated polish/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send to family" }));
    expect(screen.getByText("Delivered to Jordan Morgan")).toBeInTheDocument();
    openNav("Family");
    expect(screen.getAllByText(/46\/50/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: /Ms\. Rivera/ }));
    expect(screen.getByText(/Ms\. Rivera · Read/)).toBeInTheDocument();
  });

  it("requires teacher approval before a comment is ready", () => {
    render(<PlatformDemo />);
    openNav("Teacher");
    fireEvent.click(screen.getByRole("tab", { name: "Feedback" }));
    expect(screen.getAllByText(/simulated draft/i).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Approve comment" }));
    expect(screen.getByText(/Not sent automatically/)).toBeInTheDocument();
  });

  it("guides a student and flags a wellbeing check-in for staff", async () => {
    render(<PlatformDemo />);
    openNav("Student");
    fireEvent.click(screen.getByRole("tab", { name: "Helper" }));
    fireEvent.click(screen.getByRole("button", { name: "Help me start the lab" }));
    expect(await screen.findByText(/what do you expect to measure/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Class material/).length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "I'm struggling" }));
    expect(screen.getByText(/Flagged to staff · simulated/)).toBeInTheDocument();
    openNav("Administrator");
    fireEvent.click(screen.getByRole("tab", { name: "Wellbeing" }));
    expect(screen.getByText(/Alex Morgan · check-in just now/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Mark reviewed" }));
    expect(screen.getByText(/Marked reviewed/)).toBeInTheDocument();
  });

  it("filters sample admin figures and the activity log", () => {
    render(<PlatformDemo />);
    openNav("Administrator");
    expect(screen.getByText("190")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Last term" }));
    expect(screen.getByText("154")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("tab", { name: "Activity" }));
    fireEvent.click(screen.getByRole("button", { name: "Parent" }));
    expect(screen.getByText(/Jordan opened a family note/)).toBeInTheDocument();
    expect(screen.queryByText(/Ms\. Rivera drafted/)).not.toBeInTheDocument();
  });

  it("previews a sample export and links pricing and booking without forbidden claims", () => {
    render(<PlatformDemo />);
    const chunks: string[] = [];
    for (const item of NAV_ITEMS) {
      openNav(item.label);
      chunks.push(document.body.textContent ?? "");
    }
    openNav("Administrator");
    fireEvent.click(screen.getByRole("tab", { name: "Reports" }));
    fireEvent.click(screen.getByRole("button", { name: "Preview sample export" }));
    expect(screen.getByText("Sample export preview")).toBeInTheDocument();
    openNav("Onboarding");
    expect(screen.getByRole("link", { name: "See starting prices" })).toHaveAttribute(
      "href",
      "/#pricing",
    );
    openNav("Book");
    const bookings = screen.getAllByRole("link", { name: /Book a time/ });
    expect(bookings.length).toBeGreaterThan(0);
    for (const link of bookings) expect(link).toHaveAttribute("href", "/book");
    expect(chunks.join("\n")).not.toMatch(forbidden);
  });

  it("shows a student submission in the teacher queue and returns the teacher's reply", () => {
    render(<PlatformDemo />);
    openNav("Student");
    fireEvent.click(screen.getByRole("tab", { name: "Work" }));
    fireEvent.click(screen.getByRole("button", { name: /Cellular Respiration Lab/ }));
    fireEvent.change(screen.getByLabelText("Your write-up"), { target: { value: "Yeast produced gas." } });
    fireEvent.click(screen.getByRole("button", { name: "Attach a sample file" }));
    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(screen.getByText(/Submitted · sample time Wed Mar 18, 9:42/)).toBeInTheDocument();
    openNav("Teacher");
    fireEvent.click(screen.getByRole("tab", { name: "Feedback" }));
    expect(screen.getByText(/Alex Morgan submitted the lab/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Send to Alex" }));
    openNav("Student");
    fireEvent.click(screen.getByRole("tab", { name: "Messages" }));
    expect(screen.getAllByText(/I have your lab/).length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText("Message Ms. Rivera"), { target: { value: "Can I come at lunch?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(screen.getAllByText(/Simulated reply from Ms. Rivera/).length).toBeGreaterThan(0);
  });

  it("lets a prospect walk the privacy matrix and the illustrative estimate", () => {
    render(<PlatformDemo />);
    openNav("Safety");
    fireEvent.click(screen.getByRole("button", { name: "Parent" }));
    expect(screen.getAllByText("If the school allows").length).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Request a deletion" }));
    expect(screen.getByRole("button", { name: /Delete requested/ })).toBeInTheDocument();
    expect(screen.getAllByText(/Designed with student privacy in mind/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Ask us for our privacy and security documentation/).length).toBeGreaterThan(0);
    openNav("Value");
    expect(screen.getAllByText(/Illustrative estimate, not a promise/).length).toBeGreaterThan(0);
    fireEvent.change(screen.getByLabelText(/^Teachers/), { target: { value: "24" } });
    expect(screen.getByText("768")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "See starting prices" })).toHaveAttribute("href", "/#pricing");
    expect(screen.getByRole("link", { name: /Book a time/ })).toHaveAttribute("href", "/book");
  });
});
