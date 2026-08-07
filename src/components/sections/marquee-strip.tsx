import { marqueeTags } from "@/data/home";

/**
 * Black scrolling tag strip under the hero. The tag list is duplicated so the
 * CSS `marquee` animation (translateX -50%) loops seamlessly. Pauses for
 * reduced-motion users (handled in globals.css).
 */
export function MarqueeStrip() {
  const items = [...marqueeTags, ...marqueeTags];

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
