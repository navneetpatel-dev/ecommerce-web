"use client";

import { useState } from "react";
import { LABELS } from "@/shared/constants/labels";

export type WishlistTab = "saved" | "alerts";

/** Which of the wishlist's two lists is shown, and what each tab is called. */
export function useWishlistTabs(savedCount: number, alertCount: number) {
  const [tab, setTab] = useState<WishlistTab>("saved");
  const named = (label: string, count: number) =>
    count ? `${label} (${count})` : label;

  return {
    tab,
    savedLabel: named(LABELS.wishlistTabSaved, savedCount),
    alertsLabel: named(LABELS.wishlistTabAlerts, alertCount),
    onShowSaved: () => setTab("saved"),
    onShowAlerts: () => setTab("alerts"),
  };
}
