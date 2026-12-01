import { createFileRoute } from "@tanstack/react-router";
import { SiteFrame } from "@/components/sections/SiteFrame";
import { Hero } from "@/components/sections/Hero";
import { NotifySection } from "@/components/sections/NotifySection";
import { PlatformSection } from "@/components/sections/PlatformSection";
import { TeachersSection } from "@/components/sections/TeachersSection";
import { FamiliesSection } from "@/components/sections/FamiliesSection";
import { AiDemosSection } from "@/components/sections/AiDemosSection";
import { CompareSection } from "@/components/sections/CompareSection";
import { CalculatorSection } from "@/components/sections/CalculatorSection";
import { MarketsSection } from "@/components/sections/MarketsSection";
import { SchoolLogosSection } from "@/components/sections/SchoolLogosSection";
import { AppsSection } from "@/components/sections/AppsSection";
import { PricingSection } from "@/components/sections/PricingSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { GetStartedSection } from "@/components/sections/GetStartedSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AVERRA — The Modern School Experience, Powered by AI" },
      {
        name: "description",
        content:
          "AVERRA is the AI-powered platform connecting students, teachers, families and administrators for private schools, colleges and universities.",
      },
      { property: "og:title", content: "AVERRA — The Modern School Experience, Powered by AI" },
      {
        property: "og:description",
        content:
          "One branded, AI-powered platform connecting students, teachers, families and administrators at private schools, colleges and universities.",
      },
      { name: "twitter:title", content: "AVERRA — The Modern School Experience, Powered by AI" },
      {
        name: "twitter:description",
        content: "One branded, AI-powered platform for the whole school community.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteFrame>
      <Hero />
      <NotifySection />
      <PlatformSection />
      <TeachersSection />
      <FamiliesSection />
      <AiDemosSection />
      <CompareSection />
      <CalculatorSection />
      <MarketsSection />
      <SchoolLogosSection />
      <AppsSection />
      <PricingSection />
      <TrustSection />
      <GetStartedSection />
    </SiteFrame>
  );
}
