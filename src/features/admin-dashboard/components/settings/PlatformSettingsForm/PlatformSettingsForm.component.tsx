"use client";

import { FormActions, FormStack } from "@/shared/components/forms";
import { FormError } from "@/shared/components/forms/FormError.component";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { PlatformSettings } from "../../../hooks/settings/usePlatformSettingsForm.hook";
import { PlatformSettingsHeader } from "./PlatformSettingsHeader.component";
import { CommerceSettingsSection } from "./CommerceSettingsSection.component";
import { FulfillmentSettingsSection } from "./FulfillmentSettingsSection.component";
import { SupportSettingsSection } from "./SupportSettingsSection.component";
import { CodSettingsSection } from "./CodSettingsSection.component";
import { WalletPointsSettingsSection } from "../WalletPointsSettingsSection.component";
import { ScheduledReportsSettingsSection } from "./ScheduledReportsSettingsSection.component";
import { MaintenanceSettingsSection } from "./MaintenanceSettingsSection.component";
import { WelcomeOfferSettingsSection } from "./WelcomeOfferSettingsSection.component";
import { GiftCardSettingsSection } from "./GiftCardSettingsSection.component";
import { platformSettingsFormStyles } from "../../../styles/settings/platformSettingsForm.styles";

interface PlatformSettingsFormProps {
  form: PlatformSettings;
  message?: string | null;
  saving?: boolean;
  saveError?: string | null;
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
  onReturnWindowChange: (value: number) => void;
  onPayoutCycleChange: (value: string) => void;
  onFreeShippingThresholdChange: (value: number) => void;
  onReturnShippingFeeChange: (value: number) => void;
  onRefundSlaBusinessDaysChange: (value: number) => void;
  onCriticalStockUnitsChange: (value: number) => void;
  onSupportEmailChange: (value: string) => void;
  onSupportHoursChange: (value: string) => void;
  onTicketReopenWindowDaysChange: (value: number) => void;
  onBugVerifyWindowDaysChange: (value: number) => void;
  onBugCloseWindowDaysChange: (value: number) => void;
  onCodEnabledChange: (value: boolean) => void;
  onCodMinOrderValueChange: (value: number) => void;
  onCodMaxOrderValueChange: (value: number | null) => void;
  onWalletRechargeEnabledChange: (value: boolean) => void;
  onWalletMinRechargeChange: (value: number) => void;
  onWalletMaxRechargeChange: (value: number) => void;
  onWalletMaxBalanceChange: (value: number) => void;
  onWalletRechargePresetsChange: (value: number[]) => void;
  onPromotionalPointsTtlDaysChange: (value: number) => void;
  onScheduledReportsEnabledChange: (value: boolean) => void;
  onScheduledReportsTypesChange: (value: string[]) => void;
  onScheduledReportsRecipientsChange: (value: string[]) => void;
  onScheduledReportsDayOfWeekChange: (value: number) => void;
  onScheduledReportsHourUtcChange: (value: number) => void;
  onMaintenanceEnabledChange: (value: boolean) => void;
  onMaintenanceMessageChange: (value: string) => void;
  onMaintenanceUntilChange: (value: string | null) => void;
  onWelcomeOfferEnabledChange: (value: boolean) => void;
  onWelcomeOfferPercentChange: (value: number) => void;
  onWelcomeOfferMaxDiscountChange: (value: number) => void;
  onWelcomeOfferMinOrderChange: (value: number) => void;
  onWelcomeOfferValidDaysChange: (value: number) => void;
  onGiftCardsEnabledChange: (value: boolean) => void;
  onGiftCardMinAmountChange: (value: number) => void;
  onGiftCardMaxAmountChange: (value: number) => void;
  onGiftCardValidityDaysChange: (value: number) => void;
  onGiftCardMaxDailyPurchasesChange: (value: number) => void;
  onSave: () => void;
}

export function PlatformSettingsForm(props: PlatformSettingsFormProps) {
  const { form, message, saving = false, saveError = null, onSave } = props;

  return (
    <div className={platformSettingsFormStyles.root}>
      <FormStack className={platformSettingsFormStyles.formStack}>
        <PlatformSettingsHeader onSave={onSave} saving={saving} />

        <CommerceSettingsSection
          form={form}
          onCommissionRateChange={props.onCommissionRateChange}
          onTcsRateChange={props.onTcsRateChange}
          onTdsRateChange={props.onTdsRateChange}
          onTds194oExemptionThresholdChange={
            props.onTds194oExemptionThresholdChange
          }
          onCommissionGstRateChange={props.onCommissionGstRateChange}
          onPlatformGstinChange={props.onPlatformGstinChange}
          onPlatformLegalNameChange={props.onPlatformLegalNameChange}
          onPlatformStateChange={props.onPlatformStateChange}
          onAutoApproveChange={props.onAutoApproveChange}
          onAutoApproveReviewsChange={props.onAutoApproveReviewsChange}
          onAutoApproveQuestionsChange={props.onAutoApproveQuestionsChange}
        />

        <FulfillmentSettingsSection
          form={form}
          onReturnWindowChange={props.onReturnWindowChange}
          onPayoutCycleChange={props.onPayoutCycleChange}
          onFreeShippingThresholdChange={props.onFreeShippingThresholdChange}
          onReturnShippingFeeChange={props.onReturnShippingFeeChange}
          onRefundSlaBusinessDaysChange={props.onRefundSlaBusinessDaysChange}
          onCriticalStockUnitsChange={props.onCriticalStockUnitsChange}
        />

        <SupportSettingsSection
          form={form}
          onSupportEmailChange={props.onSupportEmailChange}
          onSupportHoursChange={props.onSupportHoursChange}
          onTicketReopenWindowDaysChange={props.onTicketReopenWindowDaysChange}
          onBugVerifyWindowDaysChange={props.onBugVerifyWindowDaysChange}
          onBugCloseWindowDaysChange={props.onBugCloseWindowDaysChange}
        />

        <CodSettingsSection
          form={form}
          onCodEnabledChange={props.onCodEnabledChange}
          onCodMinOrderValueChange={props.onCodMinOrderValueChange}
          onCodMaxOrderValueChange={props.onCodMaxOrderValueChange}
        />

        <WalletPointsSettingsSection
          form={form}
          onWalletRechargeEnabledChange={props.onWalletRechargeEnabledChange}
          onWalletMinRechargeChange={props.onWalletMinRechargeChange}
          onWalletMaxRechargeChange={props.onWalletMaxRechargeChange}
          onWalletMaxBalanceChange={props.onWalletMaxBalanceChange}
          onWalletRechargePresetsChange={props.onWalletRechargePresetsChange}
          onPromotionalPointsTtlDaysChange={
            props.onPromotionalPointsTtlDaysChange
          }
        />

        <ScheduledReportsSettingsSection
          form={form}
          onScheduledReportsEnabledChange={
            props.onScheduledReportsEnabledChange
          }
          onScheduledReportsTypesChange={props.onScheduledReportsTypesChange}
          onScheduledReportsRecipientsChange={
            props.onScheduledReportsRecipientsChange
          }
          onScheduledReportsDayOfWeekChange={
            props.onScheduledReportsDayOfWeekChange
          }
          onScheduledReportsHourUtcChange={
            props.onScheduledReportsHourUtcChange
          }
        />

        <WelcomeOfferSettingsSection
          form={form}
          onEnabledChange={props.onWelcomeOfferEnabledChange}
          onPercentChange={props.onWelcomeOfferPercentChange}
          onMaxDiscountChange={props.onWelcomeOfferMaxDiscountChange}
          onMinOrderChange={props.onWelcomeOfferMinOrderChange}
          onValidDaysChange={props.onWelcomeOfferValidDaysChange}
        />

        <GiftCardSettingsSection
          form={form}
          onEnabledChange={props.onGiftCardsEnabledChange}
          onMinAmountChange={props.onGiftCardMinAmountChange}
          onMaxAmountChange={props.onGiftCardMaxAmountChange}
          onValidityDaysChange={props.onGiftCardValidityDaysChange}
          onMaxDailyPurchasesChange={props.onGiftCardMaxDailyPurchasesChange}
        />

        <MaintenanceSettingsSection
          form={form}
          onMaintenanceEnabledChange={props.onMaintenanceEnabledChange}
          onMaintenanceMessageChange={props.onMaintenanceMessageChange}
          onMaintenanceUntilChange={props.onMaintenanceUntilChange}
        />

        <FormError error={saveError} fallback={LABELS.couldNotSaveSettings} />
        <FormActions leading={message}>
          <Button
            type="button"
            fullWidth="mobile"
            onClick={onSave}
            disabled={saving}
          >
            {saving ? LABELS.savingSettings : LABELS.saveSettings}
          </Button>
        </FormActions>
      </FormStack>
    </div>
  );
}
