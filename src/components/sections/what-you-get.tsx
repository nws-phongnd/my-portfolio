"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary, FeatureText } from "@/i18n/messages/types";

/**
 * WHAT WILL YOU GET — sticky "stacking cards" scroll effect (à la clay.global's
 * "How We Help"). Each feature card is `position: sticky` at the SAME top
 * offset, so as you scroll each card slides up and stacks ON TOP of the
 * previous one. The stacking itself is pure CSS sticky.
 *
 * Depth cue: as the NEXT card covers a card, the covered card scales down to
 * 0.8 and dims — driven by the card list's scroll progress (motion `useScroll`
 * on the list + a per-card `useTransform`). Scale/opacity are applied to the
 * inner article, never the sticky wrapper, so they don't break `position:
 * sticky`. The last card is never covered, so it doesn't recede.
 */
export function WhatYouGet({ content }: { content: Dictionary["whatYouGet"] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  // Measured so the sticky cards below can stick just under the pinned
  // header instead of at a hardcoded offset — the header's height varies by
  // breakpoint and by how much the dictionary copy wraps.
  const headerRef = useRef<HTMLDivElement>(null);
  const [headerHeight, setHeaderHeight] = useState(0);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      // `contentRect` excludes padding/border; we need the full rendered
      // (border-box) height so cards below don't tuck under the header.
      setHeaderHeight(entry.target.getBoundingClientRect().height);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative overflow-clip bg-neutral-1000 pb-[12vh]">
      {/* decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-neutral-800/60 blur-3xl"
      />

      {/* header — pinned at the top of the section for the whole scroll-through */}
      <div
        ref={headerRef}
        className="sticky top-0 z-20 w-full bg-neutral-1000 lg:px-20 md:px-15 px-5 pt-15 sm:pt-30 md:pb-10 pb-5"
      >
        <SectionHeading tone="dark" textClassName="max-w-[fit-content]">
          {content.heading}
        </SectionHeading>

        <p className="md:mt-10 mt-5 text-label-sm--line-height: md:text-label-lg--line-height tracking-wide text-white font-semibold">
          {content.subtitle}
        </p>

        <p className="md:mt-4 mt-2 text-label-sm--line-height: md:text-label-lg--line-height tracking-wide text-neutral-400">
          {content.intro}
        </p>
      </div>

      {/* sticky stacking cards */}
      <div ref={listRef} className="relative w-full lg:px-20 md:px-15 px-5">
        {content.features.map((feature, i) => (
          <StackCard
            key={feature.index}
            feature={feature}
            index={i}
            total={content.features.length}
            progress={scrollYProgress}
            stickyTop={headerHeight + 24}
          />
        ))}
      </div>
    </section>
  );
}

function StackCard({
  feature,
  index,
  total,
  progress,
  stickyTop,
}: {
  feature: FeatureText;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stickyTop: number;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  // As the next card covers this one (its slice of the list scroll), recede it
  // slightly — subtle scale-down + a touch of dim. Dim via `brightness` (not
  // opacity) so the card stays OPAQUE — an opacity fade would let the card
  // behind show through and ghost its text/video during the overlap.
  const scale = useTransform(
    progress,
    [start, end],
    isLast ? [1, 1] : [1, 0.95],
  );
  const brightnessVal = useTransform(
    progress,
    [start, end],
    isLast ? [1, 1] : [1, 0.65],
  );
  const filter = useMotionTemplate`brightness(${brightnessVal})`;

  return (
    <div className="sticky pb-5" style={{ top: stickyTop }}>
      <motion.article
        style={{ scale, filter, transformOrigin: "center top" }}
        className="grid max-h-[50vh] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-10 p-5 md:p-10">
          <div className="flex flex-col gap-4">
            <h3 className="text-title-lg font-semibold text-white sm:text-headline-sm md:text-headline-md lg:text-headline-lg">
              {feature.title}
            </h3>
            <p className="max-w-md text-body-regular-sm text-neutral-500 sm:text-body-regular-md md:text-body-regular-lg lg:text-title-lg">
              {feature.description}
            </p>
          </div>
          <span className="md:text-display-lg--line-height text-display-sm--line-height font-bold text-neutral-700">
            {feature.index}
          </span>
        </div>
        <video
          className="min-h-[40vh] w-full object-cover lg:h-full lg:min-h-0"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/assets/videos/experience.mp4" type="video/mp4" />
        </video>
      </motion.article>
    </div>
  );
}
