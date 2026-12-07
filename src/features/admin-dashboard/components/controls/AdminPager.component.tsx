import { Button } from "@/shared/components/ui/button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminActivityStyles as styles } from "../../styles/controls/adminActivity.styles";

const copy = adminControlsLabels.activity;

interface AdminPagerProps {
  page: number;
  totalPages: number;
  onPrevious: () => void;
  onNext: () => void;
}

/** Newer / Older for any admin list read a page at a time. Hidden when there is one page. */
export function AdminPager({
  page,
  totalPages,
  onPrevious,
  onNext,
}: AdminPagerProps) {
  if (totalPages <= 1) return null;
  return (
    <div className={styles.pager}>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={page <= 1}
        onClick={onPrevious}
      >
        {copy.previous}
      </Button>
      <span>{formatLabel(copy.page, { page, total: totalPages })}</span>
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={page >= totalPages}
        onClick={onNext}
      >
        {copy.next}
      </Button>
    </div>
  );
}
