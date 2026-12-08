import type { UnusedOfferViewModel } from "../../hooks/coupons/useCartCouponSection.hook";
import { EligibleOfferItem } from "./EligibleOfferItem.component";
import { cartCouponSectionStyles as styles } from "../../styles/coupons/cartCouponSection.styles";

interface EligibleOffersListProps {
  offers: UnusedOfferViewModel[];
  compact?: boolean;
  couponPending: boolean;
  onApplyEligible: (code: string) => void;
}

/** Offers that apply to this cart, best first (the API sorts them). The caller scrolls. */
export function EligibleOffersList({
  offers,
  compact,
  couponPending,
  onApplyEligible,
}: EligibleOffersListProps) {
  return (
    <ul className={styles.offersList(compact)}>
      {offers.map((offer) => (
        <EligibleOfferItem
          key={offer.code}
          offer={offer}
          couponPending={couponPending}
          onApplyEligible={onApplyEligible}
        />
      ))}
    </ul>
  );
}
