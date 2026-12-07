import { ChevronLeft, ChevronRight } from "lucide-react";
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
  disabled?: boolean;
}

/** Newer / Older for any admin list read a page at a time. Hidden when there is one page. */
export function AdminPager({
  page,
  totalPages,
  onPrevious,
  onNext,
  disabled = false,
}: AdminPagerProps) {
  if (totalPages <= 1) return null;
  return (
    <div className={styles.pager}>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className={styles.pagerButton}
        disabled={disabled || page <= 1}
        onClick={onPrevious}
      >
        <ChevronLeft className="size-3.5" aria-hidden />
        <span>{copy.previous}</span>
      </Button>
      <span className={styles.pagerLabel}>
        {formatLabel(copy.page, { page, total: totalPages })}
      </span>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className={styles.pagerButton}
        disabled={disabled || page >= totalPages}
        onClick={onNext}
      >
        <span>{copy.next}</span>
        <ChevronRight className="size-3.5" aria-hidden />
      </Button>
    </div>
  );
}
