import { createFileRoute } from "@tanstack/react-router";
import { DemoExperience } from "@/components/product-demo/DemoExperience";
import { SiteFrame } from "@/components/sections/SiteFrame";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Interactive demo — AVERRA" },
      {
        name: "description",
        content:
          "Click through a fictional school: send a progress note to a parent's phone, try a study helper that guides rather than answers, and set a monthly AI cap. Sample data, for demonstration.",
      },
      { property: "og:title", content: "Interactive demo — AVERRA" },
      {
        property: "og:description",
        content:
          "A short tour of AVERRA with sample data: a teacher note, a parent's phone, a study helper, and AI cost controls.",
      },
      { name: "twitter:title", content: "Interactive demo — AVERRA" },
      {
        name: "twitter:description",
        content:
          "A short tour of AVERRA with sample data: a teacher note, a parent's phone, a study helper, and AI cost controls.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DemoRoute,
});

function DemoRoute() {
  return (
    <SiteFrame>
      <DemoExperience />
    </SiteFrame>
  );
}
