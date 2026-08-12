/**
 * Non-translatable structural data for the home page: styling and layout
 * that must NOT be duplicated per language. The rendered *text* lives in the
 * locale dictionaries (`src/i18n/messages/*`); each section's array here is
 * zipped with its matching dictionary array BY INDEX at render, so keep
 * their order and length in sync.
 *
 * Split one file per section (rather than one flat `home.ts`) so each
 * section's structural data is easy to find and change in isolation.
 * Re-exported here so existing imports (`@/data/home`) keep working
 * unchanged — add a new section's data as its own file and re-export it
 * below, don't grow this index file itself.
 */

export * from "./projects";
export * from "./case-study";
