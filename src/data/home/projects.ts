/**
 * Non-translatable structural data for the home page's "Project" section —
 * see `../home/index.ts` for how this fits with the other home sections'
 * data files. The rendered *text* lives in `dictionary.projects.items`; this
 * array is zipped with it BY INDEX at render, so keep their order/length in
 * sync.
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

/** Videos for the wide "Exclusive Fan Club App" feature carousel. */
export const exclusiveFeatureVideos: string[] = [
  "/assets/videos/exclusive-1.mp4",
  "/assets/videos/exclusive-2.mp4",
  "/assets/videos/exclusive-3.mp4",
  "/assets/videos/exclusive-4.mp4",
];
