"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import { features } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * WHAT WILL YOU GET — pinned, snap-per-item scroll-through. When the section
 * reaches the top it sticks full-screen. Each item fills ~88% of the visible
 * area so ~10% of the NEXT item peeks below it, dimmed/blurred. Scrolling snaps
 * immediately to the next item (discrete step, animated), and only after the
 * last item does the pin release to the next section.
 *
 * Mechanics: the outer <section> is tall (`100dvh + N·STEP_VH`), the stage is
 * `sticky top-0 h-dvh`. Scroll progress → a discrete `active` index
 * (useMotionValueEvent). The card column animates to `-active·(itemH+GAP)` with
 * a tween, so it snaps. Item height (≈88% of the measured area) comes from a
 * ResizeObserver. No scroll listener / setState-in-effect.
 */

const STEP_VH = 55; // page-scroll per item before it snaps
const GAP = 24; // matches the column's gap-6
const FILL = 0.88; // each item fills 88% of the area → ~10% peek of the next

export function WhatYouGet() {
  const sectionRef = useRef<HTMLElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const [areaH, setAreaH] = useState(0);
  const [active, setActive] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.floor(v * features.length);
    setActive(Math.max(0, Math.min(features.length - 1, idx)));
  });

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    // setState only in the observer callback (async), not the effect body.
    const ro = new ResizeObserver(() => setAreaH(area.clientHeight));
    ro.observe(area);
    return () => ro.disconnect();
  }, []);

  const itemH = areaH ? Math.round(areaH * FILL) : undefined;
  const targetY = itemH ? -active * (itemH + GAP) : 0;

  return (
    <section
      ref={sectionRef}
      className="relative bg-neutral-1000"
      style={{ height: `calc(100dvh + ${features.length * STEP_VH}vh)` }}
    >
      <div className="sticky top-0 flex h-dvh flex-col overflow-hidden">
        {/* decorative glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-[-10%] top-10 h-80 w-80 rounded-full bg-neutral-800/60 blur-3xl"
        />

        {/* persistent header */}
        <div className="relative mx-auto w-full max-w-340 shrink-0 px-10 pt-15 sm:pt-30">
          <SectionHeading tone="dark">What Will You Get</SectionHeading>

          <p className="mt-4 md:mt-10 text-body-emphasized-lg font-semibold uppercase tracking-wide text-white">
            When using our UI/UX development service?
          </p>

          <p className="mt-4 md:mt-2 text-body-emphasized-lg uppercase tracking-wide text-neutral-400 sm:pb-16 pb-10">
            The W studio is recognized for serving modern business needs and
            delivering the best-in-class solutions at a competitive cost across
            the globe. Here’s why we can be the best choice when it comes to
            building websites & apps:
          </p>
        </div>

        {/* snapping card column, pinned within the stage */}
        <div ref={areaRef} className="relative flex-1 overflow-hidden">
          <motion.div
            animate={{ y: targetY }}
            transition={{ type: "tween", ease: [0.22, 1, 0.36, 1], duration: 0.55 }}
            className="absolute inset-x-0 top-0 mx-auto flex w-full max-w-340 flex-col gap-6 px-10"
          >
            {features.map((feature, i) => (
              <article
                key={feature.index}
                style={{ height: itemH }}
                className={cn(
                  "flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 transition-[opacity,filter] duration-500 lg:grid lg:grid-cols-2",
                  i === active ? "opacity-100 blur-0" : "opacity-30 blur-sm",
                )}
              >
                <div className="flex shrink-0 flex-col justify-between gap-10 p-8 sm:p-10 lg:shrink">
                  <div className="flex flex-col gap-4">
                    <h3 className="text-headline-sm font-bold text-white">
                      {feature.title}
                    </h3>
                    <p className="max-w-md text-body-regular-md text-neutral-400">
                      {feature.description}
                    </p>
                  </div>
                  <span className="text-display-md font-bold text-white/15">
                    {feature.index}
                  </span>
                </div>
                <video
                  className="min-h-0 w-full flex-1 object-cover lg:h-full"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source
                    src="/assets/videos/experience.mp4"
                    type="video/mp4"
                  />
                </video>
              </article>
            ))}
          </motion.div>
        </div>

        {/* scroll progress bar */}
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-1 origin-left bg-sky"
          style={{ scaleX: scrollYProgress }}
        />
      </div>
    </section>
  );
}
