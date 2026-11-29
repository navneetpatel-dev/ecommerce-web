"use client";

import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { WishlistTab } from "../../hooks/view/useWishlistTabs.hook";
import { wishlistViewStyles as styles } from "../../styles/view/wishlistView.styles";

interface WishlistTabsProps {
  tab: WishlistTab;
  savedLabel: string;
  alertsLabel: string;
  onShowSaved: () => void;
  onShowAlerts: () => void;
}

export function WishlistTabs({
  tab,
  savedLabel,
  alertsLabel,
  onShowSaved,
  onShowAlerts,
}: WishlistTabsProps) {
  return (
    <div
      role="group"
      aria-label={LABELS.wishlistViewLabel}
      className={styles.tabs}
    >
      <Button
        type="button"
        size="sm"
        variant={tab === "saved" ? "default" : "outline"}
        className={styles.tab}
        aria-pressed={tab === "saved"}
        onClick={onShowSaved}
      >
        {savedLabel}
      </Button>
      <Button
        type="button"
        size="sm"
        variant={tab === "alerts" ? "default" : "outline"}
        className={styles.tab}
        aria-pressed={tab === "alerts"}
        onClick={onShowAlerts}
      >
        {alertsLabel}
      </Button>
    </div>
  );
}
