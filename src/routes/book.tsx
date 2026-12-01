import { createFileRoute } from "@tanstack/react-router";
import { BookDemo } from "@/components/booking/BookDemo";
import { SiteFrame } from "@/components/sections/SiteFrame";
import { validateBookSearch } from "@/lib/booking";

export const Route = createFileRoute("/book")({
  validateSearch: validateBookSearch,
  head: () => ({
    meta: [
      { title: "Book a demo — AVERRA" },
      {
        name: "description",
        content:
          "Book a 30-minute AVERRA demo. Pick an open time on the calendar. Cal.com sends the confirmation email and calendar invite.",
      },
      { property: "og:title", content: "Book a demo — AVERRA" },
      {
        property: "og:description",
        content:
          "30 minutes. See the teacher-to-parent notification flow and your own branded school app.",
      },
      { name: "twitter:title", content: "Book a demo — AVERRA" },
      {
        name: "twitter:description",
        content:
          "30 minutes. See the teacher-to-parent notification flow and your own branded school app.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookRoute,
});

function BookRoute() {
  const search = Route.useSearch();
  return (
    <SiteFrame>
      <BookDemo {...(search.interest ? { interest: search.interest } : {})} />
    </SiteFrame>
  );
}
