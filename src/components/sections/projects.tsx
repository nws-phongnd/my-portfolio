import { ArrowUpRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { projectLayout, type ProjectAspect } from "@/data/home";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <SectionHeading>{content.heading}</SectionHeading>
        <p className="max-w-sm text-body-regular-lg text-neutral-500">
          {content.intro}
        </p>
      </div>

      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {firstRow.map((project, i) => (
          <ProjectItem key={i} project={project} />
        ))}
      </div>

      {/* Wide feature */}
      <div className="mt-12">
        <div className="grid gap-6 sm:grid-cols-2">
          <MediaPlaceholder
            label="App carousel"
            className="aspect-4/3 rounded-3xl bg-neutral-100"
          />
          <MediaPlaceholder
            label="App mockup"
            className="aspect-4/3 rounded-3xl bg-neutral-100"
          />
        </div>
        <h3 className="mt-6 text-title-lg font-bold text-neutral-900">
          {content.feature.title}
        </h3>
        <p className="mt-1 text-body-regular-md text-neutral-500">
          {content.feature.subtitle}
        </p>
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
