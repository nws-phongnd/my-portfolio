"use client";

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useTransform,
  animate,
  type Transition,
  type MotionValue,
} from "motion/react";
import { useEffect, useState } from "react";

/**
 * First-load intro splash, built from the Figma "PORTFOLIO" intro frames
 * (file D1wH3pnZN1jmCTXVLhxGEv) plus a poetic.com-style panel reveal:
 *   1. Frame 1 (2298:6735): dark navy screen, a warm/gold toggle knob at the
 *      LEFT of the word "PORTFOLIO".
 *   2. Frame 2 (2298:6885): background washes to blue and the knob slides to
 *      the RIGHT, recolored sky-blue and shrunk (knob "runs left → right").
 *   3. Frame 3 (2376:5930): the backdrop darkens, then a band of five 100px
 *      colour bars sweeps left → right; the home page is revealed in its wake
 *      (the bars "drag" the main screen in from the left).
 *
 * Each bar starts at rest (BAR_WIDTH), grows to its OWN peak (BAR_PEAKS,
 * bar-1..bar-5 = index 0..4) by the midpoint of the sweep, then eases back
 * to rest by the end — see `widthForProgress`. All five bars share the same
 * 0→1 timeline, so they swell and settle in lockstep as the band crosses
 * the screen, rather than each having its own independent clock.
 *
 * Implementation: one shared `progress` motion value (0→1, imperatively
 * animated) drives BOTH the cover's x position and every bar's width via
 * `useTransform`, so position and width are always derived from the exact
 * same instant — no separate timers to keep in sync, and no risk of drift.
 * The cover's x is read live off `window.innerWidth` inside the transform
 * callback (not stored in React state — avoids a render, and the callback
 * only ever runs client-side once `progress` starts animating).
 *
 * Plays on every page load (no storage gate, per product decision). The knob,
 * pill housing, washes and colour bars are all CSS — same decorative-shape
 * vocabulary as hero-banner.tsx — not exported Figma assets.
 *
 * Honors `prefers-reduced-motion`: every transition collapses to duration 0,
 * so `progress` jumps to 1 immediately and `done` is set on the same tick —
 * no scroll lock lingers, no setState-in-effect, initial render still
 * matches SSR so there is no hydration mismatch.
 */

const WORD_SIZE = "clamp(2.5rem, 10vw, 7.5rem)";

// Frame 3 reveal bars, left (trailing, furthest from the cover) → right
// (leading, adjacent to the cover), 100px each at rest.
const BARS = ["#012A9C", "#0F3EBF", "#0244D4", "#1B51E6", "#1B74EF"];
const BAR_WIDTH = 100;
// Peak width each bar grows to at the midpoint of the sweep (bar-1..bar-5,
// index 0..4) — the trailing bars swell the most, tapering down toward the
// leading bar closest to the cover.
const BAR_PEAKS = [500, 1200, 600, 300, 200];
// The cover only needs to travel 100% of its own (viewport) width for its
// OWN trailing edge to reach the right side. But the bars ride further left,
// off the cover's trailing edge, so BARS[0] (the one furthest from the
// cover, and the last thing on screen) needs a full extra bar-width of
// overshoot — not (length - 1) — so it fully clears the viewport and gets
// clipped by `overflow-hidden` just like the other four bars, instead of
// stopping exactly flush with the edge and then popping out on unmount.
const OVERSHOOT = BARS.length * BAR_WIDTH;

function viewportWidth() {
  return typeof window !== "undefined" ? window.innerWidth : 1440;
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

/** Bar width for a given sweep `progress` (0–1) and this bar's index: rises
 *  from BAR_WIDTH to this bar's own peak (BAR_PEAKS[index]) by progress 0.5,
 *  then eases back down to BAR_WIDTH by progress 1 — every bar returns to
 *  rest exactly at the end, regardless of its peak, so nothing is ever
 *  caught still-swollen when the overlay unmounts. */
function widthForProgress(progress: number, index: number) {
  const peak = BAR_PEAKS[index];
  if (progress <= 0.5) return lerp(BAR_WIDTH, peak, progress / 0.5);
  return lerp(peak, BAR_WIDTH, (progress - 0.5) / 0.5);
}

function PulseBar({
  color,
  index,
  progress,
}: {
  color: string;
  index: number;
  progress: MotionValue<number>;
}) {
  const width = useTransform(progress, (p) => widthForProgress(p, index));
  return <motion.div className="h-full" style={{ background: color, width }} />;
}

export function PortfolioIntro() {
  const reduceMotion = useReducedMotion();
  const [done, setDone] = useState(false);

  // Drives the cover's x position and every bar's width from one shared
  // clock (see widthForProgress / the coverX transform below).
  const progress = useMotionValue(0);
  const coverX = useTransform(
    progress,
    (p) => p * (viewportWidth() + OVERSHOOT),
  );

  useEffect(() => {
    // Starts just after `darken`/`wordOut` (delay 0.8, right as `run` ends)
    // so the backdrop is already dimming and the wordmark already fading
    // before the cover visibly starts moving — see the timeline note above
    // `darken` below.
    const transition: Transition = reduceMotion
      ? { duration: 0 }
      : { duration: 0.8, delay: 0.9, ease: [0.1, 0, 0.2, 0.8] };
    const controls = animate(progress, 1, transition);
    controls.then(() => setDone(true));
    return () => controls.stop();
  }, [reduceMotion, progress]);

  // Lock body scroll while the splash covers the viewport.
  useEffect(() => {
    if (done) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [done]);

  if (done) return null;

  const t = (value: Transition): Transition =>
    reduceMotion ? { duration: 0 } : value;
  const bezier = (b: [number, number, number, number]) => b;

  // knob run + blue wash (Frame 1 → 2)
  const run = t({
    duration: 0.7,
    delay: 0.1,
    ease: bezier([0.65, 0, 0.35, 1]),
  });
  const wash = t({ duration: 0.8, delay: 0.1, ease: "easeInOut" });
  // Frame 3 timeline: backdrop darkens and the wordmark fades together at
  // 0.8s (right as the knob's `run` finishes, so there's no dead pause),
  // then the bars start sweeping 0.1s later (see `progress`'s own transition
  // above) once that transition is already visibly underway.
  const darken = t({ duration: 0.4, delay: 0.8, ease: "easeInOut" });
  const wordOut = t({ duration: 0.3, delay: 0.8, ease: "easeIn" });

  return (
    <div className="fixed inset-0 z-100 overflow-hidden">
      {/* Full-viewport cover: holds the wordmark, then slides fully right to
          reveal the home page. x is driven by the shared `progress` value
          (see coverX) so it stays in perfect sync with the bars' widths. */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center bg-neutral-1000"
        style={{ x: coverX }}
      >
        {/* colour bars, riding immediately to the left of the cover. Each
            bar's width comes from the shared sweep progress (PulseBar). */}
        <div aria-hidden className="absolute top-0 right-full flex h-full">
          {BARS.map((color, index) => (
            <PulseBar key={color} color={color} index={index} progress={progress} />
          ))}
        </div>

        {/* Frame 2 blue wash */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #022099 0%, #002280 100%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={wash}
        />
        {/* Frame 3 darkened backdrop */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: "linear-gradient(180deg, #02061a 0%, #01040f 100%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={darken}
        />
        {/* radial glow behind the wordmark */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 size-[120vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(1,23,70,0.9) 0%, rgba(1,18,70,0) 70%)",
          }}
        />

        {/* wordmark with the sliding toggle knob, fades out before the sweep */}
        <motion.div
          className="relative px-5"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={wordOut}
        >
          <span
            className="font-black uppercase leading-none tracking-tight text-white"
            style={{ fontSize: WORD_SIZE }}
          >
            PORTFOLIO
          </span>

          <motion.div
            aria-hidden
            className="absolute top-1/2 flex items-center justify-center"
            style={{ fontSize: WORD_SIZE, x: "-50%", y: "-50%" }}
            initial={{ left: "7%" }}
            animate={{ left: "93%" }}
            transition={run}
          >
            {/* translucent pill housing */}
            <motion.span
              className="absolute rounded-full border-2 border-white/70 bg-white/40 shadow-[0_8px_8px_0_rgba(1,23,93,0.2)]"
              initial={{ width: "2.1em", height: "1.2em" }}
              animate={{ width: "1.5em", height: "0.9em" }}
              transition={run}
            />
            {/* colored knob: gold → sky */}
            <motion.span
              className="rounded-full"
              initial={{
                width: "1.4em",
                height: "1.4em",
                backgroundColor: "#ffcf4a",
              }}
              animate={{
                width: "0.9em",
                height: "0.9em",
                backgroundColor: "#55d8ff",
              }}
              transition={run}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
