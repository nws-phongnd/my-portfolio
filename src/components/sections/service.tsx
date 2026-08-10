import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { serviceState } from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";

/**
 * SERVICE section: heading with a "(03)" counter, intro copy, then a list of
 * service rows separated by rules. The active row is emphasized; a floating
 * "View detail" thumbnail sits over the list on desktop (design detail).
 */
export function Service({ content }: { content: Dictionary["service"] }) {
  return (
    <section className="w-full px-10 py-16 sm:py-24">
      <div className="flex items-start justify-between">
        <SectionHeading>{content.heading}</SectionHeading>
        <span className="text-body-regular-lg text-neutral-500">(03)</span>
      </div>

      <p className="mt-8 max-w-3xl text-headline-sm text-neutral-600">
        {content.intro}
      </p>

      <ul className="relative mt-12 border-t border-neutral-200">
        {content.items.map((title, i) => {
          const active = serviceState[i]?.active ?? false;
          return (
            <li key={title}>
              <a
                href="#"
                className="group flex items-center justify-between gap-4 border-b border-neutral-200 py-6 transition-colors sm:py-8"
              >
                <span
                  className={cn(
                    "text-headline-sm font-bold transition-colors sm:text-display-md",
                    active
                      ? "text-neutral-900"
                      : "text-neutral-300 group-hover:text-neutral-500",
                  )}
                >
                  {title}
                </span>
                <ArrowUpRight
                  className={cn(
                    "size-6 shrink-0 transition-colors sm:size-10",
                    active
                      ? "text-neutral-900"
                      : "text-neutral-300 group-hover:text-neutral-500",
                  )}
                  strokeWidth={1.5}
                />
              </a>
            </li>
          );
        })}

        {/* Floating "View detail" thumbnail — decorative, desktop only */}
        <MediaPlaceholder
          label="View detail"
          className="absolute right-40 top-1/2 hidden h-40 w-64 -translate-y-1/2 rounded-2xl border border-neutral-200 shadow-xl xl:flex"
        />
      </ul>
    </section>
  );
}
