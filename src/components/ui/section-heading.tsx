import { cn } from "@/lib/utils";
import { ReceiveIcon } from "@/assets/icons/ReceiveIcon";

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
  textClassName,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  arrow?: boolean;
  className?: string;
  textClassName?: string;
}) {
  return (
    <h2
      className={cn(
        "flex gap-3 items-center font-bold uppercase leading-[1.05] tracking-tight",
        "text-headline-lg sm:text-display-sm md:text-display-md lg:text-display-lg",
        tone === "dark" ? "text-white" : "text-neutral-900",
        className,
      )}
    >
      <span className={cn("max-w-fit", textClassName)}>{children}</span>
      {arrow && (
        <ReceiveIcon className="size-8 text-neutral-300 sm:size-10 md:size-12 lg:size-14" />
      )}
    </h2>
  );
}
