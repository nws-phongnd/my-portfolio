/**
 * i18n configuration — the single place to register supported locales.
 *
 * Adding a language is a two-step change: add its code to `locales` here, then
 * create the matching `src/i18n/messages/<code>.ts` dictionary and register it
 * in `src/i18n/dictionaries.ts`. Nothing else in the app hardcodes a locale.
 *
 * This module is framework-agnostic (no server-only APIs), so it can be
 * imported from both server and client components. The cookie-based lookup
 * that reads the *current* request's locale lives in `./get-locale` (server).
 */

export const locales = ["en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Cookie a future language switcher sets to persist the visitor's choice. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** Widened view of `locales` for runtime membership/length checks (avoids the
 *  literal-tuple narrowing that would make branches look unreachable to TS). */
const configuredLocales: readonly string[] = locales;

export function isLocale(value: string | undefined): value is Locale {
  return value != null && configuredLocales.includes(value);
}

/** True while only one language is configured — lets callers skip reading the
 *  request (keeps pages statically renderable until a 2nd locale is added). */
export const isSingleLocale = configuredLocales.length === 1;
