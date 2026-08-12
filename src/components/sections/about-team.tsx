"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary, StatText } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

/**
 * ABOUT THE TEAM — intro copy pinned on the left; on the right, the stat
 * counters (120+ Projects delivered, ...) reveal one at a time as you scroll,
 * using the same sticky "stacking" technique as `what-you-get.tsx`: each row
 * is `position: sticky` at the same top offset, so the next row slides up and
 * covers the previous one. Unlike `what-you-get.tsx`'s dark, opaque cards, these
 * rows are flat text on the section's white background, so the previous row
 * recedes via opacity + scale (a fade) rather than `brightness` — dimming a
 * white row toward gray would show as a visible gray box before the next row
 * catches up to cover it.
 *
 * Both the intro column and each row fade/slide in the first time they enter
 * the viewport (`whileInView`, `once: true`), and each row's number counts up
 * from 0 to its target the first time IT scrolls into view, rather than
 * appearing statically.
 */
export function AboutTeam({ content }: { content: Dictionary["aboutTeam"] }) {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });
  const reduceMotion = useReducedMotion();

  return (
    <section className={cn("w-full", sectionPadding)}>
      <div className="grid gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={reduceMotion ? undefined : { opacity: 0, x: -32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col lg:sticky lg:top-6 lg:h-fit"
        >
          <SectionHeading>{content.heading}</SectionHeading>
          <p className="md:mt-10 mt-5 text-label-sm--line-height: md:text-label-lg--line-height tracking-wide text-neutral-600">
            {content.intro}
          </p>
        </motion.div>

        <div ref={listRef} className="relative w-full">
          {content.stats.map((stat, i) => (
            <StatRow
              key={stat.label}
              stat={stat}
              index={i}
              total={content.stats.length}
              progress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatRow({
  stat,
  index,
  total,
  progress,
}: {
  stat: StatText;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const isLast = index === total - 1;
  const reduceMotion = useReducedMotion();

  const scale = useTransform(
    progress,
    [start, end],
    isLast ? [1, 1] : [1, 0.92],
  );
  const opacity = useTransform(
    progress,
    [start, end],
    isLast ? [1, 1] : [1, 0.5],
  );

  return (
    <motion.div
      className="sticky top-6 bg-white"
      initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <motion.div
        style={{ scale, opacity, transformOrigin: "center top" }}
        className="flex flex-col items-end gap-4 border-b border-neutral-200 py-8 sm:gap-6 sm:py-10 lg:gap-8 lg:py-14"
      >
        <StatValue value={stat.value} />
        <p className="text-right text-headline-sm text-neutral-600">
          {stat.label}
        </p>
      </motion.div>
    </motion.div>
  );
}

/** Splits "120+" into a numeric target (120) and a suffix ("+") to count up. */
const VALUE_PATTERN = /^(\d+)(.*)$/;

function StatValue({ value }: { value: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  const match = value.match(VALUE_PATTERN);
  const target = match ? parseInt(match[1], 10) : 0;
  const suffix = match ? match[2] : "";

  const [count, setCount] = useState(reduceMotion ? target : 0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let raf = 0;
    let startTime: number | null = null;
    const duration = 1200;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduceMotion, target]);

  return (
    <p
      ref={ref}
      className="text-[56px] font-black leading-none text-neutral-900 sm:text-[80px] md:text-[120px] lg:text-[160px]"
    >
      {count}
      {suffix}
    </p>
  );
}
