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
 * inside a wrapper tall enough to cover the horizontal travel distance 1:1)
 * while the card track's `x` is driven by that scroll range (`useScroll` +
 * `useTransform`). Heading/intro stack above the track on narrow screens and
 * move to the left 5/12 (track takes the right 7/12) at `lg+`.
 */
export function CaseStudy({ content }: { content: Dictionary["caseStudy"] }) {
  const reduceMotion = useReducedMotion();

  const pinRef = useRef<HTMLDivElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    const wrapper = trackWrapperRef.current;
    const track = trackRef.current;
    if (!wrapper || !track) return;

    const measure = () => {
      setMaxTranslate(Math.max(0, track.scrollWidth - wrapper.clientWidth));
    };
    measure();

    // ResizeObserver over a `window resize` listener: it also catches
    // layout shifts that aren't a viewport resize (e.g. web fonts loading
    // and reflowing the card text), which a resize listener would miss.
    const observer = new ResizeObserver(measure);
    observer.observe(wrapper);
    observer.observe(track);
    return () => observer.disconnect();
  }, [content.items.length]);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  // Raw scroll progress updates in the same discrete steps as the scroll
  // events feeding it (mouse-wheel ticks especially), which reads as jittery
  // once mapped straight to a large horizontal translation. Smoothing it
  // through a spring first gives the track a bit of inertia instead.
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
        className={cn(
          "sticky top-0 flex h-screen flex-col justify-center lg:flex-row lg:items-center lg:gap-12",
          sectionPadding,
        )}
      >
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col lg:w-5/12 lg:shrink-0"
        >
          <SectionHeading tone="dark" arrow={false}>
            {content.heading}
          </SectionHeading>
          <p className={descriptionDark}>{content.intro}</p>
          <span className="md:mt-10 mt-2 inline-flex items-center gap-2 text-label-md font-medium uppercase tracking-[0.2em] text-neutral-400">
            {content.scroll} <ArrowRight className="size-4" />
          </span>
        </motion.div>

        {/* Card track — pinned + horizontally scroll-driven at every size. */}
        <div
          ref={trackWrapperRef}
          className="mt-10 overflow-hidden lg:mt-0 lg:w-7/12"
        >
          <motion.div ref={trackRef} style={{ x }} className="flex gap-6">
            {content.items.map((study, i) => (
              <article key={i} className="w-[85vw] shrink-0 sm:w-110">
                <video
                  className="mb-5 aspect-4/3 w-full rounded-2xl bg-neutral-800 object-cover"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
