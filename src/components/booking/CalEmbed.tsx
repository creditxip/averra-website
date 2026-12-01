import { useEffect, useState, type ComponentType } from "react";
import { CAL_BRAND, CAL_LAYOUT, CAL_NAMESPACE, CAL_THEME, readCalLink } from "@/lib/booking";

type CalComponent = ComponentType<{
  calLink: string;
  namespace?: string;
  config?: { layout: typeof CAL_LAYOUT; theme: typeof CAL_THEME };
  className?: string;
  style?: { width: string; height: string; overflow: "auto" };
}>;

const EMBED_CLASS = "relative z-10 min-h-[640px] w-full bg-card sm:min-h-[760px]";

/**
 * Inline Cal.com month view. Open times come from Cal.com's embed only.
 */
export function CalEmbed() {
  const [Cal, setCal] = useState<CalComponent | null>(null);
  const [failed, setFailed] = useState(false);
  const calLink = readCalLink();

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        const mod = await import("@calcom/embed-react");
        const cal = await mod.getCalApi({ namespace: CAL_NAMESPACE });
        if (cancelled) return;
        cal("ui", {
          theme: CAL_THEME,
          layout: CAL_LAYOUT,
          cssVarsPerTheme: {
            light: { "cal-brand": CAL_BRAND },
            dark: { "cal-brand": CAL_BRAND },
          },
          styles: { branding: { brandColor: CAL_BRAND } },
        });
        setCal(() => mod.default);
      } catch {
        if (!cancelled) setFailed(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return (
      <div className="grid min-h-40 place-items-center rounded-3xl border border-hairline bg-card px-6 py-12 text-center text-sm text-muted-foreground shadow-float">
        The calendar could not be loaded in the page.
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-hairline bg-card shadow-float">
      {!Cal && (
        <p className="pointer-events-none absolute inset-x-0 top-16 px-6 text-center text-sm text-muted-foreground">
          Loading the booking calendar…
        </p>
      )}
      {Cal && (
        <Cal
          namespace={CAL_NAMESPACE}
          calLink={calLink}
          config={{ layout: CAL_LAYOUT, theme: CAL_THEME }}
          className={EMBED_CLASS}
          style={{ width: "100%", height: "100%", overflow: "auto" }}
        />
      )}
    </div>
  );
}
