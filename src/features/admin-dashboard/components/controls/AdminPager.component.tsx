import type { MouseEvent } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminCursorPagerLabels } from "@/shared/constants/labels/adminCursorPager";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminActivityStyles as styles } from "../../styles/controls/adminActivity.styles";

const copy = adminControlsLabels.activity;

interface AdminPagerProps {
  page: number;
  /** Omit for a list read by cursor, which does not know how many pages there are. */
  totalPages?: number;
  /** For a cursor list: whether there is an older page. */
  hasNext?: boolean;
  onPrevious: () => void;
  onNext: () => void;
  disabled?: boolean;
}

/** The new page starts at the top of its section, not wherever the last one ended. */
const toTop = (event: MouseEvent<HTMLButtonElement>) =>
  event.currentTarget.closest("section")?.scrollIntoView?.({ block: "start" });

/** Newer / Older for any admin list read a page at a time. Hidden when there is one page. */
export function AdminPager({
  page,
  totalPages,
  hasNext,
  onPrevious,
  onNext,
  disabled = false,
}: AdminPagerProps) {
  const counted = totalPages !== undefined;
  const more = counted ? page < totalPages : Boolean(hasNext);
  if (page <= 1 && !more) return null;

  const previous = (event: MouseEvent<HTMLButtonElement>) => {
    toTop(event);
    onPrevious();
  };
  const next = (event: MouseEvent<HTMLButtonElement>) => {
    toTop(event);
    onNext();
  };

  return (
    <div className={styles.pager}>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className={styles.pagerButton}
        disabled={disabled || page <= 1}
        onClick={previous}
      >
        <ChevronLeft aria-hidden />
        <span>{copy.previous}</span>
      </Button>
      <span className={styles.pagerLabel} role="status">
        {counted
          ? formatLabel(copy.page, { page, total: totalPages })
          : formatLabel(adminCursorPagerLabels.page, { page })}
      </span>
      <Button
        type="button"
        size="sm"
        variant="outline"
        className={styles.pagerButton}
        disabled={disabled || !more}
        onClick={next}
      >
        <span>{copy.next}</span>
        <ChevronRight aria-hidden />
      </Button>
    </div>
  );
}
