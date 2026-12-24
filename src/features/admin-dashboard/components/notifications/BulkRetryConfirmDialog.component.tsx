"use client";

import { useState, type ChangeEvent } from "react";
import { RotateCcw } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import {
  notificationsApi,
  type NotificationLogFilters,
} from "../../api/notifications/notifications.api";
import { BulkRetryPreview } from "./BulkRetryPreview.component";
import { useBulkResendPreview } from "../../hooks/notifications/useBulkResendPreview.hook";

interface BulkRetryConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: NotificationLogFilters;
  onSuccess: (summary: string) => void;
}

export function BulkRetryConfirmDialog({
  open,
  onOpenChange,
  filters,
  onSuccess,
}: BulkRetryConfirmDialogProps) {
  const [includeStuck, setIncludeStuck] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const {
    preview,
    loading,
    error: previewError,
  } = useBulkResendPreview(open, filters, includeStuck);

  const handleConfirm = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const res = await notificationsApi.bulkResend({
        referenceId: filters.referenceId,
        type: filters.type,
        errorCategory: filters.errorCategory,
        includeStuckPending: includeStuck,
      });
      onSuccess(
        res.attempted === 0
          ? "No failed or stuck emails matched the current filters."
          : `Requeued ${res.requeued} of ${res.attempted} emails.`,
      );
      onOpenChange(false);
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to requeue emails."));
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (!submitting) onOpenChange(next);
  };
  const handleCancel = () => onOpenChange(false);
  const handleIncludeStuck = (event: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    setIncludeStuck(event.target.checked);
  };
  const shownError = error ?? previewError;

  return (
    <StatusDialog
      open={open}
      onOpenChange={handleOpenChange}
      variant="warning"
      icon={RotateCcw}
      size="wide"
      title="Retry failed & stuck emails"
      description={
        <>
          Review what will be requeued through BullMQ. Retrying clears bounce
          suppressions for matched recipients, increments <code>attempts</code>,
          and resets status to <code>PENDING</code>.
        </>
      }
      secondaryAction={{
        label: "Cancel",
        disabled: submitting,
        onClick: handleCancel,
      }}
      primaryAction={{
        label: `Requeue ${preview?.totalEligible ?? 0} emails`,
        loading: submitting,
        disabled: loading || submitting || !preview?.totalEligible,
        onClick: handleConfirm,
      }}
    >
      <div className="space-y-4">
        <label className="inline-flex items-center gap-2 text-caption font-medium text-ink cursor-pointer">
          <input
            type="checkbox"
            disabled={loading || submitting}
            checked={includeStuck}
            onChange={handleIncludeStuck}
          />
          <span>Include stuck PENDING emails older than 15 minutes</span>
        </label>

        <BulkRetryPreview loading={loading} preview={preview} />

        {shownError ? (
          <p role="alert" className="text-caption font-medium text-danger">
            {shownError}
          </p>
        ) : null}
      </div>
    </StatusDialog>
  );
}
