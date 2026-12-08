"use client";

import { Ban, BadgeCheck, Check, Pencil } from "lucide-react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { ADMIN_REASON_LIMITS } from "../../constants/reasonLimits";
import { adminAccountStyles as styles } from "../../styles/controls/adminAccount.styles";
import { useAddressActions } from "../../hooks/controls/useAddressActions.hook";
import type { AdminAddress } from "../../types/controls/customerControls.types";
import { AdminConfirmAction } from "../shared/AdminConfirmAction.component";
import { AdminFormAction } from "../shared/AdminFormAction.component";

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
              <span className={styles.chipOk}>{copy.verified}</span>
            ) : null}
            {address.blacklistedAt ? (
              <span className={styles.chipWarn}>{copy.blacklisted}</span>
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
            confirmDisabledHint={actions.changed ? undefined : copy.edit}
            onOpen={actions.reset}
            onConfirm={actions.save}
          >
            <FormFieldFrame
              label={copy.line1}
              htmlFor={`a-l1-${id}`}
              counter={{ value: actions.values.line1, max: 255 }}
            >
              <Input
                id={`a-l1-${id}`}
                value={actions.values.line1}
                onChange={actions.change("line1")}
                maxLength={255}
              />
            </FormFieldFrame>
            <FormFieldFrame
              label={copy.line2}
              htmlFor={`a-l2-${id}`}
              counter={{ value: actions.values.line2, max: 255 }}
            >
              <Input
                id={`a-l2-${id}`}
                value={actions.values.line2}
                onChange={actions.change("line2")}
                maxLength={255}
              />
            </FormFieldFrame>
            <div className={styles.formRow}>
              <FormFieldFrame
                label={copy.city}
                htmlFor={`a-city-${id}`}
                counter={{ value: actions.values.city, max: 100 }}
              >
                <Input
                  id={`a-city-${id}`}
                  value={actions.values.city}
                  onChange={actions.change("city")}
                  maxLength={100}
                />
              </FormFieldFrame>
              <FormFieldFrame
                label={copy.state}
                htmlFor={`a-state-${id}`}
                counter={{ value: actions.values.state, max: 100 }}
              >
                <Input
                  id={`a-state-${id}`}
                  value={actions.values.state}
                  onChange={actions.change("state")}
                  maxLength={100}
                />
              </FormFieldFrame>
            </div>
            <div className={styles.formRow}>
              <FormFieldFrame
                label={copy.pincode}
                htmlFor={`a-pin-${id}`}
                counter={{ value: actions.values.pincode, max: 6 }}
              >
                <Input
                  id={`a-pin-${id}`}
                  inputMode="numeric"
                  value={actions.values.pincode}
                  onChange={actions.change("pincode")}
                  maxLength={6}
                />
              </FormFieldFrame>
              <FormFieldFrame
                label={copy.recipient}
                htmlFor={`a-rec-${id}`}
                counter={{ value: actions.values.recipientName, max: 100 }}
              >
                <Input
                  id={`a-rec-${id}`}
                  value={actions.values.recipientName}
                  onChange={actions.change("recipientName")}
                  maxLength={100}
                />
              </FormFieldFrame>
            </div>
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
