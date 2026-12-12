"use client";

import { Pencil, UserCog } from "lucide-react";
import type { VendorDetail } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { adminControlsLabels } from "@/shared/constants/labels/adminControls";
import { adminEntityDetailLabels } from "@/shared/constants/labels/adminEntityDetail";
import { adminVendorViewLabels } from "@/shared/constants/labels/adminVendorView";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useVendorEditDetails } from "../../hooks/vendors/useVendorEditDetails.hook";
import { adminUserDetailStyles as profile } from "../../pages/users/adminUserDetail.styles";
import { adminPanelStyles as panel } from "../../styles/controls/adminDetailLayout.styles";
import { userSecurityStyles as security } from "../../styles/controls/userSecurity.styles";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { VendorAnonymizeAction } from "./VendorAnonymizeAction.component";
import { VendorEditFields } from "./VendorEditFields.component";

const copy = adminVendorViewLabels.account;

/** Correct a store's details or anonymize it: the store's version of the customer's Account card. */
export function VendorAccountCard({
  vendor,
  onChanged,
}: {
  vendor: VendorDetail;
  onChanged: () => void;
}) {
  const edit = useVendorEditDetails(vendor, onChanged);
  const anonymized = Boolean(vendor.anonymizedAt);

  return (
    <section
      className={profile.cardSection}
      aria-labelledby={`account-${vendor.id}`}
    >
      <div className={profile.cardHeader}>
        <div className={panel.titleRow}>
          <UserCog className={panel.titleIcon} aria-hidden />
          <h2 id={`account-${vendor.id}`} className={profile.cardSectionTitle}>
            {copy.title}
          </h2>
        </div>
      </div>
      <p className={panel.hint}>{anonymized ? copy.anonymized : copy.hint}</p>
      <div className={security.actions}>
        {anonymized ? null : (
          <>
            <AdminFormAction
              inline
              label={adminControlsLabels.account.edit}
              confirmLabel={LABELS.save}
              icon={Pencil}
              tone="neutral"
              size="lg"
              title={formatLabel(copy.editTitle, { name: vendor.businessName })}
              description={adminEntityDetailLabels.vendorEditSectionHint}
              confirmDisabledHint={edit.disabledHint}
              onOpen={edit.reset}
              onConfirm={edit.save}
            >
              <VendorEditFields form={edit.form} patchForm={edit.patchForm} />
            </AdminFormAction>
            <VendorAnonymizeAction
              vendorId={vendor.id}
              name={vendor.businessName}
              onChanged={onChanged}
            />
          </>
        )}
      </div>
    </section>
  );
}
