"use client";

import { Calendar } from "lucide-react";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { tryFormatDateTime } from "@/shared/utils/formatting/formatDate";
import { recordDetailDialogStyles as styles } from "../../styles/dialogs/dialogComponents.styles";
import { RecordDetailCopyButton } from "./RecordDetailCopyButton.component";

interface RecordDetailHeaderProps {
  record: Record<string, unknown>;
  title: string;
  hideStatus?: boolean;
  hideDate?: boolean;
}

function getRecordReference(
  record: Record<string, unknown>,
): { short: string; full: string } | null {
  const ref =
    record.returnReference ??
    record.orderReference ??
    record.reference ??
    record.code;
  if (typeof ref === "string" && ref.trim()) {
    const clean = ref.trim();
    return {
      short: clean.startsWith("#") ? clean : `#${clean}`,
      full: clean.replace(/^#/, ""),
    };
  }
  if (typeof record.id === "string" && record.id.trim()) {
    const clean = record.id.trim();
    return {
      short: "",
      full: clean,
    };
  }
  return null;
}

export function RecordDetailHeader({
  record,
  title,
  hideStatus,
  hideDate,
}: RecordDetailHeaderProps) {
  const reference = getRecordReference(record);
  const status =
    typeof record.status === "string"
      ? record.status
      : typeof record.paymentStatus === "string"
        ? record.paymentStatus
        : null;

  const dateValue = record.createdAt ?? record.sentAt ?? record.updatedAt;
  const formattedDate = dateValue ? tryFormatDateTime(dateValue) : null;

  return (
    <div className={styles.badgeRow}>
      {status && !hideStatus ? <StatusBadge status={status} /> : null}
      {typeof record.kind === "string" && record.kind.trim() ? (
        <span className="inline-flex items-center rounded-md bg-brand/10 px-2 py-0.5 text-caption font-semibold text-brand">
          {record.kind}
        </span>
      ) : null}
      {typeof record.submission === "string" && record.submission.trim() ? (
        <span className="inline-flex items-center rounded-md bg-paper px-2 py-0.5 text-caption font-medium text-ink-muted border border-line/60">
          {record.submission}
        </span>
      ) : null}
      {reference ? (
        <span className={styles.referenceBadge}>
          {reference.short && !title.includes(reference.short) && (
            <span>{reference.short}</span>
          )}
          <RecordDetailCopyButton
            value={reference.full}
            label={reference.short ? "Copy reference" : "Copy ID"}
          />
        </span>
      ) : null}
      {formattedDate && !hideDate ? (
        <span className={styles.dateBadge}>
          <Calendar className="size-3 text-ink-muted/70" aria-hidden />
          <span>{formattedDate}</span>
        </span>
      ) : null}
    </div>
  );
}
