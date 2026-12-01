import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DemoRequestForm } from "./DemoRequestForm";
import { ENROLLMENT } from "./schema";

const { insert, sendDemoRequestEmail } = vi.hoisted(() => ({
  insert: vi.fn(async () => ({ error: null })),
  sendDemoRequestEmail: vi.fn(async () => ({ sent: false, reason: "request-failed" as const })),
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: (table: string) => {
      if (table !== "demo_requests") throw new Error(`unexpected table ${table}`);
      return { insert };
    },
  },
}));

vi.mock("./notify", () => ({ sendDemoRequestEmail }));

const answers = {
  fullName: "Ada Lovelace",
  email: "ada@northshore.edu",
  jobTitle: "Director of Technology",
  schoolName: "North Shore Academy",
  schoolLocation: "Boston, MA",
  enrollment: ENROLLMENT[2],
  software: ["Canvas", "Other"],
  otherSoftware: "FACTS",
  interests: ["Teacher workflows", "Parent communication"],
  packagePreference: "Plus",
  notes: "Please include the head of school.",
};

async function fillAndReview() {
  fireEvent.change(screen.getByLabelText("Full name"), { target: { value: answers.fullName } });
  fireEvent.change(screen.getByLabelText("Professional email"), {
    target: { value: answers.email },
  });
  fireEvent.change(screen.getByLabelText("Job title"), { target: { value: answers.jobTitle } });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));

  fireEvent.change(await screen.findByLabelText("School name"), {
    target: { value: answers.schoolName },
  });
  fireEvent.change(screen.getByLabelText("Location"), {
    target: { value: answers.schoolLocation },
  });
  fireEvent.change(screen.getByLabelText("Approximate enrollment"), {
    target: { value: answers.enrollment },
  });
  fireEvent.click(screen.getByRole("button", { name: "Canvas" }));
  fireEvent.click(screen.getByRole("button", { name: "Other" }));
  fireEvent.change(await screen.findByLabelText("Other software"), {
    target: { value: answers.otherSoftware },
  });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));

  fireEvent.click(await screen.findByRole("button", { name: "Teacher workflows" }));
  fireEvent.click(screen.getByRole("button", { name: "Parent communication" }));
  fireEvent.click(screen.getByRole("button", { name: "Plus" }));
  fireEvent.change(screen.getByLabelText("Notes (optional)"), {
    target: { value: answers.notes },
  });
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(await screen.findByRole("button", { name: "Submit request" })).toBeInTheDocument();
}

beforeEach(() => {
  insert.mockReset();
  insert.mockResolvedValue({ error: null });
  sendDemoRequestEmail.mockReset();
  sendDemoRequestEmail.mockResolvedValue({ sent: false, reason: "request-failed" });
});

describe("demo request submission", () => {
  it("saves the request, asks for an email, and only says the request was received", async () => {
    render(<DemoRequestForm interest={null} onClose={() => {}} />);
    await fillAndReview();
    fireEvent.click(screen.getByRole("button", { name: "Submit request" }));

    expect(await screen.findByRole("heading", { name: "Thank you, Ada." })).toBeInTheDocument();
    expect(screen.getByText(/Your request has been received/)).toBeInTheDocument();
    expect(screen.getByText(/will contact you/)).toBeInTheDocument();
    expect(screen.getAllByText(answers.email).length).toBeGreaterThan(0);
    const text = document.body.textContent ?? "";
    expect(text).not.toMatch(/\bbooked\b/i);
    expect(text).not.toMatch(/\bconfirmed\b/i);
    expect(text).not.toMatch(/\bscheduled\b/i);

    expect(insert).toHaveBeenCalledWith({
      full_name: answers.fullName,
      email: answers.email,
      job_title: answers.jobTitle,
      school_name: answers.schoolName,
      school_location: answers.schoolLocation,
      enrollment: answers.enrollment,
      current_software: answers.software,
      other_software: answers.otherSoftware,
      interests: answers.interests,
      package_preference: answers.packagePreference,
      notes: answers.notes,
    });
    expect(sendDemoRequestEmail).toHaveBeenCalledWith(answers);
  });

  it("still shows the request as received when the email notification throws", async () => {
    sendDemoRequestEmail.mockRejectedValueOnce(new Error("mailbox unavailable"));
    render(<DemoRequestForm interest={null} onClose={() => {}} />);
    await fillAndReview();
    fireEvent.click(screen.getByRole("button", { name: "Submit request" }));

    expect(await screen.findByRole("heading", { name: "Thank you, Ada." })).toBeInTheDocument();
    expect(screen.getByText(/Your request has been received/)).toBeInTheDocument();
    expect(insert).toHaveBeenCalledTimes(1);
  });

  it("does not claim success or send mail when the save fails", async () => {
    insert.mockResolvedValueOnce({ error: { message: "unavailable" } });
    render(<DemoRequestForm interest={null} onClose={() => {}} />);
    await fillAndReview();
    fireEvent.click(screen.getByRole("button", { name: "Submit request" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/couldn't send your request/i);
    expect(screen.queryByText(/Your request has been received/)).not.toBeInTheDocument();
    expect(sendDemoRequestEmail).not.toHaveBeenCalled();
  });
});
