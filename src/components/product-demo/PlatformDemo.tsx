import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  NAV_ITEMS,
  TOUR,
  panelFor,
  type AdminPanel,
  type SectionId,
  type TeacherPanel,
} from "./model";
import { SharedProvider } from "./shared";
import { WelcomeSection } from "./sections/WelcomeSection";
import { TeacherSection } from "./sections/TeacherSection";
import { ParentSection } from "./sections/ParentSection";
import { StudentSection } from "./sections/StudentSection";
import { AdminSection } from "./sections/AdminSection";
import {
  BookSection,
  OnboardingSection,
  SafetySection,
  ValueSection,
} from "./sections/StorySections";

const TEACHER_PANELS = new Set<TeacherPanel>(["note", "class", "feedback", "messages", "digest"]);
const ADMIN_PANELS = new Set<AdminPanel>([
  "overview",
  "policy",
  "activity",
  "people",
  "wellbeing",
  "announce",
  "reports",
]);

export function PlatformDemo() {
  const [guided, setGuided] = useState(true);
  const [step, setStep] = useState(0);
  const [section, setSection] = useState<SectionId>("overview");
  const [teacherPanel, setTeacherPanel] = useState<TeacherPanel>("note");
  const [adminPanel, setAdminPanel] = useState<AdminPanel>("overview");
  const current = TOUR[step] ?? TOUR[0];

  const go = (index: number) => {
    const next = TOUR[Math.min(TOUR.length - 1, Math.max(0, index))] ?? TOUR[0];
    setStep(TOUR.indexOf(next));
    setSection(next.section);
    const panel = panelFor(next);
    if (panel && TEACHER_PANELS.has(panel as TeacherPanel)) setTeacherPanel(panel as TeacherPanel);
    if (panel && ADMIN_PANELS.has(panel as AdminPanel)) setAdminPanel(panel as AdminPanel);
  };

  const openSection = (id: SectionId) => {
    setSection(id);
    const index = TOUR.findIndex((item) => item.section === id);
    if (index >= 0) setStep(index);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!guided || event.repeat || event.metaKey || event.altKey || event.ctrlKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [role='slider'], [role='switch']")
      )
        return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(step + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(step - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [guided, step]);

  return (
    <SharedProvider>
      <div className="flex h-[100svh] flex-col bg-background pt-16">
        <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
          <nav
            aria-label="Demo sections"
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-hairline bg-card/80 px-3 py-2 lg:w-56 lg:flex-col lg:overflow-y-auto lg:border-b-0 lg:border-r lg:px-3 lg:py-4"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-current={section === item.id ? "page" : undefined}
                onClick={() => openSection(item.id)}
                className={cn(
                  "shrink-0 rounded-full px-3 py-2 text-left text-sm lg:rounded-xl",
                  section === item.id
                    ? "bg-navy font-medium text-on-dark"
                    : "text-muted-foreground hover:bg-muted",
                )}
              >
                {item.label}
              </button>
            ))}
            <p className="mt-auto hidden px-2 pt-4 text-[11px] leading-relaxed text-muted-foreground lg:block">
              Westbrook Academy is fictional. Sample data, for demonstration.
            </p>
          </nav>
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-hairline px-4 py-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                Sample data, for demonstration
              </p>
              <button
                type="button"
                className="text-sm font-medium text-lavender"
                onClick={() => setGuided((value) => !value)}
              >
                {guided ? "Skip tour" : "Guided tour"}
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
              {section === "overview" && <WelcomeSection onOpen={openSection} />}
              {section === "teacher" && (
                <TeacherSection panel={teacherPanel} onPanel={setTeacherPanel} />
              )}
              {section === "family" && <ParentSection />}
              {section === "student" && <StudentSection />}
              {section === "admin" && <AdminSection panel={adminPanel} onPanel={setAdminPanel} />}
              {section === "safety" && <SafetySection />}
              {section === "onboarding" && <OnboardingSection />}
              {section === "value" && <ValueSection />}
              {section === "book" && <BookSection />}
            </div>
            {guided && (
              <div
                className="shrink-0 border-t border-hairline bg-card/95 px-4 py-3"
                aria-label="Guided tour"
              >
                <div className="mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1" aria-live="polite">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-lavender">
                      {step + 1} of {TOUR.length}
                    </p>
                    <p className="truncate text-sm font-semibold">{current.title}</p>
                    <p className="line-clamp-2 text-xs text-muted-foreground">{current.body}</p>
                  </div>
                  <div
                    className="flex shrink-0 items-center gap-2"
                    role="group"
                    aria-label="Tour progress"
                  >
                    <Button
                      type="button"
                      variant="subtle"
                      className="h-10 rounded-full px-3"
                      disabled={step === 0}
                      onClick={() => go(step - 1)}
                    >
                      <ArrowLeft aria-hidden /> Back
                    </Button>
                    {step < TOUR.length - 1 ? (
                      <Button
                        type="button"
                        variant="hero"
                        className="h-10 rounded-full px-4"
                        onClick={() => go(step + 1)}
                      >
                        Next <ArrowRight aria-hidden />
                      </Button>
                    ) : (
                      <Button variant="hero" className="h-10 rounded-full px-4" asChild>
                        <a href="/book">
                          Book a time <ArrowRight aria-hidden />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </SharedProvider>
  );
}
