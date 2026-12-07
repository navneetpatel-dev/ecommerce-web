import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { VendorDetail } from "@/shared/api/types";
import { adminDetailLayoutStyles as styles } from "../../styles/controls/adminDetailLayout.styles";

const copy = adminControlsLabels.suspend;

/** Why a store is suspended and when it returns, above the tabs. */
export function VendorSuspendedBanner({ vendor }: { vendor: VendorDetail }) {
  return (
    <div className={styles.bannerDanger} role="status">
      <p className={panel.strong}>
        {formatLabel(copy.suspendedBanner, {
          reason: vendor.suspensionReason ?? "—",
        })}
      </p>
      {vendor.suspendedUntil ? (
        <p>
          {formatLabel(copy.suspendedUntil, {
            date: formatDateTime(vendor.suspendedUntil),
          })}
        </p>
      ) : null}
    </div>
  );
}
