"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";

import { LogoWhiteIcon } from "@/assets/icons/LogoWhiteIcon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

const container: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const officesList: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
};

/**
 * Footer / LET'S TALK. Left: a full-height video panel (film-scroll.mp4).
 * Right: dark contact panel with email, phone, a newsletter input, office
 * addresses, and the copyright bar. The newsletter form is visual only
 * (no backend wired).
 *
 * Reveals only the first time it's scrolled into view (`whileInView`, once):
 * the video panel and heading both slide from the left, the contact
 * links/newsletter block interleaves from the right, and the office cards
 * fade up in a stagger.
 */
export function SiteFooter({ content }: { content: Dictionary["footer"] }) {
  const reduceMotion = useReducedMotion();

  return (
    <footer id="lets-talk" className="w-full">
      <motion.div
        className="grid lg:grid-cols-[1fr_1.25fr]"
        initial={reduceMotion ? undefined : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.2 }}
        variants={reduceMotion ? undefined : container}
      >
        {/* Video panel */}
        <motion.video
          variants={reduceMotion ? undefined : fadeInLeft}
          className="lg:max-h-screen w-full object-cover lg:h-full max-h-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/assets/videos/film-scroll.mp4" type="video/mp4" />
        </motion.video>

        {/* Dark contact panel */}
        <div
          className={cn(
            "relative flex flex-col overflow-hidden bg-neutral-1000 py-5 md:py-10",
            sectionPadding,
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute right-8 top-16 h-64 w-64 rounded-full bg-white/3 blur-2xl"
          />

          <div className="relative flex flex-1 flex-col justify-center">
            <motion.div variants={reduceMotion ? undefined : fadeInLeft}>
              <SectionHeading tone="dark">{content.heading}</SectionHeading>
            </motion.div>

            <motion.div
              variants={reduceMotion ? undefined : fadeInRight}
              className="mt-4 flex flex-col gap-1 sm:text-headline-sm text-body-emphasized-lg text-neutral-400"
            >
              <a href={`mailto:${content.email}`} className="hover:text-white">
                {content.email}
              </a>
              <a
                href={`tel:${content.phone.replace(/\s/g, "")}`}
                className="hover:text-white"
              >
                {content.phone}
              </a>
            </motion.div>

            {/* Newsletter (visual only) */}
            <motion.form
              variants={reduceMotion ? undefined : fadeInLeft}
              className="mt-10 md:mt-16 flex flex-col gap-2 rounded-3xl bg-white p-2 sm:h-21.5 sm:flex-row sm:items-center sm:rounded-full sm:py-0 sm:px-2"
              action="#"
            >
              <input
                type="email"
                placeholder={content.newsletterPlaceholder}
                aria-label={content.newsletterPlaceholder}
                className="min-w-0 bg-transparent px-4 py-3 text-body-regular-md--line-height text-neutral-900 outline-none placeholder:text-neutral-600 sm:flex-1 sm:py-0"
              />
              <button
                type="button"
                className="shrink-0 rounded-full bg-neutral-900 px-10 h-17.5 text-body-regular-md--line-height font-bold text-white transition-colors hover:bg-navy"
              >
                {content.newsletterCta}
              </button>
            </motion.form>

            <motion.div
              variants={reduceMotion ? undefined : officesList}
              className="mt-10 md:mt-16 grid gap-8 sm:grid-cols-2"
            >
              {content.offices.map((office) => (
                <motion.div
                  key={office.label}
                  variants={reduceMotion ? undefined : fadeInUp}
                >
                  <p className="border-b border-white/15 pb-2 text-label-lg font-semibold uppercase tracking-wide text-white">
                    {office.label}
                  </p>
                  <p className="mt-3 text-body-regular-lg font-semibold text-neutral-200">
                    {office.city}
                  </p>
                  <p className="mt-1 text-body-regular-lg text-neutral-600">
                    {office.address}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <div className="relative mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <LogoWhiteIcon className="w-34.25 h-8.5" />

            <span className="text-label-sm text-neutral-500">
              {content.copyright.before}{" "}
              <span className="text-title-md font-bold text-white">
                The <span className="text-sky">W</span> Studio
              </span>{" "}
              {content.copyright.after}
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
