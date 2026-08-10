import "server-only";

import { getLocale } from "@/i18n/get-locale";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/messages/types";

/**
 * Lazy per-locale dictionary loaders. Each is a dynamic import so only the
 * active locale's strings are bundled. Register a new language by adding a line
 * here (and its code to `locales` in `./config`).
 */
const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("@/i18n/messages/en").then((m) => m.en),
};

/**
 * Load the dictionary for the current request. Call with no argument from a
 * Server Component and it resolves the locale from the cookie itself; pass an
 * explicit locale to override (e.g. from `generateStaticParams`).
 */
export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  const resolved = locale ?? (await getLocale());
  return dictionaries[resolved]();
}
