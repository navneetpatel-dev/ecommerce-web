"use client";

import { useState } from "react";
import type { UseFormReturn } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { Plus, Bell, Layers, TicketPercent } from "lucide-react";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { CouponCreateFields } from "./CouponCreateFields.component";
import { FormError } from "@/shared/components/forms/FormError.component";
import type { CouponFormInput } from "../../../schemas/coupons/coupons.schema";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { useNotifyCouponAlerts } from "../../../hooks/coupons/useNotifyCouponAlerts.hook";
import { BulkGenerateDialog } from "./BulkGenerateDialog.component";
import { couponsPageHeaderStyles as styles } from "../../../styles/coupons/couponsPageHeader.styles";
import { adminHeaderLayoutStyles as layoutStyles } from "../../../styles/shared/adminHeaderLayout.styles";

interface CouponsPageHeaderProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: UseFormReturn<CouponFormInput>;
  onSubmit: (data: CouponFormInput) => void;
  isPending: boolean;
  formLevelError?: string | null;
  hideTitle?: boolean;
  vendorMode?: boolean;
  ownerId?: string;
  onOwnerChange?: (id: string) => void;
}

export function CouponsPageHeader(props: CouponsPageHeaderProps) {
  const {
    open,
    setOpen,
    form,
    onSubmit,
    isPending,
    formLevelError = null,
    hideTitle = false,
    vendorMode = false,
    ownerId = "",
    onOwnerChange,
  } = props;
  const [bulkOpen, setBulkOpen] = useState(false);
  const [alertConfirmOpen, setAlertConfirmOpen] = useState(false);
  const notifyAlerts = useNotifyCouponAlerts();

  const openAlertConfirm = () => setAlertConfirmOpen(true);
  const handleConfirmNotifyAlerts = () => {
    notifyAlerts.mutate(undefined, {
      onSuccess: () => setAlertConfirmOpen(false),
    });
  };
  const openBulkGenerate = () => setBulkOpen(true);

  const submitWithValidation = (data: CouponFormInput) => {
    onSubmit(data);
  };

  const handleInvalidSubmit = () => {
    void form.trigger();
  };

  const actionButtons = (
    <div className="flex items-center gap-1.5 sm:gap-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        loading={notifyAlerts.isPending}
        onClick={openAlertConfirm}
        aria-label={LABELS.runCouponAlerts}
        title={LABELS.runCouponAlerts}
        className="h-9 w-9 max-sm:w-11 p-0 sm:w-auto sm:px-3 gap-1.5"
      >
        <Bell className="size-4" aria-hidden />
        <span className={layoutStyles.createLabelDesktop}>
          {LABELS.runCouponAlerts}
        </span>
      </Button>
      <StatusDialog
        open={alertConfirmOpen}
        onOpenChange={setAlertConfirmOpen}
        variant="info"
        icon={Bell}
        title="Send coupon alerts?"
        description="This will send active coupon notifications to eligible customers. Do you want to continue?"
        primaryAction={{
          label: LABELS.runCouponAlerts,
          onClick: handleConfirmNotifyAlerts,
          loading: notifyAlerts.isPending,
        }}
        secondaryAction={{
          label: "Cancel",
          onClick: () => setAlertConfirmOpen(false),
          disabled: notifyAlerts.isPending,
        }}
      />
      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={openBulkGenerate}
        aria-label={LABELS.bulkGenerate}
        title={LABELS.bulkGenerate}
        className="h-9 w-9 max-sm:w-11 p-0 sm:w-auto sm:px-3 gap-1.5"
      >
        <Layers className="size-4" aria-hidden />
        <span className={layoutStyles.createLabelDesktop}>
          {LABELS.bulkGenerate}
        </span>
      </Button>
      <BulkGenerateDialog open={bulkOpen} setOpen={setBulkOpen} />

      <AppDialog
        open={open}
        onOpenChange={setOpen}
        trigger={
          <Button size="sm" className={layoutStyles.createButton}>
            <Plus className="size-4" aria-hidden />
            <span className={layoutStyles.createLabelMobile}>Create</span>
            <span className={layoutStyles.createLabelDesktop}>
              {LABELS.createCoupon}
            </span>
          </Button>
        }
        icon={TicketPercent}
        title={LABELS.createCoupon}
        description="Configure discount type, usage limits, and eligibility rules."
        size="xl"
        submitting={isPending}
        dirty={form.formState.isDirty}
        hideFooter
      >
        <form
          onSubmit={form.handleSubmit(
            submitWithValidation,
            handleInvalidSubmit,
          )}
          className={styles.form}
        >
          <CouponCreateFields
            form={form}
            isPending={isPending}
            vendorMode={vendorMode}
            ownerId={ownerId}
            onOwnerChange={onOwnerChange}
          />
          <FormError
            error={formLevelError}
            fallback={LABELS.couldNotCreateCoupon}
          />
        </form>
      </AppDialog>
    </div>
  );

  return (
    <div className={hideTitle ? "space-y-2" : styles.root}>
      {hideTitle ? (
        actionButtons
      ) : (
        <div className={layoutStyles.headerRow}>
          <h1 className={layoutStyles.title}>{LABELS.coupons}</h1>
          {actionButtons}
        </div>
      )}
      {notifyAlerts.isSuccess ? (
        <p className={styles.statusMuted} aria-live="polite">
          {(notifyAlerts.data?.notified ?? 0) > 0
            ? formatLabel(LABELS.couponAlertsSent, {
                count: String(notifyAlerts.data?.notified ?? 0),
              })
            : LABELS.couponAlertsNoneSent}
        </p>
      ) : null}
      {notifyAlerts.isError ? (
        <p className={styles.statusError} role="alert">
          {LABELS.couponAlertsFailed}
        </p>
      ) : null}
    </div>
  );
}
