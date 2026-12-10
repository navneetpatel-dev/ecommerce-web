"use client";

import { createContext, useContext, type ReactNode } from "react";

const InlineTableCardActionsContext = createContext(false);

/** Enables expanding menus for the responsive cards within a route layout. */
export function InlineTableCardActions({ children }: { children: ReactNode }) {
  return (
    <InlineTableCardActionsContext.Provider value>
      {children}
    </InlineTableCardActionsContext.Provider>
  );
}

export function useInlineTableCardActions() {
  return useContext(InlineTableCardActionsContext);
}
