"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { caseStudyVideos } from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { descriptionDark, sectionPadding } from "@/lib/section-styles";

/**
 * OUR SPECIAL CASE STUDY — same pinned, scroll-driven idea as
 * `what-you-get.tsx`, but horizontal instead of vertical, and at EVERY
 * screen size (not gated behind a breakpoint) for the same reason
 * `what-you-get.tsx` isn't: its pin is plain CSS `position: sticky`, which
 * doesn't care about width. The whole section pins full-height (`sticky`
 * inside a wrapper tall enough to cover the horizontal travel distance 1:1).
 *
 * The horizontal scroll-drive moves EVERYTHING — heading, intro, and the
 * card track are one single flex row (`movingRef`), all sharing the same
 * `x` — not just the cards. So the heading/intro scroll away to the left
 * along with the video cards as you scroll, rather than staying pinned in
 * place while only the cards pan past them. Heading/intro stack above the
 * track on narrow screens and sit at the left 5/12 (track at the right
 * 7/12) at `lg+`; the sticky viewport clips both axes so nothing overflows
 * the page while off-screen.
 *
 * The entrance reveal (fade up) and the scroll-linked `x` both live on
 * `movingRef` — safe to combine since they target different transform
 * channels (`y` vs `x`), unlike stacking two effects on the same property.
 */
export function CaseStudy({ content }: { content: Dictionary["caseStudy"] }) {
  const reduceMotion = useReducedMotion();

  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const movingRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    const viewportEl = viewportRef.current;
    const movingEl = movingRef.current;
    if (!viewportEl || !movingEl) return;

    const measure = () => {
      setMaxTranslate(
        Math.max(0, movingEl.scrollWidth - viewportEl.clientWidth),
      );
    };
    measure();

    // ResizeObserver over a `window resize` listener: it also catches
    // layout shifts that aren't a viewport resize (e.g. web fonts loading
    // and reflowing the card text), which a resize listener would miss.
    const observer = new ResizeObserver(measure);
    observer.observe(viewportEl);
    observer.observe(movingEl);
    return () => observer.disconnect();
  }, [content.items.length]);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  // Raw scroll progress updates in the same discrete steps as the scroll
  // events feeding it (mouse-wheel ticks especially), which reads as jittery
  // once mapped straight to a large horizontal translation. Smoothing it
  // through a spring first gives the track a bit of inertia instead. Keep
  // stiffness fairly high — dropping it further to add more "glide" ends up
  // reading as sluggish/lagged rather than smooth, since it can't keep up
  // with the scroll input.
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.5,
  });
  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  return (
    <section
      ref={pinRef}
      className="relative bg-neutral-1000"
      style={{ height: `calc(100vh + ${maxTranslate}px)` }}
    >
      <div
        ref={viewportRef}
        className="sticky top-0 flex h-screen items-center overflow-hidden"
      >
        <motion.div
          ref={movingRef}
          initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ x, willChange: "transform" }}
          className={cn(
            "flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-12",
            sectionPadding,
          )}
        >
          <div className="flex flex-col lg:w-3/12 lg:shrink-0">
            <SectionHeading tone="dark" arrow={false}>
              {content.heading}
            </SectionHeading>
            <p className={descriptionDark}>{content.intro}</p>
            <span className="md:mt-10 mt-2 inline-flex items-center gap-2 text-label-md font-medium uppercase tracking-[0.2em] text-neutral-400">
              {content.scroll} <ArrowRight className="size-4" />
            </span>
          </div>

          <div className="flex gap-6">
            {content.items.map((study, i) => (
              <article key={i} className="w-[95vw] shrink-0 sm:w-110 lg:w-150">
                <video
                  className="mb-5 aspect-600/480 w-full rounded-2xl bg-neutral-800 object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={caseStudyVideos[i]} type="video/mp4" />
                </video>
                <h3 className="text-title-lg font-bold text-white">
                  {study.title}
                </h3>
                <p className="mt-2 text-body-regular-md text-neutral-400">
                  {study.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <Tag key={tag} tone="dark">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
