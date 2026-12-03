"use client";

import { TicketPercent } from "lucide-react";
import { RecordDetailObjectView } from "@/shared/components/dialogs/RecordDetailObjectView.component";
import { RecordDetailRelations } from "@/shared/components/dialogs/RecordDetailRelations.component";
import { RecordDetailCopyButton } from "@/shared/components/dialogs/RecordDetailCopyButton.component";
import {
  ViewDetailsDialog,
  ViewDetailsFacts,
  ViewDetailsSection,
} from "@/shared/components/dialogs/ViewDetailsDialog.component";
import { Button } from "@/shared/components/ui/button";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import type { Coupon } from "@/shared/api/types";
import { couponDetailSections } from "../../../utils/coupons/couponDetailSections";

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
  const sections = coupon ? couponDetailSections(coupon) : null;
  return (
    <ViewDetailsDialog
      open={Boolean(coupon)}
      onOpenChange={handleOpenChange}
      icon={TicketPercent}
      title={coupon?.code ?? "Coupon"}
      description="Discount rules, restrictions, and validity window."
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
      {coupon && sections ? (
        <>
          <ViewDetailsSection title="Discount">
            <ViewDetailsFacts summary facts={sections.discount} />
          </ViewDetailsSection>
          <ViewDetailsSection title="Eligibility and restrictions">
            <ViewDetailsFacts facts={sections.eligibility} />
          </ViewDetailsSection>
          <ViewDetailsSection title="Validity and usage">
            <ViewDetailsFacts facts={sections.validity} />
          </ViewDetailsSection>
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
        </>
      ) : null}
    </ViewDetailsDialog>
  );
}
