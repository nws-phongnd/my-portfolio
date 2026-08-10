import type { Dictionary } from "@/i18n/messages/types";

/**
 * Black scrolling tag strip under the hero. The tag list is duplicated so the
 * CSS `marquee` animation (translateX -50%) loops seamlessly. Pauses for
 * reduced-motion users (handled in globals.css).
 */
export function MarqueeStrip({ content }: { content: Dictionary["marquee"] }) {
  const items = [...content.tags, ...content.tags];

  return (
    <div className="w-full overflow-hidden bg-neutral-1000 py-5">
      <div className="flex w-max animate-marquee items-center">
        {items.map((tag, i) => (
          <span key={i} className="flex items-center">
            <span className="whitespace-nowrap px-8 text-headline-sm font-medium text-white sm:text-headline-md">
              {tag}
            </span>
            <span aria-hidden className="size-1.5 rounded-full bg-sky" />
          </span>
        ))}
      </div>
    </div>
  );
}
