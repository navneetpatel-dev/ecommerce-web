"use client";
import { Button } from "@/shared/components/ui/button";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { giftCardsLabels } from "@/shared/constants/labels/giftCards";
import type { useGiftCardPurchaseForm } from "../../hooks/purchase/useGiftCardPurchaseForm.hook";
import { giftCardPurchaseFormStyles as styles } from "../../styles/purchase/giftCardPurchaseForm.styles";
export function GiftCardPurchaseStatus({
  vm,
}: {
  vm: ReturnType<typeof useGiftCardPurchaseForm>;
}) {
  const { giftCardsEnabled, successAmount, successEmail, reset } = vm;
  if (!giftCardsEnabled) {
    return (
      <div className={styles.successCard}>
        <h2 className={styles.successTitle}>Gift card purchases are paused</h2>
        <p className={styles.successBody}>
          Gift card purchases are temporarily disabled by the store
          administrator. Please check back later.
        </p>
      </div>
    );
  }

  if (successAmount != null && successEmail) {
    return (
      <div className={styles.successCard}>
        <h2 className={styles.successTitle}>
          {giftCardsLabels.giftCardPurchaseSuccessTitle}
        </h2>
        <p className={styles.successBody}>
          {formatLabel(giftCardsLabels.giftCardPurchaseSuccessBody, {
            amount: formatInr(successAmount),
            email: successEmail,
          })}
        </p>
        <Button
          className={styles.buyAnotherButton}
          fullWidth="mobile"
          variant="outline"
          onClick={reset}
        >
          {giftCardsLabels.giftCardBuyAnother}
        </Button>
      </div>
    );
  }

  return null;
}
