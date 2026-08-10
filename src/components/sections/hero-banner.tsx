import { LogoIcon } from "@/assets/icons/LogoIcon";
import { ArrowUpRight } from "lucide-react";

import type { Dictionary } from "@/i18n/messages/types";

/**
 * Home hero — Figma "NWS_Internal_Portfolio-Website", node 2256:12173 ("Banner").
 *
 * The headline's inline decorative graphics (green arrow chip, dark toggle with
 * a chat bubble, yellow dot, outline pill, blue play shape, the little blob
 * face on the "o", the weaving dashed line and sparkle stars) are custom
 * illustration assets in Figma — here they're APPROXIMATED with CSS shapes.
 * Exact text is faithful (nav, headline words, tagline, SCROLL). Decorative
 * accents are hidden below `sm` to keep the mobile headline clean.
 */

export function HeroBanner({ content }: { content: Dictionary["hero"] }) {
  return (
    <section className="relative isolate flex min-h-dvh flex-col overflow-hidden bg-linear-to-b from-sky/25 via-white to-white">
      <Sparkles />

      {/* Floating header pill */}
      <div className="relative z-10 px-4 pt-4 sm:px-6 sm:pt-6">
        <header className="mx-auto flex w-full max-w-340 items-center justify-between rounded-full bg-white/70 px-5 py-3 shadow-sm backdrop-blur-md sm:px-6">
          <LogoIcon className="h-8 w-auto sm:h-9" aria-label="the studio" />
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 md:flex"
          >
            {content.nav.map((label) => (
              <a
                key={label}
                href="#"
                className="text-label-lg--line-height font-medium text-neutral-900 transition-colors hover:text-cobalt"
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#lets-talk"
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 py-2 pl-5 pr-2 text-label-md font-medium text-white transition-colors hover:bg-navy sm:text-label-lg"
          >
            {content.contactCta}
            <span className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-900">
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </header>
      </div>

      {/* Headline */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-8 px-10 py-16 text-center">
        <h1
          className="flex flex-col items-center gap-2 font-bold leading-[0.95] tracking-tight text-neutral-900 sm:gap-4"
          style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}
        >
          <span className="flex items-center gap-4 sm:gap-6">
            Explore
            <span aria-hidden className="hidden items-center gap-3 sm:flex">
              <Chip className="bg-[#7ee787] text-neutral-900">
                <ArrowUpRight className="size-[0.5em]" />
              </Chip>
              <Toggle />
            </span>
          </span>

          <span className="flex items-center gap-4 sm:gap-6">
            <span
              aria-hidden
              className="hidden size-[0.9em] items-center justify-center rounded-full bg-[#ffcf4a] sm:flex"
            >
              <span className="size-[0.18em] rounded-full bg-status-red-primary" />
            </span>
            newwave
          </span>

          <span className="flex items-baseline gap-3">
            <span
              aria-hidden
              className="hidden size-[0.7em] translate-y-[0.1em] rounded-full bg-linear-to-br from-cobalt to-sky sm:inline-block"
            />
            studi
            <span
              aria-hidden
              className="inline-block size-[0.72em] translate-y-[0.06em] rounded-full bg-linear-to-br from-sky to-cobalt"
            />
          </span>
        </h1>

        <p className="max-w-2xl text-headline-sm text-neutral-700">
          {content.tagline}
        </p>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-10 text-neutral-500">
        <span className="text-label-sm font-medium uppercase tracking-[0.25em]">
          {content.scroll}
        </span>
        <span aria-hidden className="h-14 w-px bg-neutral-300" />
      </div>
    </section>
  );
}

function Chip({
  children,
  className,
}: {
  children: React.ReactNode;
  className: string;
}) {
  return (
    <span
      className={`flex size-[1em] items-center justify-center rounded-full ${className}`}
    >
      {children}
    </span>
  );
}

function Toggle() {
  return (
    <span className="flex h-[0.7em] w-[1.4em] items-center rounded-full bg-navy p-[0.08em]">
      <span className="ml-auto flex size-[0.54em] items-center justify-center rounded-full bg-white">
        <span className="size-[0.28em] rounded-full bg-linear-to-br from-[#ffcf4a] to-status-red-primary" />
      </span>
    </span>
  );
}

const SPARKLE_POSITIONS: {
  style: React.CSSProperties;
  color: string;
}[] = [
  { style: { top: "22%", left: "12%" }, color: "text-[#7ee787]" },
  { style: { top: "62%", left: "8%" }, color: "text-sky" },
  { style: { top: "70%", right: "14%" }, color: "text-[#ffcf4a]" },
  { style: { top: "26%", right: "10%" }, color: "text-cobalt" },
];

function Sparkles() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      {SPARKLE_POSITIONS.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`absolute hidden size-5 sm:block ${s.color}`}
          style={{ position: "absolute", ...s.style }}
          fill="currentColor"
        >
          <path d="M12 0c.6 6 5.4 10.8 12 12-6.6 1.2-11.4 6-12 12-.6-6-5.4-10.8-12-12C6.6 10.8 11.4 6 12 0Z" />
        </svg>
      ))}
    </div>
  );
}
