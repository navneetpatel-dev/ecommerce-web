"use client";

import { Controller } from "react-hook-form";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import {
  FormFieldFrame,
  FormSection,
  FormStack,
} from "@/shared/components/forms";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { appDialogStyles } from "@/shared/styles/dialogs/appDialog.styles";
import { Layers } from "lucide-react";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { CreateCouponForm } from "../CreateCouponForm.component";
import { LABELS } from "@/shared/constants/labels";
import { useBulkCouponGeneration } from "../../../hooks/coupons/useBulkCouponGeneration.hook";
import { useDiscardChangesGuard } from "@/shared/hooks/dialogs/useDiscardChangesGuard.hook";
import { DiscardChangesDialog } from "@/shared/components/dialogs/DiscardChangesDialog.component";
import { bulkGenerateDialogStyles as styles } from "../../../styles/coupons/bulkGenerateDialog.styles";

interface BulkGenerateDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function BulkGenerateDialog({ open, setOpen }: BulkGenerateDialogProps) {
  const bulk = useBulkCouponGeneration(() => setOpen(false));
  const guard = useDiscardChangesGuard(bulk.isDirty);

  const performClose = () => {
    bulk.closeAndReset();
    setOpen(false);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) {
      setOpen(true);
      return;
    }
    if (bulk.isPending) return;
    guard.requestClose(performClose);
  };

  const handleCancel = () => handleOpenChange(false);

  const footer = (
    <div className={appDialogStyles.actions}>
      <Button
        type="button"
        variant="outline"
        className={appDialogStyles.cancel}
        disabled={bulk.isPending}
        onClick={handleCancel}
      >
        {LABELS.cancel}
      </Button>
      <DisabledActionHint
        disabled={!bulk.canBulk}
        message={LABELS.bulkGenerateHint}
        className={appDialogStyles.submitWrap}
      >
        <Button
          type="button"
          className={appDialogStyles.submit}
          loading={bulk.isPending}
          disabled={!bulk.canBulk || bulk.isPending}
          onClick={bulk.submit}
        >
          {LABELS.bulkGenerateAction}
        </Button>
      </DisabledActionHint>
    </div>
  );

  const countFieldChange = (value: number | undefined) => {
    bulk.bulkMetaForm.setValue("count", value ?? 1, {
      shouldValidate: true,
    });
  };

  return (
    <>
      <AppDialog
        open={open}
        onOpenChange={handleOpenChange}
        icon={Layers}
        title={LABELS.bulkGenerateTitle}
        description="Generate unique coupon codes that share a template."
        size="xl"
        submitting={bulk.isPending}
        footer={footer}
      >
        <FormStack>
          <FormSection
            title={LABELS.bulkCouponMetaSection}
            hint={LABELS.bulkCouponMetaSectionHint}
          >
            <FormFieldFrame
              label={LABELS.bulkBatchName}
              htmlFor="bulk-name"
              className={styles.metaNameField}
              error={bulk.bulkMetaForm.formState.errors.name?.message}
            >
              <Input
                id="bulk-name"
                maxLength={120}
                {...bulk.bulkMetaForm.register("name")}
              />
            </FormFieldFrame>
            <FormFieldFrame label={LABELS.bulkCount} htmlFor="bulk-count">
              <Controller
                name="count"
                control={bulk.bulkMetaForm.control}
                render={({ field }) => (
                  <NumberInput
                    id="bulk-count"
                    value={field.value}
                    min={1}
                    max={500}
                    step={1}
                    onChange={countFieldChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
            </FormFieldFrame>
            <FormFieldFrame
              label={LABELS.bulkPrefix}
              htmlFor="bulk-prefix"
              error={bulk.bulkMetaForm.formState.errors.prefix?.message}
            >
              <Input
                id="bulk-prefix"
                maxLength={8}
                {...bulk.bulkMetaForm.register("prefix")}
              />
            </FormFieldFrame>
          </FormSection>
          <CreateCouponForm
            form={bulk.templateForm}
            isPending={false}
            hideSubmit
            hideCodeField
            bulkTemplate
          />
          {bulk.errorMessage ? (
            <p className={styles.errorMessage} role="alert">
              {bulk.errorMessage}
            </p>
          ) : null}
        </FormStack>
      </AppDialog>
      <DiscardChangesDialog
        open={guard.confirmOpen}
        onOpenChange={guard.handleConfirmOpenChange}
        onDiscard={guard.confirmDiscard}
        onKeepEditing={guard.cancelDiscard}
      />
    </>
  );
}
