import type { ReactNode } from "react";

/** Shared window chrome so every desktop scene feels like the same product. */
export function LaptopFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="overflow-hidden rounded-[1.35rem] border border-hairline bg-card shadow-float">
        <div className="flex items-center gap-2 border-b border-hairline bg-muted/40 px-4 py-2.5">
          <span className="flex gap-1.5" aria-hidden>
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="size-2.5 rounded-full bg-muted-foreground/25" />
            ))}
          </span>
          <span className="min-w-0 flex-1 truncate text-xs font-medium text-muted-foreground">
            {title}
          </span>
          <span className="shrink-0 rounded-full bg-mint-soft px-2.5 py-0.5 text-[11px] font-medium text-navy">
            Simulated
          </span>
        </div>
        <div className="p-4 sm:p-5">{children}</div>
      </div>
      <div className="mx-auto h-2 w-[92%] rounded-b-xl bg-navy/85" aria-hidden />
      <div className="mx-auto h-1.5 w-[34%] rounded-b-md bg-navy/35" aria-hidden />
    </div>
  );
}
