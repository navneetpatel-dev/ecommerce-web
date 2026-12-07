"use client";

import { Pencil } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { LABELS } from "@/shared/constants/labels";
import type { AdminDataRow } from "../../hooks/shared/useAdminDataList.hook";
import { useAdminEditShippingZoneAction } from "../../hooks/shipping/useAdminEditShippingZoneAction.hook";
import { adminEditShippingZoneActionStyles as styles } from "../../styles/shipping/adminEditShippingZoneAction.styles";

interface AdminEditShippingZoneActionProps {
  row: AdminDataRow;
  onSaved: () => void;
}

export function AdminEditShippingZoneAction({
  row,
  onSaved,
}: AdminEditShippingZoneActionProps) {
  const {
    open,
    loading,
    name,
    states,
    pincodePrefixes,
    actionError,
    canSave,
    openDialog,
    close,
    handleOpenChange,
    handleNameChange,
    handleStatesChange,
    handlePincodePrefixesChange,
    run,
  } = useAdminEditShippingZoneAction({ row, onSaved });

  const errorMessage = actionError ? (
    <p role="alert" className={styles.errorMessage}>
      {actionError}
    </p>
  ) : null;

  return (
    <>
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={LABELS.edit}
        disabled={loading}
        onClick={openDialog}
      />

      <StatusDialog
        icon={Pencil}
        open={open}
        onOpenChange={handleOpenChange}
        variant="info"
        title={LABELS.editShippingZoneTitle}
        description={LABELS.editShippingZoneBody}
        secondaryAction={{
          label: LABELS.cancel,
          disabled: loading,
          onClick: close,
        }}
        primaryAction={{
          label: LABELS.save,
          loading,
          disabled: !canSave,
          disabledHint: !name.trim() ? LABELS.enterZoneName : undefined,
          onClick: run,
        }}
      >
        <div className={styles.container}>
          <FormFieldFrame
            label={LABELS.zoneName}
            htmlFor="shipping-zone-edit-name"
            hint={!name.trim() ? LABELS.enterZoneName : undefined}
          >
            <Input
              id="shipping-zone-edit-name"
              maxLength={120}
              value={name}
              onChange={handleNameChange}
              // eslint-disable-next-line jsx-a11y/no-autofocus -- intentional: this control lives in a dialog/popover that opened from a user action, where moving focus into the panel is the expected behaviour
              autoFocus
              placeholder={LABELS.zoneName}
            />
          </FormFieldFrame>
          <FormFieldFrame
            label={LABELS.states}
            htmlFor="shipping-zone-edit-states"
            hint={LABELS.zoneStatesHint}
          >
            <Input
              id="shipping-zone-edit-states"
              maxLength={1000}
              value={states}
              onChange={handleStatesChange}
              placeholder={LABELS.states}
            />
          </FormFieldFrame>
          <FormFieldFrame
            label={LABELS.pincodePrefixes}
            htmlFor="shipping-zone-edit-prefixes"
            hint={LABELS.zonePincodePrefixesHint}
          >
            <Input
              id="shipping-zone-edit-prefixes"
              maxLength={1000}
              value={pincodePrefixes}
              onChange={handlePincodePrefixesChange}
              placeholder={LABELS.pincodePrefixes}
            />
          </FormFieldFrame>
          {errorMessage}
        </div>
      </StatusDialog>
    </>
  );
}
