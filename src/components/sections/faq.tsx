"use client";

import { Minus, Plus } from "lucide-react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/messages/types";

/**
 * Reveal order: the left intro column animates in first, then the right
 * column's FAQ items cascade in one by one (by index) from the right.
 * Achieved via nested Framer Motion variants — the outer container staggers
 * its two direct children (left, right-list); the right-list's own variants
 * stagger ITS children (each FAQ item), so the cascade only starts once the
 * left column's reveal has begun.
 */
const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.25 } },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const list: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/**
 * HAVE SOME QUESTIONS? — intro block on the left, accordion on the right.
 * Uses native <details>/<summary> so it toggles without client JS; the +/−
 * icons swap via the `open` state.
 */
export function Faq({ content }: { content: Dictionary["faq"] }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      className="grid w-full gap-8 lg:px-20 md:px-15 px-5 py-30 sm:gap-10 sm:py-24 lg:gap-12 lg:grid-cols-2"
      initial={reduceMotion ? undefined : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      variants={reduceMotion ? undefined : container}
    >
      <motion.div
        variants={reduceMotion ? undefined : fadeInLeft}
        className="flex flex-col gap-6 sm:gap-8 lg:gap-10"
      >
        <SectionHeading>{content.heading}</SectionHeading>
        <div>
          <p className="max-w-sm text-headline-sm font-semibold uppercase tracking-wide text-neutral-900">
            {content.notFinding}
          </p>
          <p className="mt-4 max-w-lg text-headline-sm text-neutral-600">
            {content.notFindingBody}
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={reduceMotion ? undefined : list}
        className="flex flex-col gap-3"
      >
        {content.items.map((faq) => (
          <motion.details
            key={faq.question}
            variants={reduceMotion ? undefined : fadeInRight}
            className="group rounded-2xl bg-neutral-50 sm:p-6 p-4 open:bg-neutral-100"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="text-title-sm font-semibold text-neutral-900 sm:text-title-md md:text-title-lg lg:text-headline-sm">
                {faq.question}
              </span>
              <Plus className="size-6 shrink-0 text-neutral-500 group-open:hidden" />
              <Minus className="hidden size-6 shrink-0 text-neutral-500 group-open:block" />
            </summary>
            <p className="mt-4 max-w-xl text-body-regular-sm text-neutral-600 sm:text-body-regular-md md:text-body-regular-lg lg:text-title-lg">
              {faq.answer}
            </p>
          </motion.details>
        ))}
      </motion.div>
    </motion.section>
  );
}
