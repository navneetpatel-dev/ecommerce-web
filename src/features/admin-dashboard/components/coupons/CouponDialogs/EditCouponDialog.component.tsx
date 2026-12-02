"use client";

import { TicketPercent } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import { LABELS } from "@/shared/constants/labels";
import type { Coupon } from "@/shared/api/types";
import { CreateCouponForm } from "../CreateCouponForm.component";
import { useEditCoupon } from "../../../hooks/coupons/useEditCoupon.hook";
import type { CouponFormInput } from "../../../schemas/coupons/coupons.schema";
import { couponDialogStyles as styles } from "../../../styles/coupons/couponDialogs.styles";

interface EditCouponDialogProps {
  coupon: Coupon;
  onClose: () => void;
  onSave: (values: CouponFormInput, coupon: Coupon) => Promise<unknown>;
  vendorMode?: boolean;
  vendorId?: string | null;
}

export function EditCouponDialog({
  coupon,
  onClose,
  onSave,
  vendorMode = false,
  vendorId = null,
}: EditCouponDialogProps) {
  const edit = useEditCoupon(coupon, onSave, onClose);
  const handleOpenChange = (open: boolean) => {
    if (!open) onClose();
  };
  return (
    <AppDialog
      open
      onOpenChange={handleOpenChange}
      icon={TicketPercent}
      eyebrow="Coupons & discounts"
      title={LABELS.editCoupon}
      description={
        vendorMode ? LABELS.couponEditNeedsApproval : `Editing ${coupon.code}`
      }
      size="xl"
      submitting={edit.isPending}
      hideFooter
    >
      <AppDialogSection
        title="Coupon configuration"
        hint={edit.keptTiersNote ?? "Update discount rules, limits, and dates."}
        icon={TicketPercent}
      >
        {edit.keptTiersNote ? (
          <p className={styles.keptTiersNote}>{edit.keptTiersNote}</p>
        ) : null}
        <form onSubmit={edit.onSubmit}>
          <CreateCouponForm
            form={edit.form}
            isPending={edit.isPending}
            vendorMode={vendorMode}
            vendorId={vendorId}
            submitLabel={LABELS.saveCoupon}
            editing
            lockCodeAndType={coupon.usedCount > 0}
          />
          <FormError
            error={edit.formLevelError}
            fallback={LABELS.couldNotSaveCoupon}
          />
        </form>
      </AppDialogSection>
    </AppDialog>
  );
}
