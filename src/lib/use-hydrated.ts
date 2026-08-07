import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/**
 * Returns false during SSR and the first client render, true afterwards.
 * Use to gate client-only decorative UI (e.g. randomly-positioned particles)
 * so it never causes a hydration mismatch. Implemented with
 * useSyncExternalStore so it needs no effect and no setState-in-effect.
 */
export function useHydrated() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
