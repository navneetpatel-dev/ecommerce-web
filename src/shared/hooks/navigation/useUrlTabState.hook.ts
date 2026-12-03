"use client";

import { useSearchParams } from "next/navigation";
import { preserveScrollOnNextNavigation } from "@/shared/utils/navigation/scrollMemory";

/**
 * A tab kept in the URL (`?tab=reviews`), so Back/Forward and shared links land
 * on the same tab. The default replaces the current history entry. Pass "push"
 * when tab changes should be reachable with Back and Forward.
 */
export function useUrlTabState<T extends string>(
  allowed: readonly T[],
  fallback: T,
  param = "tab",
  historyMode: "replace" | "push" = "replace",
) {
  const searchParams = useSearchParams();
  const raw = searchParams?.get(param) ?? null;
  const value = (allowed as readonly string[]).includes(raw ?? "")
    ? (raw as T)
    : fallback;

  const setValue = (next: string) => {
    const url = new URL(window.location.href);
    // A tab can receive focus and then click before useSearchParams rerenders.
    const current = url.searchParams.get(param);
    if ((current ?? fallback) === next) return;
    if (next === fallback) url.searchParams.delete(param);
    else url.searchParams.set(param, next);
    preserveScrollOnNextNavigation();
    const method = historyMode === "push" ? "pushState" : "replaceState";
    window.history[method](
      // null, not history.state: Next syncs useSearchParams only for calls that
      // do not carry its own internal state.
      null,
      "",
      `${url.pathname}${url.search}${url.hash}`,
    );
  };

  return [value, setValue] as const;
}
