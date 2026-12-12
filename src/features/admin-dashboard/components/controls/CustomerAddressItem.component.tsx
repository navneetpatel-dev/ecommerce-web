"use client";

import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { Ban, BadgeCheck, Check, Pencil } from "lucide-react";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useAddressActions } from "../../hooks/controls/useAddressActions.hook";
import type { AdminAddress } from "../../types/controls/customerControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminFormAction } from "../shared/AdminFormAction.component";
import { CustomerAddressFields } from "./CustomerAddressFields.component";

const copy = adminCustomerControlsLabels.addresses;

interface CustomerAddressItemProps {
  userId: string;
  address: AdminAddress;
  readOnly: boolean;
}

/** One saved address with its checks, and the actions that correct, verify or blacklist it. */
export function CustomerAddressItem({
  userId,
  address,
  readOnly,
}: CustomerAddressItemProps) {
  const actions = useAddressActions(userId, address);
  const id = address.id;
  const text = [
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.pincode,
  ]
    .filter(Boolean)
    .join(", ");
  return (
    <li className={styles.itemRow}>
      <div className={styles.itemInfo}>
        <div className={styles.itemHead}>
          <p className={styles.itemTitle}>{text}</p>
          <div className={styles.chips}>
            {address.verifiedAt ? (
              <StatusBadge status="VERIFIED" label={copy.verified} />
            ) : null}
            {address.blacklistedAt ? (
              <StatusBadge status="BLACKLISTED" label={copy.blacklisted} />
            ) : null}
          </div>
        </div>
        {address.blacklistedReason ? (
          <p className={styles.itemBody}>{address.blacklistedReason}</p>
        ) : null}
      </div>
      {readOnly ? null : (
        <div className={styles.itemActions}>
          <AdminFormAction
            inline
            label={copy.edit}
            icon={Pencil}
            dialogTone="brand"
            tone="neutral"
            title={copy.editTitle}
            description={text}
            requireReason
            reasonLabel={copy.reason}
            reasonLimits={ADMIN_REASON_LIMITS}
            confirmDisabledHint={actions.disabledHint}
            onOpen={actions.reset}
            onConfirm={actions.save}
          >
            <CustomerAddressFields
              idPrefix={`a-${id}`}
              values={actions.values}
              errors={actions.errors}
              onChange={actions.change}
            />
          </AdminFormAction>
          {address.blacklistedAt ? (
            <AdminConfirmAction
              inline
              label={copy.unblacklist}
              icon={BadgeCheck}
              dialogVariant="success"
              tone="success"
              title={copy.unblacklist}
              description={text}
              onConfirm={actions.unblacklist}
            />
          ) : (
            <>
              {address.verifiedAt ? null : (
                <AdminConfirmAction
                  inline
                  label={copy.verify}
                  icon={Check}
                  dialogVariant="success"
                  tone="success"
                  title={copy.verify}
                  description={text}
                  onConfirm={actions.verify}
                />
              )}
              <AdminConfirmAction
                inline
                label={copy.blacklist}
                icon={Ban}
                dialogVariant="danger"
                tone="danger"
                title={copy.blacklistTitle}
                description={copy.blacklistBody}
                requireReason
                reasonLabel={copy.reason}
                reasonLimits={ADMIN_REASON_LIMITS}
                onConfirm={actions.blacklist}
              />
            </>
          )}
        </div>
      )}
    </li>
  );
}
