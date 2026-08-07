import { SectionHeading } from "@/components/ui/section-heading";
import { MediaPlaceholder } from "@/components/ui/media-placeholder";
import { features } from "@/data/home";

/**
 * WHAT WILL YOU GET — dark section. Intro block, then a stack of feature
 * cards. Each card splits into a dark text half (title + copy + big index
 * number) and an image half (MediaPlaceholder).
 */
export function WhatYouGet() {
  return (
    <section className="relative overflow-hidden bg-neutral-1000 py-16 sm:py-24">
      {/* decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[-10%] top-24 h-80 w-80 rounded-full bg-neutral-800/60 blur-3xl"
      />

      <div className="mx-auto w-full max-w-340 px-6">
        <SectionHeading tone="dark">What Will You Get</SectionHeading>

        <p className="mt-8 text-body-emphasized-lg font-semibold uppercase tracking-wide text-white">
          When using our UI/UX development service?
        </p>
        <p className="mt-4 max-w-4xl text-headline-sm text-neutral-400">
          The W studio is recognized for serving modern business needs and
          delivering the best-in-class solutions at a competitive cost across
          the globe. Here&apos;s why we can be the best choice when it comes to
          building websites & apps:
        </p>

        <div className="mt-14 flex flex-col gap-6">
          {features.map((feature) => (
            <article
              key={feature.index}
              className="grid overflow-hidden rounded-3xl border border-white/10 bg-neutral-900 lg:grid-cols-2"
            >
              <div className="flex flex-col justify-between gap-10 p-8 sm:p-10">
                <div className="flex flex-col gap-4">
                  <h3 className="text-headline-sm font-bold text-white">
                    {feature.title}
                  </h3>
                  <p className="max-w-md text-body-regular-md text-neutral-400">
                    {feature.description}
                  </p>
                </div>
                <span className="text-display-md font-bold text-white/15">
                  {feature.index}
                </span>
              </div>
              <MediaPlaceholder
                label="Feature preview"
                className="min-h-65 rounded-none bg-[#f4efe8] lg:min-h-full"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
