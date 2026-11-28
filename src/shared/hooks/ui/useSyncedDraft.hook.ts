"use client";

import { useCallback, useState } from "react";

/**
 * An editable draft of a value that lives elsewhere (a URL or filter), such as the text
 * of a debounced search box. When that value changes, the draft follows it.
 */
export function useSyncedDraft(value: string) {
  const [state, setState] = useState({ source: value, draft: value });
  // Adjusting during render (not in an effect) avoids showing the stale draft first.
  if (state.source !== value) setState({ source: value, draft: value });

  const setDraft = useCallback(
    (draft: string) => setState((current) => ({ ...current, draft })),
    [],
  );

  return [state.source === value ? state.draft : value, setDraft] as const;
}
