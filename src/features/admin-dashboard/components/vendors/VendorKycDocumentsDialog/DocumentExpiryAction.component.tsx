"use client";

import { CalendarClock } from "lucide-react";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { FormFieldFrame } from "@/shared/components/forms";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { useDocumentExpiry } from "../../../hooks/vendors/useDocumentExpiry.hook";
import { AdminConfirmAction } from "../../shared/AdminConfirmAction.component";
import { AdminFormAction } from "../../shared/AdminFormAction.component";
import { vendorKycDocumentsDialogStyles as styles } from "../../../styles/vendors/vendorKycDocumentsDialog.styles";

const copy = adminCustomerControlsLabels.expiry;

interface DocumentExpiryActionProps {
  vendorId: string;
  documentId: string;
  expiresAt: string | null | undefined;
  onChanged: () => void;
}

/** When a document lapses, and a way to set or clear the date. The store and admins are reminded as it nears. */
export function DocumentExpiryAction({
  vendorId,
  documentId,
  expiresAt,
  onChanged,
}: DocumentExpiryActionProps) {
  const action = useDocumentExpiry(vendorId, documentId, expiresAt, onChanged);
  const expired = Boolean(
    expiresAt && expiresAt < new Date().toISOString().slice(0, 10),
  );
  return (
    <div className={styles.expiryRow}>
      <span className={expired ? styles.expiryExpired : styles.expiryText}>
        {copy.column}: {expiresAt ? formatDate(expiresAt) : copy.none}
        {expired ? ` · ${copy.expired}` : ""}
      </span>
      <div className={styles.expiryActions}>
        <AdminFormAction
          inline
          label={copy.set}
          icon={CalendarClock}
          dialogTone="brand"
          tone="neutral"
          size="sm"
          triggerClassName={styles.expiryButton}
          title={copy.setTitle}
          description={copy.setBody}
          confirmDisabledHint={action.valid ? undefined : copy.date}
          onOpen={action.reset}
          onConfirm={action.save}
        >
          <FormFieldFrame label={copy.date} htmlFor={`expiry-${documentId}`}>
            <DateTimePicker
              id={`expiry-${documentId}`}
              mode="date"
              value={action.date}
              onChange={action.changeDate}
            />
          </FormFieldFrame>
        </AdminFormAction>
        {expiresAt ? (
          <AdminConfirmAction
            inline
            label={copy.clear}
            dialogVariant="warning"
            tone="neutral"
            triggerClassName={styles.expiryButton}
            title={copy.clear}
            description={copy.setBody}
            onConfirm={action.clear}
          />
        ) : null}
      </div>
    </div>
  );
}
