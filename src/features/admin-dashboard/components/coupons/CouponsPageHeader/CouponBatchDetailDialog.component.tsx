"use client";

import { Layers } from "lucide-react";
import { ViewDetailsDialog } from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { RecordDetailObjectView } from "@/shared/components/dialogs/RecordDetailObjectView.component";
import { RecordDetailCopyButton } from "@/shared/components/dialogs/RecordDetailCopyButton.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { useCouponBatchActions } from "../../../hooks/coupons/useCouponBatchActions.hook";
import { couponDialogStyles } from "../../../styles/coupons/couponDialogs.styles";
import type { CouponBatch } from "@/shared/api/types";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import { toDisplayAmount } from "@/shared/utils/formatting/displayAmount";
import { couponsPageHeaderStyles } from "../../../styles/coupons/couponsPageHeader.styles";
import { COUPON_TYPES } from "../../../constants/coupons/constants";
import {
  couponTypeLabel,
  couponValueLabel,
} from "../../../utils/coupons/couponSummary";

interface CouponBatchDetailDialogProps {
  batchDetail: CouponBatch | null;
  onClose: () => void;
  onShowBatch?: (batch: { id: string; name: string } | null) => void;
}

function summarizeCouponRules(config: CouponBatch["templateCouponConfig"]) {
  const type = COUPON_TYPES.find((item) => item.value === config.type)?.value;
  if (!type) return config;

  const value =
    typeof config.value === "number" || typeof config.value === "string"
      ? toDisplayAmount(config.value)
      : null;

  return {
    ...config,
    type: couponTypeLabel({ type }),
    value: value === null ? config.value : couponValueLabel({ type, value }),
  };
}

export function CouponBatchDetailDialog({
  batchDetail,
  onClose,
  onShowBatch,
}: CouponBatchDetailDialogProps) {
  const actions = useCouponBatchActions(batchDetail);
  const showInList = () => {
    if (batchDetail)
      onShowBatch?.({ id: batchDetail.id, name: batchDetail.name });
    onClose();
  };
  const handleOpenChange = (next: boolean) => {
    if (!next) onClose();
  };

  return (
    <ViewDetailsDialog
      open={Boolean(batchDetail)}
      onOpenChange={handleOpenChange}
      icon={Layers}
      title={batchDetail?.name ?? LABELS.couponBatches}
      description="Generated codes, redemptions, and batch controls."
      headerExtra={
        batchDetail ? (
          <RecordDetailCopyButton
            value={batchDetail.id}
            label="Copy batch ID"
          />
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
      {batchDetail ? (
        <div className={couponsPageHeaderStyles.batchStack3}>
          <RecordDetailObjectView
            fieldKey="couponRules"
            value={summarizeCouponRules(batchDetail.templateCouponConfig)}
          />
          <dl
            data-dialog-section="surface"
            className={couponsPageHeaderStyles.batchDl}
          >
            <div className={couponsPageHeaderStyles.batchRow}>
              <dt className={couponsPageHeaderStyles.batchDt}>
                {LABELS.batchGeneratedCount}
              </dt>
              <dd className={couponsPageHeaderStyles.batchDd}>
                {batchDetail.generatedCount}
              </dd>
            </div>
            <div className={couponsPageHeaderStyles.batchRow}>
              <dt className={couponsPageHeaderStyles.batchDt}>
                {LABELS.batchRedemptions}
              </dt>
              <dd className={couponsPageHeaderStyles.batchDd}>
                {batchDetail.redemptionCount ?? 0}
              </dd>
            </div>
            <div className={couponsPageHeaderStyles.batchRow}>
              <dt className={couponsPageHeaderStyles.batchDt}>
                {LABELS.batchDiscountImpact}
              </dt>
              <dd className={couponsPageHeaderStyles.batchDd}>
                {formatInr(batchDetail.discountTotal)}
              </dd>
            </div>
            <div className={couponsPageHeaderStyles.batchRow}>
              <dt className={couponsPageHeaderStyles.batchDt}>
                {LABELS.batchRevenueImpact}
              </dt>
              <dd className={couponsPageHeaderStyles.batchDd}>
                {formatInr(batchDetail.revenueImpact)}
              </dd>
            </div>
          </dl>
          {actions.statusMessage ? (
            <p role="status" className={couponDialogStyles.batchStatusMessage}>
              {actions.statusMessage}
            </p>
          ) : null}
          {actions.statusError ? (
            <p role="alert" className={couponDialogStyles.batchStatusError}>
              {actions.statusError}
            </p>
          ) : null}
          <div className={couponDialogStyles.actions}>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={actions.exportCodes}
            >
              {LABELS.exportBatchCodes}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={actions.pause}
              disabled={actions.isPending}
            >
              {LABELS.pauseBatch}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={actions.resume}
              disabled={actions.isPending}
            >
              {LABELS.resumeBatch}
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={showInList}
            >
              {LABELS.showBatchInList}
            </Button>
          </div>
          <ul
            data-dialog-section={
              batchDetail.codes?.length ? "surface" : undefined
            }
            className={couponsPageHeaderStyles.batchCodesList}
          >
            {(batchDetail.codes ?? []).map((code) => (
              <li key={code} className={couponsPageHeaderStyles.batchCodeItem}>
                {code}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </ViewDetailsDialog>
  );
}
