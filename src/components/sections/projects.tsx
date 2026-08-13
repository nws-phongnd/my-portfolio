"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import {
  projectMainVideo,
  projectSubPositions,
  projectSubVideos,
} from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import {
  descriptionLight,
  sectionPadding,
  subTitleLight,
} from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const headerStagger: Variants = {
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

export function Projects({ content }: { content: Dictionary["projects"] }) {
  const reduceMotion = useReducedMotion();

  return (
    <section className={cn("w-full", sectionPadding)}>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <SectionHeading className="md:w-1/2">{content.heading}</SectionHeading>
        <p className={cn(descriptionLight, "mt-5 md:mt-0 md:w-1/2")}>
          {content.intro}
        </p>
      </div>

      <motion.div
        className="grid pt-5 md:pt-10 lg:pt-20"
        initial={reduceMotion ? undefined : "hidden"}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.3 }}
        variants={reduceMotion ? undefined : headerStagger}
      >
        <motion.div variants={reduceMotion ? undefined : fadeInLeft}>
          <video
            className="aspect-4/3 w-full max-h-180 rounded-xl bg-neutral-100 object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={projectMainVideo} type="video/mp4" />
          </video>
        </motion.div>

        <motion.div variants={reduceMotion ? undefined : fadeInRight}>
          <p className={`${subTitleLight} md:mt-8! mt-4!`}>
            {content.feature.subtitle}
          </p>
          <p className={`${descriptionLight} md:mt-3! mt-1.5!`}>
            {content.feature.intro}
          </p>
        </motion.div>
      </motion.div>

      <ProjectSubGallery
        videos={projectSubVideos}
        subtitle={content.subItem.subtitle}
        intro={content.subItem.intro}
      />
    </section>
  );
}

/**
 * Horizontal scroll-jack strip for the sub-gallery cards — same pinned
 * sticky + scroll-driven `x` technique as `case-study.tsx`: the section pins
 * for `maxTranslate` extra scroll distance, and the card track translates
 * left by that same amount over the pin. The entrance fade-up lives on the
 * same moving track as the scroll-linked `x`, safe to combine since they
 * target different transform channels.
 */
function ProjectSubGallery({
  videos,
  subtitle,
  intro,
}: {
  videos: string[];
  subtitle: string;
  intro: string;
}) {
  const reduceMotion = useReducedMotion();

  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const movingRef = useRef<HTMLDivElement>(null);
  const [maxTranslate, setMaxTranslate] = useState(0);

  useEffect(() => {
    const viewportEl = viewportRef.current;
    const movingEl = movingRef.current;
    if (!viewportEl || !movingEl) return;

    const measure = () => {
      setMaxTranslate(
        Math.max(0, movingEl.scrollWidth - viewportEl.clientWidth),
      );
    };
    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(viewportEl);
    observer.observe(movingEl);
    return () => observer.disconnect();
  }, [videos.length]);

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.5,
  });
  const x = useTransform(smoothProgress, [0, 1], [0, -maxTranslate]);

  return (
    <div
      ref={pinRef}
      className="relative"
      style={{ height: `calc(100vh + ${maxTranslate}px)` }}
    >
      <div
        ref={viewportRef}
        className="sticky top-0 flex h-screen items-center overflow-hidden"
      >
        <motion.div
          ref={movingRef}
          initial={reduceMotion ? undefined : { opacity: 0, y: 32 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          style={{ x, willChange: "transform" }}
          className="flex gap-10"
        >
          {videos.map((src, i) => {
            const [x, y, z] = projectSubPositions[i] ?? [0, 0, 0];

            return (
              <article
                key={i}
                className="w-[95vw] shrink-0 sm:w-120"
                style={{ transform: `translate3d(${x}px, ${y}px, ${z}px)` }}
              >
                <video
                  className="aspect-480/555 w-full rounded-2xl bg-neutral-100 object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                >
                  <source src={src} type="video/mp4" />
                </video>
                <p className={`${subTitleLight} md:mt-8! mt-4`}>{subtitle}</p>
                <p className={`${descriptionLight} md:mt-3! mt-1.5!`}>
                  {intro}
                </p>
              </article>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
