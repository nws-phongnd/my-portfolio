/**
 * Non-translatable structural data for the home page's "Project" section —
 * see `../home/index.ts` for how this fits with the other home sections'
 * data files.
 */

/** Video for the main feature block below the heading/intro row. */
export const projectMainVideo = "/assets/videos/project-main-first.mp4";

/** Videos for the horizontal sub-gallery scroll strip. */
export const projectSubVideos: string[] = [
  "/assets/videos/project-sub-first-1.mp4",
  "/assets/videos/project-sub-first-2.mp4",
  "/assets/videos/project-sub-first-3.mp4",
  "/assets/videos/project-sub-first-4.mp4",
  "/assets/videos/project-sub-first-5.mp4",
  "/assets/videos/project-sub-first-6.mp4",
  "/assets/videos/project-sub-first-7.mp4",
  "/assets/videos/project-sub-first-8.mp4",
];

/**
 * Manual translate3d([x, y, z] in px) per sub-gallery card, keyed by its
 * index in `projectSubVideos`. Fill in by hand; any index left out falls
 * back to [0, 0, 0] (no offset) at render.
 */
export const projectSubPositions: Record<number, [number, number, number]> = {
  0: [0, 0, 0],
  1: [0, 30, 0],
  2: [0, 60, 0],
  3: [0, 10, 0],
  4: [0, 50, 0],
  5: [0, 20, 0],
  6: [0, 50, 0],
  7: [0, 80, 0],
};
