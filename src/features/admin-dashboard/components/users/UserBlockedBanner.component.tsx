import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import {
  formatDate,
  formatDateTime,
} from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { CurrentUser } from "@/shared/api/types";
import { adminDetailLayoutStyles as styles } from "../../styles/controls/adminDetailLayout.styles";

const copy = adminControlsLabels.block;

/** Why an account is blocked, and when it comes back. Shown above the tabs so no one misses it. */
export function UserBlockedBanner({ user }: { user: CurrentUser }) {
  return (
    <div className={styles.bannerDanger} role="status">
      <p className={panel.strong}>
        {formatLabel(copy.blockedBanner, {
          since: user.blockedAt ? formatDateTime(user.blockedAt) : "—",
        })}
      </p>
      {user.blockedReason ? (
        <p>{formatLabel(copy.blockedReason, { reason: user.blockedReason })}</p>
      ) : null}
      <p>
        {user.blockedUntil
          ? formatLabel(copy.blockedUntil, {
              date: formatDate(user.blockedUntil),
            })
          : copy.blockedIndefinitely}
      </p>
    </div>
  );
}
