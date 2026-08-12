"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary, FaqText } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

/**
 * Reveal order: the left intro column animates in first, then the right
 * column's FAQ items cascade in one by one (by index) from the right.
 * Achieved via nested Framer Motion variants — the outer container staggers
 * its two direct children (left, right-list); the right-list's own variants
 * stagger ITS children (each FAQ item), so the cascade only starts once the
 * left column's reveal has begun.
 *
 * Within the left column, the heading/notFinding/notFindingBody lines
 * themselves interleave left/right/left (`fadeInLeft`/`fadeInRight`/
 * `fadeInLeft`) via their own nested `introStagger` container, rather than
 * moving in together as one block.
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

const introStagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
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
      className={cn(
        "grid w-full gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12",
        sectionPadding,
      )}
      initial={reduceMotion ? undefined : "hidden"}
      whileInView={reduceMotion ? undefined : "visible"}
      viewport={{ once: true, amount: 0.3 }}
      variants={reduceMotion ? undefined : container}
    >
      <motion.div
        variants={reduceMotion ? undefined : introStagger}
        className="flex flex-col"
      >
        <motion.div variants={reduceMotion ? undefined : fadeInLeft}>
          <SectionHeading>{content.heading}</SectionHeading>
        </motion.div>
        <div>
          <motion.p
            variants={reduceMotion ? undefined : fadeInRight}
            className="md:mt-10 mt-5 text-label-sm--line-height: md:text-label-lg--line-height tracking-wide font-semibold text-neutral-900"
          >
            {content.notFinding}
          </motion.p>
          <motion.p
            variants={reduceMotion ? undefined : fadeInLeft}
            className="md:mt-4 mt-2 text-label-sm--line-height: md:text-label-lg--line-height tracking-wide text-neutral-600"
          >
            {content.notFindingBody}
          </motion.p>
        </div>
      </motion.div>

      <motion.div
        variants={reduceMotion ? undefined : list}
        className="flex flex-col gap-3"
      >
        {content.items.map((faq) => (
          <FaqItem
            key={faq.question}
            faq={faq}
            variants={reduceMotion ? undefined : fadeInRight}
          />
        ))}
      </motion.div>
    </motion.section>
  );
}

/**
 * A single accordion row. Built on a plain button + animated height (not
 * native `<details>`) so the open/close transition can be smoothly animated —
 * `<details>`'s native `open` toggle hides its content with `display: none`
 * instantly, which would cut off any closing animation on the answer.
 */
function FaqItem({ faq, variants }: { faq: FaqText; variants?: Variants }) {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={variants}
      className={cn(
        "rounded-2xl bg-neutral-50 p-4 transition-colors sm:p-6",
        isOpen && "bg-neutral-100",
      )}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
      >
        <span className="text-title-sm font-semibold text-neutral-900 sm:text-title-md md:text-title-lg lg:text-headline-sm">
          {faq.question}
        </span>
        {isOpen ? (
          <Minus className="size-6 shrink-0 text-neutral-500" />
        ) : (
          <Plus className="size-6 shrink-0 text-neutral-500" />
        )}
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            animate={reduceMotion ? undefined : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="mt-4 max-w-xl text-body-regular-sm text-neutral-600 sm:text-body-regular-md md:text-body-regular-lg lg:text-title-lg">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
