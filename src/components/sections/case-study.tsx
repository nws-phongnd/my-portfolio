import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/ui/section-heading";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { Tag } from "@/components/ui/tag";
import type { Dictionary } from "@/i18n/messages/types";
import { cn } from "@/lib/utils";
import { sectionPadding } from "@/lib/section-styles";

/**
 * OUR SPECIAL CASE STUDY — dark section with an intro block and a horizontally
 * scrollable row of case-study cards (image + title + description + tags).
 */
export function CaseStudy({ content }: { content: Dictionary["caseStudy"] }) {
  return (
    <section className={cn("bg-neutral-1000", sectionPadding)}>
      <div className="grid w-full gap-12 px-10 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
        <div className="flex flex-col gap-6">
          <SectionHeading tone="dark" arrow={false}>
            {content.heading}
          </SectionHeading>
          <p className="text-body-regular-lg text-neutral-400">
            {content.intro}
          </p>
          <span className="mt-2 inline-flex items-center gap-2 text-label-md font-medium uppercase tracking-[0.2em] text-neutral-400">
            {content.scroll} <ArrowRight className="size-4" />
          </span>
        </div>

        <div className="-mx-6 flex min-w-0 snap-x snap-mandatory gap-6 overflow-x-auto px-10 pb-4 lg:mx-0 lg:px-0">
          {content.items.map((study) => (
            <article
              key={study.title}
              className="w-[85vw] shrink-0 snap-start sm:w-110"
            >
              <MediaPlaceholder
                label="Case study"
                className="mb-5 aspect-4/3 rounded-2xl bg-neutral-800 **:text-neutral-500"
              />
              <h3 className="text-title-lg font-bold text-white">
                {study.title}
              </h3>
              <p className="mt-2 text-body-regular-md text-neutral-400">
                {study.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <Tag key={tag} tone="dark">
                    {tag}
                  </Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
