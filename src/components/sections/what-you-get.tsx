"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import { features, type Feature } from "@/data/home";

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
export function WhatYouGet() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="relative overflow-clip bg-neutral-1000 pb-[12vh]">
      {/* decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-neutral-800/60 blur-3xl"
      />

      {/* header — scrolls away above the stack */}
      <div className="relative mx-auto w-full max-w-340 px-10 pt-15 sm:pt-30">
        <SectionHeading tone="dark">What Will You Get</SectionHeading>

        <p className="mt-4 md:mt-10 text-body-emphasized-lg font-semibold uppercase tracking-wide text-white">
          When using our UI/UX development service?
        </p>

        <p className="mt-4 md:mt-2 max-w-4xl text-body-emphasized-lg tracking-wide text-neutral-400">
          The W studio is recognized for serving modern business needs and
          delivering the best-in-class solutions at a competitive cost across
          the globe. Here’s why we can be the best choice when it comes to
          building websites & apps:
        </p>
      </div>

      {/* sticky stacking cards */}
      <div ref={listRef} className="relative mx-auto w-full max-w-340 px-10 pt-10">
        {features.map((feature, i) => (
          <StackCard
            key={feature.index}
            feature={feature}
            index={i}
            total={features.length}
            progress={scrollYProgress}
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
}: {
  feature: Feature;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;

  // As the next card covers this one (its slice of the list scroll), recede it
  // slightly — subtle scale-down + a touch of dim. Dim via `brightness` (not
  // opacity) so the card stays OPAQUE — an opacity fade would let the card
  // behind show through and ghost its text/video during the overlap.
  const scale = useTransform(progress, [start, end], isLast ? [1, 1] : [1, 0.95]);
  const brightnessVal = useTransform(progress, [start, end], isLast ? [1, 1] : [1, 0.65]);
  const filter = useMotionTemplate`brightness(${brightnessVal})`;

  return (
    <div className="sticky top-6 sm:top-10">
      <motion.article
        style={{ scale, filter, transformOrigin: "center top" }}
        className="grid min-h-[76vh] overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 shadow-2xl shadow-black/40 lg:grid-cols-2"
      >
        <div className="flex flex-col justify-between gap-10 p-8 sm:p-12">
          <span className="text-display-md font-bold text-white/15">
            {feature.index}
          </span>
          <div className="flex flex-col gap-4">
            <h3 className="text-headline-md font-bold text-white">
              {feature.title}
            </h3>
            <p className="max-w-md text-body-regular-lg text-neutral-400">
              {feature.description}
            </p>
          </div>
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
