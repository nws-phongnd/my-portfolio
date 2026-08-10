import "server-only";

import { cookies } from "next/headers";

import {
  defaultLocale,
  isLocale,
  isSingleLocale,
  LOCALE_COOKIE,
  type Locale,
} from "@/i18n/config";

/**
 * Resolve the active locale for the current request from the locale cookie,
 * falling back to `defaultLocale`. Server-only — it reads request cookies.
 *
 * While only one locale is configured we skip the cookie read entirely, so the
 * home page stays statically renderable; reading cookies here would opt every
 * consumer into dynamic rendering. Once a second locale is added, the read
 * kicks in automatically and pages become dynamic (as multi-locale requires).
 */
export async function getLocale(): Promise<Locale> {
  if (isSingleLocale) return defaultLocale;

  const store = await cookies();
  const value = store.get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}
