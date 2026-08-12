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

export interface ServiceItemState {
  /** Whether this row is highlighted before any hover interaction. */
  default: boolean;
  /** Video shown in the floating "View detail" thumbnail when this row is
   *  active. All three rows share one file for now — give each its own
   *  footage here once it exists; nothing else needs to change. */
  video: string;
}

/** Per-row state for the service list — aligned with `dictionary.service.items`. */
export const serviceState: ServiceItemState[] = [
  { default: false, video: "/assets/videos/mobile-app-development.mp4" },
  { default: true, video: "/assets/videos/mobile-app-development.mp4" },
  { default: false, video: "/assets/videos/mobile-app-development.mp4" },
];

/** Video shown for each case-study card — aligned with `dictionary.caseStudy.items`. */
export const caseStudyVideos: string[] = [
  "/assets/videos/case-study-1.mp4",
  "/assets/videos/case-study-2.mp4",
  "/assets/videos/case-study-3.mp4",
  "/assets/videos/case-study-4.mp4",
];
