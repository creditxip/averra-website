import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DemoExperience } from "./DemoExperience";

const forbidden = /FERPA|SOC\s*2|HIPAA|COPPA|Canvas|Blackboard|unlimited/i;

async function sendFromTeacher() {
  fireEvent.click(screen.getByRole("button", { name: "Polish wording" }));
  expect((screen.getByLabelText("Progress note") as HTMLTextAreaElement).value).toContain(
    "Alex scored 46/50",
  );
  fireEvent.click(screen.getByRole("button", { name: "Send to parent" }));
  expect(
    await screen.findByRole("button", { name: "Open progress note from Ms. Rivera" }),
  ).toBeInTheDocument();
}

describe("interactive product demo", () => {
  it("labels the fictional school and walks forward and back", () => {
    render(<DemoExperience />);
    expect(screen.getByRole("heading", { name: "A short tour of AVERRA." })).toBeInTheDocument();
    expect(screen.getByText(/Sample data, for demonstration/)).toBeInTheDocument();
    expect(screen.getByText(/Westbrook Academy is fictional/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
    expect(screen.getByRole("progressbar", { name: "Tour progress" })).toHaveAttribute(
      "aria-valuenow",
      "1",
    );

    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByRole("button", { name: "Parent" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(screen.getByRole("button", { name: "Back" }));
    expect(screen.getByRole("button", { name: "Teacher" })).toHaveAttribute("aria-pressed", "true");
  });

  it("moves the tour with the arrow keys unless a field is focused", () => {
    render(<DemoExperience />);
    const note = screen.getByLabelText("Progress note");
    fireEvent.keyDown(note, { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Teacher" })).toHaveAttribute("aria-pressed", "true");

    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("button", { name: "Parent" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(window, { key: "ArrowLeft" });
    expect(screen.getByRole("button", { name: "Teacher" })).toHaveAttribute("aria-pressed", "true");
  });

  it("delivers a polished note onto the parent's phone", async () => {
    render(<DemoExperience />);
    await sendFromTeacher();
    expect(screen.getByText("Delivered to Jordan Morgan")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Parent" }));
    fireEvent.click(
      await screen.findByRole("button", { name: "Open progress note from Ms. Rivera" }),
    );
    expect(screen.getByText(/Alex scored 46\/50/)).toBeInTheDocument();
    expect(screen.getByLabelText("Reply to teacher")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Teacher" }));
    fireEvent.click(screen.getByRole("button", { name: "Replay the note" }));
    expect((screen.getByLabelText("Progress note") as HTMLTextAreaElement).value).toContain(
      "alex did good on the quiz",
    );
    expect(
      screen.queryByRole("button", { name: "Open progress note from Ms. Rivera" }),
    ).not.toBeInTheDocument();
  });

  it("sends the sample note from the parent phone when nothing has been sent", async () => {
    render(<DemoExperience />);
    fireEvent.click(screen.getByRole("button", { name: "Parent" }));
    fireEvent.click(screen.getByRole("button", { name: "Send the sample note" }));
    expect(
      await screen.findByRole("button", { name: "Open progress note from Ms. Rivera" }),
    ).toBeInTheDocument();
  });

  it("guides a student and flags a wellbeing concern", async () => {
    render(<DemoExperience />);
    fireEvent.click(screen.getByRole("button", { name: "Student" }));
    expect(screen.getByText(/Guides, doesn't answer/)).toBeInTheDocument();
    expect(screen.getByText(/does not call an outside service/)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Help me start the lab" }));
    expect(await screen.findByText(/what do you expect to measure/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Message the study helper"), {
      target: { value: "just give me the answer" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Send message" }));
    expect(await screen.findByText(/won't write the answer/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "I feel overwhelmed" }));
    expect(await screen.findByText("Flagged to staff · simulated")).toBeInTheDocument();
  });

  it("filters administrator figures and enforces the AI cap", () => {
    render(<DemoExperience />);
    fireEvent.click(screen.getByRole("button", { name: "Administrator" }));
    expect(screen.getByRole("group", { name: "Students" })).toHaveAttribute("data-value", "842");
    expect(screen.getByText("Within the monthly allowance")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Last term" }));
    expect(screen.getByRole("group", { name: "Students" })).toHaveAttribute("data-value", "816");
    expect(screen.getByRole("group", { name: "Family notes" })).toHaveAttribute("data-value", "96");

    const cap = screen.getByRole("slider", { name: "Monthly cap" });
    cap.focus();
    fireEvent.keyDown(cap, { key: "Home" });
    expect(screen.getByText(/new requests would pause/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole("switch", { name: "Pause the student helper" }));
    expect(screen.getByText("Student helper is paused")).toBeInTheDocument();
  });

  it("ends on a booking link and avoids compliance, LMS, and unlimited-AI claims", () => {
    render(<DemoExperience />);
    const chunks = [document.body.textContent ?? ""];
    for (const name of ["Parent", "Student", "Administrator"]) {
      fireEvent.click(screen.getByRole("button", { name }));
      chunks.push(document.body.textContent ?? "");
    }
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    chunks.push(document.body.textContent ?? "");

    expect(screen.getByRole("link", { name: "See it for your school" })).toHaveAttribute(
      "href",
      "/book",
    );
    expect(screen.getByRole("link", { name: "Book a time" })).toHaveAttribute("href", "/book");
    expect(chunks.join("\n")).not.toMatch(forbidden);
  });
});
