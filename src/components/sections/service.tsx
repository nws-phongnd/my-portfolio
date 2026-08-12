"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { descriptionLight, sectionPadding } from "@/lib/section-styles";

const HOVER_IMAGE = "/assets/images/mobile-app.jpg";
// Half the floating preview's own size (w-64 h-40), so the cursor lands at
// its center rather than its top-left corner.
const HALF_WIDTH = 128;
const HALF_HEIGHT = 80;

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
 *
 * No row is highlighted by default — hovering one highlights it (and hides
 * its arrow) and reveals a preview image that follows the actual mouse
 * cursor (`position: fixed`, spring-smoothed), rather than a fixed floating
 * box. Nothing is shown until the first hover.
 */
export function Service({ content }: { content: Dictionary["service"] }) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent) => {
    mouseX.set(e.clientX - HALF_WIDTH);
    mouseY.set(e.clientY - HALF_HEIGHT);
  };

  return (
    <motion.section
      className={cn("w-full", sectionPadding)}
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
        onMouseMove={handleMouseMove}
        className="relative mt-10 border-t border-neutral-200"
      >
        {content.items.map((title, i) => {
          const active = i === hoveredIndex;
          return (
            <motion.li
              variants={reduceMotion ? undefined : fadeInUp}
              key={title}
            >
              <a
                href="#"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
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
      </motion.ul>

      {/* Preview image — follows the actual mouse cursor (fixed to the
       * viewport, not the list), only visible while hovering a row. */}
      <motion.img
        src={HOVER_IMAGE}
        alt=""
        aria-hidden
        style={{ x: springX, y: springY }}
        animate={{
          opacity: hoveredIndex !== null ? 1 : 0,
          scale: hoveredIndex !== null ? 1 : 0.85,
        }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        className="pointer-events-none fixed left-0 top-0 z-50 hidden h-40 w-64 rounded-2xl border border-neutral-200 object-cover shadow-xl xl:block"
      />
    </motion.section>
  );
}
