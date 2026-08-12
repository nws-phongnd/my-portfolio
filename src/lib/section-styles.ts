/**
 * Shared responsive padding for full-width home-page sections. Centralized so
 * the wide/lg/md/mobile step-up (120 / 80 / 60 / 20px, and the `wide` tier's
 * `!` cascade workaround — see the `--breakpoint-wide` comment in
 * globals.css) is defined once instead of duplicated verbatim across every
 * section file. Compose with `cn()` alongside each section's own
 * layout/color classes. Sections that only need one axis (e.g. a footer with
 * its own vertical rhythm) compose their own `px-*`/`py-*` override alongside
 * this rather than a separate X/Y export.
 */
export const sectionPadding = "wide:p-30! lg:p-20 md:p-15 p-5 py-10";

export const subTitleLight =
  "md:mt-10 mt-5 text-label-sm--line-height md:text-label-md--line-height lg:text-label-lg--line-height tracking-wide font-semibold text-neutral-900";
export const descriptionLight =
  "md:mt-4 mt-2 text-label-sm--line-height md:text-label-md--line-height lg:text-label-lg--line-height tracking-wide text-neutral-600";

export const subTitleDark =
  "md:mt-10 mt-5 text-label-sm--line-height md:text-label-md--line-height lg:text-label-lg--line-height tracking-wide font-semibold text-white";
export const descriptionDark =
  "md:mt-4 mt-2 text-label-sm--line-height md:text-label-md--line-height lg:text-label-lg--line-height tracking-wide text-neutral-400";
