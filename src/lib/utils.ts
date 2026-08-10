import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * Tailwind v4 auto-generates `text-{name}` utilities from the custom
 * `--text-*` design tokens in globals.css (display/headline/title/
 * body-emphasized/body-regular/label × sm/md/lg). tailwind-merge's default
 * config can't see CSS-first theme extensions — it only recognizes T-shirt
 * sizes (sm/lg/2xl/...) as font-size, so it falls back to treating any other
 * `text-{suffix}` as a text COLOR value. Without registering these, e.g.
 * `cn("text-headline-lg", "text-neutral-900")` silently drops the size class
 * as a "conflicting" color. Register the token suffixes as font-size so they
 * stop colliding with real text-color utilities.
 */
const TEXT_SIZE_TIERS = [
  "display",
  "headline",
  "title",
  "body-emphasized",
  "body-regular",
  "label",
] as const;
const TEXT_SIZE_SCALES = ["sm", "md", "lg"] as const;
const customTextSizes = new Set<string>(
  TEXT_SIZE_TIERS.flatMap((tier) =>
    TEXT_SIZE_SCALES.map((scale) => `${tier}-${scale}`),
  ),
);

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [(value: string) => customTextSizes.has(value)],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
