import { Checkbox } from "@/shared/components/ui/checkbox";
import { listingReviewStyles as styles } from "../../styles/product-editor/listingReview.styles";

export function ListingReviewNotice({
  notice,
  reviewOption,
}: {
  notice?: string | null;
  reviewOption?: { checked: boolean; onChange: (checked: boolean) => void };
}) {
  const handleToggle = (checked: boolean | "indeterminate") =>
    reviewOption?.onChange(checked === true);
  return (
    <>
      {reviewOption ? (
        <label className={styles.notice}>
          <Checkbox
            checked={reviewOption.checked}
            onCheckedChange={handleToggle}
          />{" "}
          Send price changes for approval
        </label>
      ) : null}
      {notice ? <p className={styles.notice}>{notice}</p> : null}
    </>
  );
}
