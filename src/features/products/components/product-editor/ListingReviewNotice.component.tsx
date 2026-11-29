import { listingReviewStyles as styles } from "../../styles/product-editor/listingReview.styles";

export function ListingReviewNotice({ notice }: { notice?: string | null }) {
  if (!notice) return null;
  return <p className={styles.notice}>{notice}</p>;
}
