/**
 * Theme registry. Each entry maps to a `[data-theme="id"]` token block in
 * `src/app/globals.css`. The token VALUES live in CSS (Tailwind v4 is
 * CSS-first); this file holds the JS-visible metadata the switcher UI and
 * provider need. Adding a theme = new CSS block + new entry here.
 */

export const themes = [
  {
    id: "cosmic",
    label: "Cosmic",
    description: "Neon space — the default, deep-space aesthetic.",
  },
  {
    id: "terminal",
    label: "Terminal",
    description: "Green-on-black CRT console.",
  },
] as const;

export type ThemeId = (typeof themes)[number]["id"];

export const DEFAULT_THEME: ThemeId = "cosmic";

/** localStorage key used to persist the visitor's chosen theme. */
export const THEME_STORAGE_KEY = "portfolio-theme";

const themeIds = themes.map((t) => t.id) as readonly ThemeId[];

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && themeIds.includes(value as ThemeId);
}
