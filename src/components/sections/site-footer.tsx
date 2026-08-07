import { SectionHeading } from "@/components/ui/section-heading";
import { contact } from "@/data/home";

/**
 * Footer / LET'S TALK. Left: a full-height video panel (film-scroll.mp4).
 * Right: dark contact panel with email, phone, a newsletter input, office
 * addresses, and the copyright bar. The newsletter form is visual only
 * (no backend wired).
 */
export function SiteFooter() {
  return (
    <footer id="lets-talk" className="w-full">
      <div className="grid lg:grid-cols-[1fr_1.25fr]">
        {/* Video panel */}
        <video
          className="w-full object-cover lg:h-full"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/assets/videos/film-scroll.mp4" type="video/mp4" />
        </video>

        {/* Dark contact panel */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-neutral-1000 px-10 py-14 sm:px-12 sm:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute right-8 top-16 h-64 w-64 rounded-full bg-white/3 blur-2xl"
          />

          <div className="relative">
            <SectionHeading tone="dark">Let&apos;s Talk</SectionHeading>
            <div className="mt-6 flex flex-col gap-1 text-headline-sm text-neutral-300">
              <a href={`mailto:${contact.email}`} className="hover:text-white">
                {contact.email}
              </a>
              <a href={`tel:${contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                {contact.phone}
              </a>
            </div>

            {/* Newsletter (visual only) */}
            <form
              className="mt-10 flex items-center gap-2 rounded-full bg-white p-2"
              action="#"
            >
              <input
                type="email"
                placeholder="Your Email Address"
                aria-label="Your email address"
                className="min-w-0 flex-1 bg-transparent px-4 text-body-regular-md text-neutral-900 outline-none placeholder:text-neutral-500"
              />
              <button
                type="button"
                className="shrink-0 rounded-full bg-neutral-900  px-10 py-3 text-label-lg font-bold text-white transition-colors hover:bg-navy"
              >
                Get Notified
              </button>
            </form>

            <div className="mt-12 grid gap-8 sm:grid-cols-2">
              {contact.offices.map((office) => (
                <div key={office.label}>
                  <p className="border-b border-white/15 pb-2 text-label-md font-semibold uppercase tracking-wide text-white">
                    {office.label}
                  </p>
                  <p className="mt-3 text-body-emphasized-md font-semibold text-white">
                    {office.city}
                  </p>
                  <p className="mt-1 text-body-regular-md text-neutral-400">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
            <span className="flex items-center gap-1 text-title-md font-bold text-white">
              the
              <span className="flex size-5 items-center justify-center rounded bg-linear-to-br from-cobalt to-sky text-body-emphasized-sm">
                W
              </span>
              studio
            </span>
            <span className="text-label-md text-neutral-500">
              Copyright © 2024 The W Studio. All rights reserved.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
