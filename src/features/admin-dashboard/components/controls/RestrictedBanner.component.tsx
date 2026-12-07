import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminDetailLayoutStyles as styles } from "../../styles/controls/adminDetailLayout.styles";

const copy = adminCustomerControlsLabels.restrict;

/** Above the tabs: this account is restricted, and why. */
export function RestrictedBanner({
  reason,
}: {
  reason: string | null | undefined;
}) {
  return (
    <div className={styles.banner} role="status">
      {formatLabel(copy.banner, { reason: reason ?? "—" })}
    </div>
  );
}
