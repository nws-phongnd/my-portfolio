/**
 * Non-translatable structural data for the home page: styling and layout that
 * must NOT be duplicated per language. The rendered *text* lives in the locale
 * dictionaries (`src/i18n/messages/*`); these arrays are zipped with the
 * matching dictionary arrays BY INDEX at render, so keep their order and length
 * in sync with the corresponding `dictionary.<section>.items`.
 */

export type ProjectAspect = "tall" | "short" | "square";

export interface ProjectLayout {
  /** Tailwind bg utility for the media placeholder, echoing the design. */
  mediaClassName: string;
  /** Relative box height, so the grid keeps the design's varied rhythm. */
  aspect: ProjectAspect;
}

/** Layout for each project card — aligned with `dictionary.projects.items`. */
export const projectLayout: ProjectLayout[] = [
  { mediaClassName: "bg-[#dcf94b]", aspect: "tall" },
  {
    mediaClassName: "bg-gradient-to-br from-neutral-100 via-sky/30 to-cobalt/20",
    aspect: "short",
  },
  { mediaClassName: "bg-neutral-200", aspect: "square" },
  { mediaClassName: "bg-neutral-100", aspect: "square" },
  { mediaClassName: "bg-neutral-100", aspect: "square" },
  { mediaClassName: "bg-neutral-100", aspect: "square" },
];

/** Which service row is highlighted — aligned with `dictionary.service.items`. */
export const serviceState: { active: boolean }[] = [
  { active: false },
  { active: true },
  { active: false },
];
