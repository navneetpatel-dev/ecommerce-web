import { Hash, Landmark, QrCode, UserRound } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { adminUserDetailStyles as profile } from "../../pages/users/adminUserDetail.styles";
import { ProfileDetailRow } from "../../pages/users/ProfileDetailRow.component";
import type { useVendorBankChanges } from "../../api/controls/vendorControls.queries";

const copy = adminCustomerControlsLabels.bank;
const facts = adminVendorViewLabels.bankFacts;

type CurrentAccount = NonNullable<
  ReturnType<typeof useVendorBankChanges>["data"]
>["current"];

/** The account payouts go to today, masked. */
export function VendorBankAccount({
  current,
}: {
  current: NonNullable<CurrentAccount>;
}) {
  return (
    <div className={panel.stackTight}>
      <p className={panel.lead}>{copy.current}</p>
      {current.accountEnding ? (
        <dl className={profile.dlList}>
          <ProfileDetailRow icon={UserRound} tone="brand" label={facts.holder}>
            {current.holder ?? "—"}
          </ProfileDetailRow>
          <ProfileDetailRow icon={Landmark} tone="info" label={facts.bank}>
            {current.bank ?? "—"}
          </ProfileDetailRow>
          <ProfileDetailRow icon={Hash} tone="neutral" label={facts.account}>
            {formatLabel(copy.ending, { digits: current.accountEnding })}
          </ProfileDetailRow>
          <ProfileDetailRow icon={QrCode} tone="success" label={facts.ifsc}>
            {current.ifsc ?? "—"}
          </ProfileDetailRow>
        </dl>
      ) : (
        <p className={panel.hint}>{copy.none}</p>
      )}
    </div>
  );
}
