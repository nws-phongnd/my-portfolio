"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary, StatText } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { descriptionLight, sectionPadding } from "@/lib/section-styles";

/**
 * ABOUT THE TEAM — intro copy pinned on the left; on the right, a plain
 * normal-flow list of stat rows (120+ Projects delivered, ...), each fading
 * up into view the first time it's scrolled to (`whileInView`, once), and
 * each row's number counting up from 0 to its target the first time IT
 * scrolls into view, rather than appearing statically.
 */
export function AboutTeam({ content }: { content: Dictionary["aboutTeam"] }) {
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
          <p className={descriptionLight}>{content.intro}</p>
        </motion.div>

        <div className="relative w-full">
          {content.stats.map((stat) => (
            <StatRow key={stat.label} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
}

function StatRow({ stat }: { stat: StatText }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="flex flex-col items-end gap-4 border-b border-neutral-200 py-8 sm:gap-6 sm:py-10 lg:gap-8 lg:py-14"
    >
      <StatValue value={stat.value} />
      <p className="text-right text-headline-sm text-neutral-600">
        {stat.label}
      </p>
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
