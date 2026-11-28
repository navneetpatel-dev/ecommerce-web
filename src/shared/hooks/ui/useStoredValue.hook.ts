"use client";

import { useCallback, useState, useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function read(key: string | null): string | null {
  if (!key) return null;
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/**
 * A string kept in localStorage: null on the server and during hydration, then the stored
 * value. A value set here also holds when storage is blocked or there is no key.
 */
export function useStoredValue(key: string | null) {
  const [own, setOwn] = useState<{ key: string | null; value: string }>();
  const stored = useSyncExternalStore(
    subscribe,
    () => read(key),
    () => null,
  );

  const setValue = useCallback(
    (value: string) => {
      setOwn({ key, value });
      if (!key) return;
      try {
        localStorage.setItem(key, value);
      } catch {
        // Storage full or blocked: the value still applies until the page is left.
      }
      listeners.forEach((listener) => listener());
    },
    [key],
  );

  return [own && own.key === key ? own.value : stored, setValue] as const;
}
