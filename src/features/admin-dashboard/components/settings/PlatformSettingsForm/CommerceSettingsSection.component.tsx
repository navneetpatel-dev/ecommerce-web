"use client";

import type { ChangeEvent } from "react";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { LABELS } from "@/shared/constants/labels";
import { AutoApproveField } from "./AutoApproveField.component";
import type { PlatformSettings } from "../../../hooks/settings/usePlatformSettingsForm.hook";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";

interface CommerceSettingsSectionProps {
  form: PlatformSettings;
  onCommissionRateChange: (value: number) => void;
  onTcsRateChange: (value: number) => void;
  onTdsRateChange: (value: number) => void;
  onTds194oExemptionThresholdChange: (value: number) => void;
  onCommissionGstRateChange: (value: number) => void;
  onPlatformGstinChange: (value: string) => void;
  onPlatformLegalNameChange: (value: string) => void;
  onPlatformStateChange: (value: string) => void;
  onAutoApproveChange: (value: boolean) => void;
  onAutoApproveReviewsChange: (value: boolean) => void;
  onAutoApproveQuestionsChange: (value: boolean) => void;
}

export function CommerceSettingsSection({
  form,
  onCommissionRateChange,
  onTcsRateChange,
  onTdsRateChange,
  onTds194oExemptionThresholdChange,
  onCommissionGstRateChange,
  onPlatformGstinChange,
  onPlatformLegalNameChange,
  onPlatformStateChange,
  onAutoApproveChange,
  onAutoApproveReviewsChange,
  onAutoApproveQuestionsChange,
}: CommerceSettingsSectionProps) {
  const handleCommissionRateChange = (value: number | undefined) =>
    onCommissionRateChange(value ?? 0);
  const handleTcsRateChange = (value: number | undefined) =>
    onTcsRateChange(value ?? 0);
  const handleTdsRateChange = (value: number | undefined) =>
    onTdsRateChange(value ?? 0);
  const handleTds194oExemptionThresholdChange = (value: number | undefined) =>
    onTds194oExemptionThresholdChange(value ?? 0);
  const handleCommissionGstRateChange = (value: number | undefined) =>
    onCommissionGstRateChange(value ?? 18);
  const handlePlatformLegalNameChange = (
    event: ChangeEvent<HTMLInputElement>,
  ) => onPlatformLegalNameChange(event.target.value);
  const handlePlatformGstinChange = (event: ChangeEvent<HTMLInputElement>) =>
    onPlatformGstinChange(event.target.value);
  const handlePlatformStateChange = (event: ChangeEvent<HTMLInputElement>) =>
    onPlatformStateChange(event.target.value);

  return (
    <FormSection
      title={LABELS.settingsCommerce}
      hint={LABELS.settingsCommerceHint}
      columns={3}
    >
      <FormFieldFrame label={LABELS.defaultCommissionRate}>
        <NumberInput
          value={form.defaultCommissionRate}
          min={0}
          max={100}
          step={0.5}
          suffix="%"
          onChange={handleCommissionRateChange}
        />
      </FormFieldFrame>
      <FormFieldFrame label={LABELS.tcsRatePercent} hint={LABELS.tcsRateHint}>
        <NumberInput
          value={form.tcsRatePercent}
          min={0}
          max={100}
          step={0.1}
          suffix="%"
          onChange={handleTcsRateChange}
        />
      </FormFieldFrame>
      <FormFieldFrame label={LABELS.tdsRatePercent} hint={LABELS.tdsRateHint}>
        <NumberInput
          value={form.tdsRatePercent}
          min={0}
          max={100}
          step={0.1}
          suffix="%"
          onChange={handleTdsRateChange}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.tds194oExemptionThreshold}
        hint={LABELS.tds194oExemptionThresholdHint}
      >
        <NumberInput
          value={form.tds194oExemptionThreshold}
          min={0}
          step={10000}
          prefix={CURRENCY_SYMBOL}
          onChange={handleTds194oExemptionThresholdChange}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.commissionGstRatePercent}
        hint={LABELS.commissionGstRateHint}
      >
        <NumberInput
          value={form.commissionGstRatePercent ?? 18}
          min={0}
          max={100}
          step={0.5}
          suffix="%"
          onChange={handleCommissionGstRateChange}
        />
      </FormFieldFrame>
      <FormFieldFrame label={LABELS.platformLegalName}>
        <Input
          maxLength={200}
          value={form.platformLegalName ?? ""}
          onChange={handlePlatformLegalNameChange}
        />
      </FormFieldFrame>
      <FormFieldFrame
        label={LABELS.platformGstin}
        hint={LABELS.platformGstinHint}
      >
        <Input
          maxLength={15}
          value={form.platformGstin ?? ""}
          onChange={handlePlatformGstinChange}
        />
      </FormFieldFrame>
      <FormFieldFrame label={LABELS.platformState}>
        <Input
          maxLength={64}
          value={form.platformState ?? ""}
          onChange={handlePlatformStateChange}
        />
      </FormFieldFrame>
      <AutoApproveField
        label={LABELS.autoApproveProducts}
        hint={LABELS.autoApproveProductsHint}
        value={form.autoApproveProducts}
        onChange={onAutoApproveChange}
      />
      <AutoApproveField
        label={LABELS.autoApproveReviews}
        hint={LABELS.autoApproveReviewsHint}
        value={form.autoApproveReviews !== false}
        onChange={onAutoApproveReviewsChange}
      />
      <AutoApproveField
        label={LABELS.autoApproveQuestions}
        hint={LABELS.autoApproveQuestionsHint}
        value={form.autoApproveQuestions !== false}
        onChange={onAutoApproveQuestionsChange}
      />
    </FormSection>
  );
}
