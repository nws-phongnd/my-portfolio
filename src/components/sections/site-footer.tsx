import { LogoWhiteIcon } from "@/assets/icons/LogoWhiteIcon";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Dictionary } from "@/i18n/messages/types";

/**
 * Footer / LET'S TALK. Left: a full-height video panel (film-scroll.mp4).
 * Right: dark contact panel with email, phone, a newsletter input, office
 * addresses, and the copyright bar. The newsletter form is visual only
 * (no backend wired).
 */
export function SiteFooter({ content }: { content: Dictionary["footer"] }) {
  return (
    <footer id="lets-talk" className="w-full">
      <div className="grid lg:grid-cols-[1fr_1.25fr]">
        {/* Video panel */}
        <video
          className="lg:max-h-screen w-full object-cover lg:h-full max-h-none"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src="/assets/videos/film-scroll.mp4" type="video/mp4" />
        </video>

        {/* Dark contact panel */}
        <div className="relative flex flex-col overflow-hidden bg-neutral-1000 lg:px-20 md:px-15 px-5 py-5 md:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute right-8 top-16 h-64 w-64 rounded-full bg-white/3 blur-2xl"
          />

          <div className="relative flex flex-1 flex-col justify-center">
            <SectionHeading tone="dark">{content.heading}</SectionHeading>

            <div className="mt-4 flex flex-col gap-1 sm:text-headline-sm text-body-emphasized-lg text-neutral-400">
              <a href={`mailto:${content.email}`} className="hover:text-white">
                {content.email}
              </a>
              <a
                href={`tel:${content.phone.replace(/\s/g, "")}`}
                className="hover:text-white"
              >
                {content.phone}
              </a>
            </div>

            {/* Newsletter (visual only) */}
            <form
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
            </form>

            <div className="mt-10 md:mt-16 grid gap-8 sm:grid-cols-2">
              {content.offices.map((office) => (
                <div key={office.label}>
                  <p className="border-b border-white/15 pb-2 text-label-lg font-semibold uppercase tracking-wide text-white">
                    {office.label}
                  </p>
                  <p className="mt-3 text-body-regular-lg font-semibold text-neutral-200">
                    {office.city}
                  </p>
                  <p className="mt-1 text-body-regular-lg text-neutral-600">
                    {office.address}
                  </p>
                </div>
              ))}
            </div>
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
      </div>
    </footer>
  );
}
