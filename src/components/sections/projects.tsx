"use client";

import { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

import { SectionHeading } from "@/components/ui/section-heading";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import {
  exclusiveFeatureVideos,
  projectLayout,
  type ProjectAspect,
} from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { descriptionLight, sectionPadding } from "@/lib/section-styles";

const ASPECT: Record<ProjectAspect, string> = {
  tall: "aspect-4/5",
  short: "aspect-4/3",
  square: "aspect-square",
};

interface ProjectCard {
  title: string;
  subtitle: string;
  mediaClassName: string;
  aspect: ProjectAspect;
}

/**
 * PROJECT section: heading + note, a grid of project cards, a wide
 * "Exclusive Fan Club App" feature, and an "Explore All Work" link. Each card
 * image is a MediaPlaceholder keeping the design's background color, with the
 * corner arrow button rendered as real UI on top.
 */
export function Projects({ content }: { content: Dictionary["projects"] }) {
  // Zip each card's layout (structural) with its text (translatable) by index.
  const cards: ProjectCard[] = projectLayout.map((layout, i) => ({
    ...layout,
    title: content.items[i]?.title ?? "",
    subtitle: content.items[i]?.subtitle ?? "",
  }));
  const firstRow = cards.slice(0, 3);
  const secondRow = cards.slice(3);

  return (
    <section className={cn("w-full", sectionPadding)}>
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <SectionHeading className="md:w-1/2">{content.heading}</SectionHeading>
        <p className={cn(descriptionLight, "mt-5 md:mt-0 md:w-1/2")}>
          {content.intro}
        </p>
      </div>

      {/* Wide feature */}
      <div className="mt-12">
        <ExclusiveFeatureCarousel videos={exclusiveFeatureVideos} />
        <h3 className="mt-6 text-title-lg font-bold text-neutral-900">
          {content.feature.title}
        </h3>
        <p className="mt-1 text-body-regular-md text-neutral-500">
          {content.feature.subtitle}
        </p>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {firstRow.map((project, i) => (
          <ProjectItem key={i} project={project} />
        ))}
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {secondRow.map((project, i) => (
          <ProjectItem key={i} project={project} />
        ))}
      </div>

      <div className="mt-16 flex justify-center">
        <a
          href="#"
          className="inline-flex items-center gap-2 border-b border-neutral-900 pb-1 text-title-md font-bold text-neutral-900 transition-colors hover:text-cobalt hover:border-cobalt"
        >
          {content.exploreAll}
          <ArrowUpRight className="size-5" />
        </a>
      </div>
    </section>
  );
}

/**
 * Video carousel for the wide "Exclusive Fan Club App" feature — a
 * `current/total` counter pinned top-center of the video, prev/next buttons
 * below it (not overlaid on the video). One video plays at a time;
 * switching swaps the `<video>`'s `src` (via `key`, forcing a clean reload)
 * rather than layering multiple videos.
 */
function ExclusiveFeatureCarousel({ videos }: { videos: string[] }) {
  const [index, setIndex] = useState(0);
  const total = videos.length;

  const goTo = (next: number) => setIndex((next + total) % total);

  return (
    <div className="flex items-center justify-center gap-4 md:gap-6">
      <button
        type="button"
        aria-label="Next video"
        onClick={() => goTo(index + 1)}
        className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full border border-gray-400 text-gray-600 transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <ChevronLeft className="size-5" />
      </button>

      <div className="relative aspect-video min-w-0 flex-1 overflow-hidden rounded-3xl bg-neutral-900">
        <AnimatePresence initial={false}>
          <motion.video
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute inset-0 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src={videos[index]} type="video/mp4" />
          </motion.video>
        </AnimatePresence>

        <span className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-label-sm font-medium text-white">
          {index + 1}/{total}
        </span>
      </div>

      <button
        type="button"
        aria-label="Next video"
        onClick={() => goTo(index + 1)}
        className="grid h-12 w-12 shrink-0 cursor-pointer place-items-center rounded-full border border-gray-400 text-gray-600 transition-colors duration-300 hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
}

function ProjectItem({ project }: { project: ProjectCard }) {
  return (
    <article className="flex min-w-0 flex-col">
      <MediaPlaceholder
        label="Project"
        className={cn(
          "rounded-3xl **:text-neutral-500/70",
          ASPECT[project.aspect],
          project.mediaClassName,
        )}
      >
        <span className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-white text-neutral-900 shadow-sm">
          <ArrowUpRight className="size-5" />
        </span>
      </MediaPlaceholder>
      <h3 className="mt-5 text-title-lg font-bold text-neutral-900">
        {project.title}
      </h3>
      <p className="mt-1 text-body-regular-md text-neutral-500">
        {project.subtitle}
      </p>
    </article>
  );
}
