"use client";

import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

/**
 * Showcase block under the marquee: a single autoplaying showreel video plus
 * the "More Than Aesthetic" statement. The video is served from
 * `public/assets/videos/showcase.mp4` (Next serves static files from public/).
 * No title/intro here — just the one visual, so it fades/slides up into view
 * the first time it's scrolled to (`whileInView`, once), same treatment as a
 * "content item" elsewhere on the page.
 */
export function Showcase() {
  const reduceMotion = useReducedMotion();

  return (
    <section className={cn("", `${sectionPadding} wide:py-0!`)}>
      <motion.video
        className="aspect-video w-full rounded-3xl bg-neutral-100 object-cover"
        initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/assets/videos/showcase.mp4" type="video/mp4" />
      </motion.video>
    </section>
  );
}
