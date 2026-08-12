<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Commands

Package manager is pnpm (`packageManager` pinned in `package.json`).

- `pnpm dev` — start the dev server (Turbopack)
- `pnpm build` — production build
- `pnpm start` — run the production build
- `pnpm lint` — ESLint (flat config, `eslint-config-next` core-web-vitals + typescript rules)
- `pnpm exec tsc --noEmit` — type-check without emitting
- `pnpm exec next typegen` — regenerate `.next/types` route types; run this after adding/renaming a dynamic route segment, otherwise `PageProps<'/your/[route]'>` won't resolve and `tsc` will fail with a constraint error

There is no test runner configured in this project yet.

## Architecture

Next.js App Router, TypeScript, Tailwind CSS v4, React Compiler enabled (`reactCompiler: true` in `next.config.ts`).

### Project structure

```
src/
├── app/
│   ├── layout.tsx              root: <html>/<body>, fonts (DM Sans + Geist Mono), metadata from siteConfig
│   ├── page.tsx                home — composes the section components below
│   ├── globals.css             Tailwind import + typography scale + global colors + marquee keyframe
│   └── (pages)/                route group for standard content pages (URL unaffected)
│       ├── layout.tsx          plain wrapper, no chrome yet
│       ├── about/page.tsx
│       ├── contact/page.tsx
│       └── projects/{page.tsx,[slug]/page.tsx}
├── assets/icons/              SVG icon components (LogoIcon — the "the studio" wordmark)
├── components/
│   ├── sections/              one file per home section (hero-banner, marquee-strip, showcase,
│   │                          service, case-study, projects, what-you-get, faq, site-footer)
│   └── ui/                    generic primitives (section-heading, media-placeholder, tag)
├── config/                    site.ts (siteConfig — NOT wired into home yet); themes.ts (orphaned)
├── data/                      structural (non-translatable) data — home/ (one file per home section:
│                              projects.ts, service.ts, case-study.ts, re-exported from home/index.ts
│                              so `@/data/home` keeps resolving the same way); portfolio.ts, projects.ts
│                              (unrelated to home/projects.ts — this one backs `/projects/[slug]`)
├── i18n/                      internationalization — config.ts (locales), get-locale.ts, dictionaries.ts, messages/{types,en}.ts
├── lib/                       framework-agnostic helpers — utils.ts → cn() (active); section-styles.ts →
│                              shared responsive section padding constants; use-hydrated.ts (orphaned)
└── types/                     shared TS types, no JSX (index.ts)
```

> **Design source**: the home page is a faithful build of the Figma "NWS_Internal_Portfolio-Website" full Home frame (node 2256:10887, an agency landing page — hero, marquee, showcase, service, case study, projects, what-you-get, FAQ, footer). Most of it is server components: the marquee is a CSS keyframe. Two sections are client components (`"use client"`) for `motion`-driven animation: `what-you-get` (motion-driven sticky stacking-cards scroll effect) and `faq` (native `<details>`, but the left intro column and the accordion items scroll-reveal via staggered Framer Motion variants). `config/themes.ts` and `lib/use-hydrated.ts` are orphaned leftovers from a deleted theme system — delete once you're sure nothing needs them.

> **Media placeholders**: every image/video from the design that isn't a real asset yet is a `<MediaPlaceholder>` (labeled box with a bg) — intentional, so the user swaps them for real assets later. Don't invent/guess imagery; keep using `MediaPlaceholder` for unknown media.

Decision rule for where a new file goes — check in this order:

1. **Is it a route?** (has a URL) → `app/<segment>/page.tsx` (+ `layout.tsx`/`loading.tsx`/`error.tsx` as needed). Nothing else goes directly in `app/`.
2. **Is it rendered, translatable copy?** → the locale dictionary (`i18n/messages/en.ts`), keyed by section; add the field to the `Dictionary` interface in `i18n/messages/types.ts` first. **Non-translatable structural data** for that copy (Tailwind classes, aspect ratios, which item is highlighted, asset paths) → `data/*.ts`, zipped with the dictionary by index at render. **Site metadata (title/nav/socials)?** → `config/site.ts`. Never hardcode rendered copy in a component.
3. **Is it a shared TS type with no JSX?** → `types/index.ts` (page-local types can live in the `data/*.ts` module; dictionary shapes live in `i18n/messages/types.ts`).
4. **Does it hold a list of records a section renders?** → text goes in the dictionary; structural fields go in a `data/*.ts` module, typed against `types/`.
5. **Is it a UI component?** → `components/sections/` for a composed page section; `components/ui/` for a generic primitive reused across sections (section-heading, media-placeholder, tag); `components/layout/` for persistent site chrome shared across routes; `assets/icons/` for SVG icon components.
6. **Is it a non-component helper?** → `lib/`.

If a task doesn't fit any of these, treat it as a signal to ask rather than guess a new top-level folder.

Import alias: `@/*` maps to `src/*` (see `tsconfig.json`). Every file in the codebase imports via `@/...` (e.g. `@/lib/utils`, `@/config/site`) — use the alias for anything outside the current folder, not relative `../../` paths.

**Routing**: `app/page.tsx` is the home route, currently just `HeroBanner`. The standard pages (`/about`, `/projects`, `/contact`) live in the `app/(pages)/` route group — route groups don't change URLs; the group exists so those routes can later share layout chrome without affecting home. Dynamic route pages type `params` via the global `PageProps<'/literal/route'>` helper — after adding a dynamic segment, run `next typegen` before `tsc` will pass.

**Content layers / i18n**: the home page is internationalized with the native Next.js App Router pattern (no library). All rendered, translatable copy lives in per-locale dictionaries under `src/i18n/messages/` — `types.ts` declares the `Dictionary` interface (the shape every locale must satisfy; declared explicitly, NOT `typeof en`, so a translated file with different strings stays assignable), and `en.ts` (`export const en: Dictionary`) is the source-of-truth copy. `src/data/home/` keeps only **non-translatable structural data**, one file per section (`projects.ts` → `projectLayout` = mediaClassName + aspect; `service.ts` → `serviceState` = which service row is active; `case-study.ts` → `caseStudyVideos`), re-exported from `home/index.ts` so `@/data/home` imports don't change. Zipped with the dictionary arrays BY INDEX at render — so keep their order/length in sync. Adding a language = add its code to `locales` in `src/i18n/config.ts`, copy `en.ts` → `<code>.ts` and translate, and register it in `src/i18n/dictionaries.ts`; nothing else changes.

Locale resolution is **cookie-based** (`src/i18n/get-locale.ts` reads the `NEXT_LOCALE` cookie, server-only), so there is no `/en`, `/vi` URL segment. While only one locale is configured, `getLocale()` short-circuits to `defaultLocale` WITHOUT reading cookies, keeping pages statically prerendered (`/` builds as Static); the read — and dynamic rendering — kick in automatically when a second locale is added. Server Components get the dictionary via `getDictionary()` (resolves the locale itself); `app/page.tsx` fetches it once and passes each section its typed slice (`dict.hero`, `dict.faq`, …) as a `content` prop — this also feeds the one client section (`what-you-get`), which can't call the server-only loader. `layout.tsx` sets `<html lang>` from `getLocale()`. There is no language switcher UI yet (would set the cookie + a 2nd locale).

`src/config/site.ts` (`siteConfig`) holds site metadata used by `layout.tsx`; note it is NOT yet wired into the home page (the design uses its own "the studio" branding — reconcile if the user wants their identity there). `src/data/portfolio.ts` (hero/skills/experience) is left over from an earlier portfolio concept and is currently unused by the home page.

**Responsive gotcha (already hit once)**: horizontal scrollers and aspect-ratio media inside grid/flex parents need `min-w-0` on the grid/flex CHILD, or the child's `min-width: auto` makes it grow to content width and blow out the page width (breaks `overflow-x-auto` clipping). The case-study carousel and project cards both needed `min-w-0`. When adding any new scroller/media-in-grid, add `min-w-0` and verify no horizontal page overflow at mobile widths.

**Typography**: a full type scale lives in `src/app/globals.css` under `@theme inline`, sourced from the company's Figma design system ("NWS_Internal_Portfolio-Website", DM Sans). It defines 18 `--text-*` tokens (6 tiers × 3 sizes: `display`, `headline`, `title`, `body-emphasized`, `body-regular`, `label` × `lg`/`md`/`sm`), each paired with its Figma line-height via Tailwind v4's `--text-{name}--line-height` convention — e.g. `text-headline-lg` gives exactly 32px/40px. **Font weight is NOT baked into these tokens** — pair the size utility with the matching weight utility per the table in the CSS comment (Display/Headline/Title/Label → `font-bold`; Body Emphasized → `font-semibold`; Body Regular → `font-normal`). The base font is DM Sans (`--font-sans`, loaded via `next/font/google` in `layout.tsx`) — this is now the project's primary UI font. Tailwind's default size scale (`text-lg`, `text-3xl`, etc.) still works alongside these named tokens; prefer the named tokens for anything that should track the design system.

**Global colors**: also in `globals.css` (same Figma file, node 6:294), three groups of `--color-*` tokens: `navy`/`azure`/`cobalt`/`sky` (Main brand blues, no numeric scale — use the name directly: `bg-navy`); `neutral-50`…`neutral-1000` (Neutral grayscale — this **replaces** Tailwind's built-in `neutral-*` scale, so `bg-neutral-700` already resolves to the brand's `#3F4A57`, no separate name needed); `status-red-primary`/`status-red-secondary` (namespaced `status-{color}-{role}` so future statuses like green/yellow slot in without renaming). `black`/`white` are left as Tailwind defaults since they already match the design system. `--background`/`--foreground` (light/dark via `prefers-color-scheme`) are now derived from the Neutral scale instead of arbitrary hex.

**Styling**: Tailwind v4, CSS-first — there is no `tailwind.config.ts`. A previous `data-theme`-based multi-theme system was removed along with the UI; there is no theme switching right now, just the light/dark `prefers-color-scheme` pair above. Use the `cn()` helper from `src/lib/utils.ts` (clsx + tailwind-merge) for conditional/overridable className strings once components exist again.

**A note on this Figma file's reliability**: for both the typography and color tokens above, the Figma MCP's `get_variable_defs` returned values that didn't match the numbers visibly printed on the reference poster frames (e.g. it reported `Neutral/700` as `#36495B`; the poster's own swatch reads `#3F4A57`). The tokens in this file were taken from the rendered poster (the file's own documentation, presumably authoritative), not the variable-defs API response. If you pull more tokens from this Figma file later, screenshot and read the poster directly rather than trusting `get_variable_defs` alone.

**Motion / icons**: `motion` (v13, `motion/react` — the renamed framer-motion) is an installed dependency but currently unused (no components import it) — reintroduce it deliberately, not by habit; remember `useReducedMotion()` and gating client-only randomized values behind a hydration check if you do (see `lib/use-hydrated.ts` if still present). `lucide-react` IS in use (`hero-banner.tsx`). Verify an icon name exists before importing — `lucide-react` 1.x dropped brand/logo icons (no `Github`, `Linkedin`, etc.); check with `node -e "require('lucide-react').X"`.

**MCP / Figma quota**: `.mcp.json` registers the official Playwright MCP server (`@playwright/mcp`) — use its browser tools to drive and visually verify pages instead of guessing from static analysis when checking UI/interaction changes. The **Figma MCP** (`claude.ai Figma` connector) is on a low-quota Starter-plan seat — it WILL run out mid-task (confirmed: exhausted after ~15-20 calls in one session, blocking even `get_design_context`). Batch/plan Figma reads accordingly (prefer one `get_design_context` per node over exploratory `get_metadata`/`get_screenshot` round-trips), and if it's exhausted, say so and ask the user how to proceed (e.g. they screenshot the frame directly) rather than guessing at a design you were blocked from reading. `hero-banner.tsx`'s file header documents which parts of it are confirmed from Figma vs. approximated because of this — follow that pattern (state what's confirmed vs. guessed) for any component built the same way.

## Design patterns

When adding a feature or refactoring, reach for a design pattern only when it matches a recurring need already visible in the codebase — don't introduce one speculatively for a single call site.

- **Central config object** — `src/config/site.ts`. Any copy or link reused across more than one component/page belongs in a config object like this, not hardcoded at each call site.
- **Data-access module with a swappable implementation** — `src/data/projects.ts` (`getProjectBySlug`). New content types (posts, testimonials, etc.) should get their own `data/*.ts` module with plain functions the pages call, so the source (in-memory array now, CMS/DB later) can change without touching the pages.
- **Token-driven styling over hardcoded values** — use the `--text-*` typography tokens and Tailwind's default color/spacing scale rather than one-off pixel values or hex codes, so a future design-token change (or theme, if reintroduced) doesn't require hunting through components.
- **Shared className constants for repeated layout classes** — `src/lib/section-styles.ts` (`sectionPadding`). When the same responsive Tailwind class string (not just a color/size token) is duplicated verbatim across multiple section components — e.g. the wide/lg/md/mobile section padding step-up (120/80/60/20px, both axes via `p-*`) — pull it into an exported string constant and compose it with `cn()`, instead of copy-pasting the class string into each file. A section that needs one axis only (e.g. a footer with its own vertical rhythm) still composes `sectionPadding` with `cn()` alongside its own `py-*` override — check the merge order if both apply to the same axis.

If a task doesn't fit one of these shapes, plain code is fine — don't force a pattern where none of the above applies.

## Keeping this file in sync

This file (below the `nextjs-agent-rules` block) is the source of truth for project architecture and conventions — it is not auto-derived, so it goes stale unless updated by hand. Whenever a change in the same session does any of the following, update the relevant section here as part of that change, not as a follow-up:

- Adds, removes, or upgrades (major version) a dependency in `package.json`
- Introduces a new top-level folder under `src/` or changes what a folder is for
- Changes a convention documented above (e.g. routing pattern, styling approach, data layer, config location)

If a change is small enough that no section here needs editing, no action is needed — don't pad this file with changelog entries.
