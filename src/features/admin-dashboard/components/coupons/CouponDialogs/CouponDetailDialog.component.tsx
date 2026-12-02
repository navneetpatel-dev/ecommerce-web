"use client";

import { TicketPercent } from "lucide-react";
import { RecordDetailObjectView } from "@/shared/components/dialogs/RecordDetailObjectView.component";
import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import { RecordDetailCopyButton } from "@/shared/components/dialogs/RecordDetailCopyButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { Button } from "@/shared/components/ui/button";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import { formatDateTime } from "@/shared/utils/formatting/formatDate";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type { Coupon } from "@/shared/api/types";
import {
  couponRestrictionLabel,
  couponScopeLabel,
  couponTypeLabel,
  couponValueLabel,
} from "../../../utils/coupons/couponSummary";
import { couponDialogStyles as styles } from "../../../styles/coupons/couponDialogs.styles";

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className={styles.detailRow}>
      <dt className={styles.detailLabel}>{label}</dt>
      <dd className={styles.detailValue}>{value}</dd>
    </div>
  );
}

export function CouponDetailDialog({
  coupon,
  onClose,
}: {
  coupon: Coupon | null;
  onClose: () => void;
}) {
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };
  return (
    <AppDialog
      open={Boolean(coupon)}
      onOpenChange={handleOpenChange}
      icon={TicketPercent}
      eyebrow="Coupon details"
      title={coupon?.code ?? "Coupon"}
      headerExtra={
        coupon ? (
          <>
            <StatusBadge status={coupon.status} />
            <RecordDetailCopyButton value={coupon.id} label="Copy coupon ID" />
          </>
        ) : undefined
      }
      size="xl"
      footer={
        <div className="flex justify-end">
          <Button
            type="button"
            variant="outline"
            className="rounded-xl"
            onClick={onClose}
          >
            {LABELS.done}
          </Button>
        </div>
      }
    >
      {coupon ? (
        <AppDialogSection
          title="Configuration & limits"
          hint="Discount rules, restrictions, and validity window."
          icon={TicketPercent}
        >
          <dl className={styles.detailList}>
            <Row
              label={LABELS.status}
              value={<StatusBadge status={coupon.status} />}
            />
            {coupon.rejectionNote ? (
              <Row
                label={LABELS.rejectionReason}
                value={coupon.rejectionNote}
              />
            ) : null}
            <Row label={LABELS.couponType} value={couponTypeLabel(coupon)} />
            <Row label={LABELS.couponValue} value={couponValueLabel(coupon)} />
            <Row
              label={LABELS.maxDiscountCap}
              value={
                coupon.maxDiscountCap == null
                  ? "—"
                  : formatInr(coupon.maxDiscountCap)
              }
            />
            <Row
              label={LABELS.minOrderValue}
              value={
                coupon.minOrderValue == null
                  ? "—"
                  : formatInr(coupon.minOrderValue)
              }
            />
            <Row label={LABELS.minQuantity} value={coupon.minQuantity ?? "—"} />
            <Row
              label={LABELS.applicableScope}
              value={couponScopeLabel(coupon)}
            />
            <Row
              label={LABELS.userRestriction}
              value={couponRestrictionLabel(coupon)}
            />
            <Row
              label={LABELS.usageLimitTotal}
              value={coupon.usageLimitTotal ?? LABELS.usageUnlimited}
            />
            <Row
              label={LABELS.usageLimitPerUser}
              value={coupon.usageLimitPerUser ?? LABELS.usageUnlimited}
            />
            <Row
              label={LABELS.showInOffers}
              value={coupon.showInOffers === false ? LABELS.no : LABELS.yes}
            />
            <Row
              label={LABELS.stackable}
              value={coupon.stackable ? LABELS.yes : LABELS.no}
            />
            <Row
              label={LABELS.startDate}
              value={formatDateTime(coupon.startDate)}
            />
            <Row
              label={LABELS.endDate}
              value={formatDateTime(coupon.endDate)}
            />
          </dl>
          <RecordDetailRelations
            record={coupon as unknown as Record<string, unknown>}
          />
          <RecordDetailObjectView
            fieldKey="applicableScope"
            value={coupon.applicableScope as unknown as Record<string, unknown>}
          />
          {coupon.excludedItems && (
            <RecordDetailObjectView
              fieldKey="excludedItems"
              value={coupon.excludedItems as unknown as Record<string, unknown>}
            />
          )}
          {coupon.userRestriction && (
            <RecordDetailObjectView
              fieldKey="userRestriction"
              value={
                coupon.userRestriction as unknown as Record<string, unknown>
              }
            />
          )}
          {coupon.config && (
            <RecordDetailObjectView fieldKey="config" value={coupon.config} />
          )}
        </AppDialogSection>
      ) : null}
    </AppDialog>
  );
}
