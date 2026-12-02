"use client";

import { Button } from "@/shared/components/ui/button";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { Plus, TicketPercent } from "lucide-react";
import {
  CreateCouponForm,
  type CouponFormInput,
} from "@/features/admin-dashboard";
import { LABELS } from "@/shared/constants/labels";
import { FormError } from "@/shared/components/forms/FormError.component";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatInrAmount } from "@/shared/utils/formatting/orderFormat";
import type { UseFormReturn } from "react-hook-form";
import { couponsHeaderSectionStyles } from "../../../styles/coupons/vendorCouponsView.styles";

interface CouponsHeaderSectionProps {
  /** Null until the server total arrives; the summary line is hidden meanwhile. */
  absorbedDiscountTotal: number | null;
  open: boolean;
  setOpen: (open: boolean) => void;
  form: UseFormReturn<CouponFormInput>;
  isPending: boolean;
  formLevelError?: string | null;
  onSubmit: (data: CouponFormInput) => void;
  vendorId?: string | null;
}

/** Heading + absorbed-discounts summary + create-coupon dialog (Rule 3). */
export function CouponsHeaderSection(props: CouponsHeaderSectionProps) {
  const {
    absorbedDiscountTotal,
    open,
    setOpen,
    form,
    isPending,
    formLevelError = null,
    onSubmit,
    vendorId = null,
  } = props;

  const handleOpenDialog = () => setOpen(true);

  const summaryCopy =
    absorbedDiscountTotal == null
      ? null
      : formatLabel(LABELS.absorbedDiscountsSummary, {
          amount: formatInrAmount(absorbedDiscountTotal),
        });

  const handleInvalidSubmit = () => {
    void form.trigger();
  };

  return (
    <div className={couponsHeaderSectionStyles.header}>
      <div className={couponsHeaderSectionStyles.titleGroup}>
        <h2 className={couponsHeaderSectionStyles.heading}>{LABELS.coupons}</h2>
        {summaryCopy ? (
          <p className={couponsHeaderSectionStyles.summary}>
            {summaryCopy} ({LABELS.absorbedThisPeriod})
          </p>
        ) : null}
      </div>
      <ButtonGroup>
        <AppDialog
          open={open}
          onOpenChange={setOpen}
          trigger={
            <Button
              type="button"
              size="sm"
              fullWidth="mobile"
              onClick={handleOpenDialog}
            >
              <Plus aria-hidden /> {LABELS.createVendorCoupon}
            </Button>
          }
          icon={TicketPercent}
          eyebrow="Vendor promotions"
          title={LABELS.createVendorCoupon}
          description="Create a discount coupon for your store products."
          size="xl"
          submitting={isPending}
          dirty={form.formState.isDirty}
          hideFooter
        >
          <AppDialogSection
            title="Coupon details"
            hint="Set coupon code, discount value, and schedule."
            icon={TicketPercent}
          >
            <form onSubmit={form.handleSubmit(onSubmit, handleInvalidSubmit)}>
              <CreateCouponForm
                form={form}
                isPending={isPending}
                vendorMode
                vendorId={vendorId}
              />
              <FormError
                error={formLevelError}
                fallback={LABELS.couldNotCreateCoupon}
              />
            </form>
          </AppDialogSection>
        </AppDialog>
      </ButtonGroup>
    </div>
  );
}
