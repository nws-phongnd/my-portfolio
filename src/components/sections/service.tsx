"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import { serviceState } from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { descriptionLight, sectionPadding } from "@/lib/section-styles";

const DEFAULT_INDEX = serviceState.findIndex((item) => item.default);

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2 } },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/**
 * SERVICE section: heading with a "(03)" counter, intro copy, then a list of
 * service rows separated by rules. The title, intro, and rows each slide in
 * the first time the section scrolls into view — title from the left, intro
 * from the right, rows fading up in sequence (`whileInView`, once).
 * "Mobile app development" is highlighted by default; hovering another row
 * highlights it instead, hides that row's arrow, and swaps the floating
 * "View detail" video: the new video slides in from the right edge of the
 * screen and covers the outgoing one, which stays perfectly still underneath
 * — the section clips horizontal overflow (`overflow-x-hidden`) so that long
 * travel distance never blows out the page width. All three rows point at
 * the same video file for now (`serviceState[i].video`) — give each its own
 * footage there once it exists, nothing else here needs to change.
 *
 * The still/sliding split is two layers, not an `AnimatePresence` exit:
 * `settledIndex` (updated only once the slide-in finishes) renders a plain,
 * never-animated video underneath; `activeIndex` renders the animated
 * incoming video on top only while the two differ. An `AnimatePresence`
 * `exit` was tried first, but Framer Motion treats an exit target equal to
 * the element's current position as a no-op and unmounts it almost
 * immediately rather than holding it for the transition, which defeated the
 * "stays still until covered" effect.
 */
export function Service({ content }: { content: Dictionary["service"] }) {
  const [activeIndex, setActiveIndex] = useState(DEFAULT_INDEX);
  const [settledIndex, setSettledIndex] = useState(DEFAULT_INDEX);
  const activeVideo = serviceState[activeIndex]?.video;
  const settledVideo = serviceState[settledIndex]?.video;
  const isTransitioning = activeIndex !== settledIndex;
  const reduceMotion = useReducedMotion();

  const thumbRef = useRef<HTMLDivElement>(null);
  const [enterX, setEnterX] = useState(600);

  useEffect(() => {
    const measure = () => {
      const el = thumbRef.current;
      if (!el) return;
      setEnterX(window.innerWidth - el.getBoundingClientRect().left);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <motion.section
      className={cn("w-full overflow-x-hidden", sectionPadding)}
      initial={reduceMotion ? undefined : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      variants={reduceMotion ? undefined : container}
    >
      <motion.div
        variants={reduceMotion ? undefined : fadeInLeft}
        className="flex items-center justify-between"
      >
        <SectionHeading>{content.heading}</SectionHeading>
        <span className="text-body-regular-sm text-neutral-500 sm:text-body-regular-md lg:text-body-regular-lg--line-height">
          (03)
        </span>
      </motion.div>

      <motion.p
        variants={reduceMotion ? undefined : fadeInRight}
        className={descriptionLight}
      >
        {content.intro}
      </motion.p>

      <motion.ul
        variants={reduceMotion ? undefined : list}
        className="relative mt-10 border-t border-neutral-200"
      >
        {content.items.map((title, i) => {
          const active = i === activeIndex;
          return (
            <motion.li
              variants={reduceMotion ? undefined : fadeInUp}
              key={title}
            >
              <a
                href="#"
                onMouseEnter={() => setActiveIndex(i)}
                onMouseLeave={() => setActiveIndex(DEFAULT_INDEX)}
                className="group flex items-center justify-between gap-4 border-b border-neutral-200 py-6 transition-colors sm:py-8"
              >
                <span
                  className={cn(
                    "text-headline-sm font-bold transition-colors sm:text-headline-lg md:text-display-sm lg:text-display-md",
                    active
                      ? "text-neutral-900"
                      : "text-neutral-300 group-hover:text-neutral-500",
                  )}
                >
                  {title}
                </span>
                <ArrowUpRight
                  className={cn(
                    "size-6 shrink-0 transition-all sm:size-7 md:size-8 lg:size-10",
                    active
                      ? "scale-75 opacity-0"
                      : "text-neutral-300 opacity-100 group-hover:text-neutral-500",
                  )}
                  strokeWidth={1.5}
                />
              </a>
            </motion.li>
          );
        })}

        {/* Floating "View detail" video — desktop only. No local clipping: the
         * section itself clips (`overflow-x-hidden`) so the video can travel
         * the full distance from the true right edge of the screen and still
         * be seen sliding in, rather than just wiping in over its own small
         * thumbnail width. The settled video underneath never animates — it
         * only swaps (via `key`, forcing a clean reload) once the incoming
         * one finishes covering it. */}
        <div
          ref={thumbRef}
          className="absolute right-40 top-1/2 hidden h-40 w-64 -translate-y-1/2 xl:block"
        >
          {settledVideo && (
            <video
              key={settledIndex}
              className="absolute inset-0 size-full rounded-2xl border border-neutral-200 object-cover shadow-xl"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src={settledVideo} type="video/mp4" />
            </video>
          )}
          {isTransitioning && activeVideo && (
            <motion.video
              key={activeIndex}
              initial={{ x: enterX }}
              animate={{ x: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              onAnimationComplete={() => setSettledIndex(activeIndex)}
              className="absolute inset-0 size-full rounded-2xl border border-neutral-200 object-cover shadow-xl"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src={activeVideo} type="video/mp4" />
            </motion.video>
          )}
        </div>
      </motion.ul>
    </motion.section>
  );
}
