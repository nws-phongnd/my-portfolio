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
