/**
 * Showcase block under the marquee: a single autoplaying showreel video plus
 * the "More Than Aesthetic" statement. The video is served from
 * `public/assets/videos/showcase.mp4` (Next serves static files from public/).
 */
export function Showcase() {
  return (
    <section className="mx-auto w-full max-w-340  px-10 py-16 sm:py-24">
      <video
        className="aspect-video w-full rounded-3xl bg-neutral-100 object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/assets/videos/showcase.mp4" type="video/mp4" />
      </video>
    </section>
  );
}
