import { CalendarClock, Mail, School } from "lucide-react";
import { CalEmbed } from "@/components/booking/CalEmbed";
import { useDemoRequest } from "@/context/DemoRequestContext";
import { calBookingUrl } from "@/lib/booking";

const EXPECT = [
  {
    icon: CalendarClock,
    title: "Choose an open time",
    body: "The calendar shows the live openings Cal.com has right now, in your local time zone.",
  },
  {
    icon: School,
    title: "Tell us about your school",
    body: "Name, email, phone, school name, and school type are required. Budget is optional.",
  },
  {
    icon: Mail,
    title: "Confirmation comes from Cal.com",
    body: "Cal.com sends the confirmation email and the calendar invite. A booking is complete only on Cal.com's own confirmation screen.",
  },
] as const;

export function BookDemo({ interest }: { interest?: string }) {
  const { openDemo } = useDemoRequest();
  const bookingUrl = calBookingUrl();

  return (
    <>
      <section
        id="book"
        aria-labelledby="book-title"
        data-tone="dark"
        className="bg-navy pt-32 pb-28 text-on-dark sm:pt-40"
      >
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-sm font-medium text-mint">Book a demo</p>
            <h1 id="book-title" className="text-display text-4xl sm:text-6xl">
              Book a demo.
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-on-dark/70">
              30 minutes. See the teacher-to-parent notification flow and your own branded school
              app.
            </p>
            {interest ? (
              <p className="mt-4 text-sm text-mint">
                If you send details first, we will include {interest}.
              </p>
            ) : null}
          </div>
          <ul className="mt-12 grid gap-4 text-left sm:grid-cols-3">
            {EXPECT.map(({ icon: Icon, title, body }) => (
              <li
                key={title}
                className="rounded-2xl border border-on-dark/10 bg-on-dark/[0.04] p-5"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-brand text-primary-foreground">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h2 className="mt-4 text-base font-semibold tracking-tight">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-on-dark/70">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-16 max-w-5xl px-6 pb-28">
        <CalEmbed />
        <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
          If the calendar does not load or is blocked, book at{" "}
          <a
            href={bookingUrl}
            className="break-all font-medium text-lavender underline-offset-4 hover:underline"
          >
            {bookingUrl}
          </a>
          .
        </p>
        <div className="mt-8 text-center">
          <button
            type="button"
            className="text-sm font-medium text-foreground underline-offset-4 hover:underline"
            onClick={() => openDemo(interest)}
          >
            Prefer to send details first?
          </button>
          <p className="mt-2 text-xs text-muted-foreground">
            We will reply to arrange a time. Sending details does not book a meeting.
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            <a href="/trust" className="font-medium text-foreground underline-offset-4 hover:underline">
              Student security and privacy
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
