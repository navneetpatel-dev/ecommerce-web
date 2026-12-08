"use client";

import type { ReactNode } from "react";
import {
  CashbackOfferDetailList,
  useCartCashbackOffers,
} from "@/features/cashback";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/shared/components/ui/tabs";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { cartOfferTabsStyles as styles } from "../../styles/offers/cartOfferTabs.styles";

interface CartOfferTabsProps {
  couponCount: number;
  coupons: ReactNode;
  categoryIds: ReadonlyArray<string | null | undefined>;
}

/** Coupons and cashback share one short box, so the summary stays the same height. */
export function CartOfferTabs({
  couponCount,
  coupons,
  categoryIds,
}: CartOfferTabsProps) {
  const cashback = useCartCashbackOffers(categoryIds);

  return (
    <Tabs defaultValue="coupons">
      <TabsList className={styles.list}>
        <TabsTrigger value="coupons" className={styles.trigger}>
          {formatLabel(LABELS.couponsTabCount, { count: couponCount })}
        </TabsTrigger>
        {cashback.length > 0 ? (
          <TabsTrigger value="cashback" className={styles.trigger}>
            {formatLabel(LABELS.cashbackTabCount, { count: cashback.length })}
          </TabsTrigger>
        ) : null}
      </TabsList>
      <TabsContent value="coupons" className={styles.panel}>
        {coupons}
      </TabsContent>
      <TabsContent value="cashback" className={styles.panel}>
        <CashbackOfferDetailList offers={cashback} flat />
      </TabsContent>
    </Tabs>
  );
}
