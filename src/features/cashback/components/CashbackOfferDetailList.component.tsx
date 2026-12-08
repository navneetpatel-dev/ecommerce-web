import type { CashbackOfferCopy } from "../hooks/useCashbackOfferBadge.hook";
import { cashbackOfferBadgeStyles as styles } from "../styles/cashbackOfferBadge.styles";
import { CashbackOfferDetail } from "./CashbackOfferDetail.component";

export function CashbackOfferDetailList({
  offers,
  flat,
}: {
  offers: CashbackOfferCopy[];
  /** Divided rows, for a list that already sits in a box. */
  flat?: boolean;
}) {
  return (
    <ul className={flat ? styles.flatList : styles.list}>
      {offers.map((copy) => (
        <li key={copy.id}>
          <CashbackOfferDetail copy={copy} flat={flat} />
        </li>
      ))}
    </ul>
  );
}
