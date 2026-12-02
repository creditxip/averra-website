import { useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { DemoPage } from "@/components/product-demo/DemoPage";
import { readAccessCodes, validateDemoSearch } from "@/components/product-demo/access";
import { SiteFrame } from "@/components/sections/SiteFrame";

export const DEMO_HEAD_META = [
  { title: "Private demo — AVERRA" },
  { name: "description", content: "This demo is shared by invitation." },
  { name: "robots", content: "noindex,nofollow" },
  { property: "og:title", content: "Private demo — AVERRA" },
  { property: "og:description", content: "This demo is shared by invitation." },
  { name: "twitter:title", content: "Private demo — AVERRA" },
  { name: "twitter:description", content: "This demo is shared by invitation." },
  { property: "og:type", content: "website" },
  { name: "twitter:card", content: "summary" },
] as const;

export const Route = createFileRoute("/demo")({
  validateSearch: validateDemoSearch,
  head: () => ({ meta: [...DEMO_HEAD_META] }),
  component: DemoRoute,
});

function DemoRoute() {
  const { access } = Route.useSearch();
  const codes = useMemo(() => readAccessCodes(), []);
  return (
    <SiteFrame>
      <DemoPage codes={codes} {...(access ? { urlCode: access } : {})} />
    </SiteFrame>
  );
}
