import { cn } from "@/lib/utils";

/** Small pill label (e.g. "UI/UX", "Web App"). */
export function Tag({
  children,
  tone = "light",
  className,
}: {
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-1.5 text-label-md font-medium",
        tone === "dark"
          ? "border-white/20 bg-white/5 text-white"
          : "border-neutral-300 bg-white text-neutral-800",
        className,
      )}
    >
      {children}
    </span>
  );
}
