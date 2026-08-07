import { ImageIcon, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Placeholder box standing in for a real image/video from the design that
 * isn't in the codebase yet. Renders a labeled box with a background so the
 * spot is obvious and easy to swap for the real asset later. Pass
 * `children` to overlay real UI (e.g. a corner arrow button) on top.
 */
export function MediaPlaceholder({
  kind = "image",
  label,
  className,
  children,
}: {
  kind?: "image" | "video";
  label?: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const Icon = kind === "video" ? Play : ImageIcon;
  return (
    <div
      className={cn(
        "relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl bg-neutral-100",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-2 text-neutral-500">
        <Icon className="size-7" strokeWidth={1.5} />
        <span className="text-body-emphasized-sm font-semibold uppercase tracking-wider">
          {label ?? kind}
        </span>
      </div>
      {children}
    </div>
  );
}
