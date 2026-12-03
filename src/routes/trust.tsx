import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/sections/SiteFrame";
import { TrustPage } from "@/components/trust/TrustPage";

export const Route = createFileRoute("/trust")({
  head: () => ({
    meta: [
      { title: "Security and privacy — AVERRA" },
      {
        name: "description",
        content:
          "How Averra protects student information, keeps each school in control of its data, and keeps AI labeled, supervised, and limited. Commitments the platform is designed around. Not a certification or legal advice.",
      },
      { property: "og:title", content: "Security and privacy — AVERRA" },
      {
        property: "og:description",
        content:
          "Student data stays with the school. A plain-language summary of Averra's security, privacy, responsible AI, and subprocessor commitments.",
      },
      { name: "twitter:title", content: "Security and privacy — AVERRA" },
      {
        name: "twitter:description",
        content:
          "Student data stays with the school. Security, privacy, responsible AI, and subprocessors, in plain language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrustRoute,
});

function TrustRoute() {
  return (
    <SiteFrame>
      <TrustPage />
    </SiteFrame>
  );
}
