"use client";

import { StockAlertList, useStockAlertList } from "@/features/stockAlerts";
import { LABELS } from "@/shared/constants/labels";
import { useWishlistPage } from "../../hooks/view/useWishlistPage.hook";
import { useWishlistTabs } from "../../hooks/view/useWishlistTabs.hook";
import { WishlistTabs } from "../../components/view/WishlistTabs.component";
import { WishlistView } from "../../components/view/WishlistView.component";
import { wishlistViewStyles as styles } from "../../styles/view/wishlistView.styles";

export function WishlistPage() {
  const wishlist = useWishlistPage();
  const alerts = useStockAlertList();
  const tabs = useWishlistTabs(wishlist.pagination.total, alerts.alerts.length);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{LABELS.myWishlist}</h1>
      <WishlistTabs {...tabs} />
      {tabs.tab === "saved" ? (
        <WishlistView
          isLoading={wishlist.isLoading}
          isEmpty={wishlist.isEmpty}
          items={wishlist.items}
          pagination={wishlist.pagination}
          removeError={wishlist.removeError}
          onRemoveItem={wishlist.removeItem}
        />
      ) : (
        <StockAlertList list={alerts} />
      )}
    </div>
  );
}
