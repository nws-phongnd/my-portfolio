import { ArrowDownLeft } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Large uppercase section title with the design's small diagonal arrow accent.
 * `tone="dark"` is for the near-black sections (case study, what-you-get,
 * footer). Content stays token-styled so it tracks the design system.
 */
export function SectionHeading({
  children,
  tone = "light",
  arrow = true,
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  arrow?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "flex items-center gap-3 font-bold uppercase leading-[1.05] tracking-tight",
        "text-headline-lg sm:text-display-sm lg:text-display-md",
        tone === "dark" ? "text-white" : "text-neutral-900",
        className,
      )}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowDownLeft
          className={cn(
            "size-8 shrink-0 sm:size-10 lg:size-12",
            tone === "dark" ? "text-white/70" : "text-neutral-400",
          )}
          strokeWidth={1.5}
        />
      )}
    </h2>
  );
}
