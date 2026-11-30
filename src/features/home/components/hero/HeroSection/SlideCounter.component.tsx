import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { heroSectionStyles as styles } from "../../../styles/hero/heroSection.styles";

/** Which slide is showing, as a number: what phones get in place of the dots. */
export function SlideCounter({
  count,
  index,
}: {
  count: number;
  index: number;
}) {
  const values = { index: index + 1, total: count };
  return (
    <p className={styles.counter}>
      <span aria-hidden>{formatLabel(LABELS.slidePosition, values)}</span>
      <span className={styles.srOnly}>
        {formatLabel(LABELS.slideOfTotal, values)}
      </span>
    </p>
  );
}
