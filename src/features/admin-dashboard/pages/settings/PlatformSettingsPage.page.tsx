"use client";

import { PlatformSettingsForm } from "../../components/settings/PlatformSettingsForm.component";
import { usePlatformSettingsForm } from "../../hooks/settings/usePlatformSettingsForm.hook";
import { SettingsFormState } from "@/shared/components/forms/SettingsFormState.component";
import { LABELS } from "@/shared/constants/labels";

export function PlatformSettingsPage() {
  const settings = usePlatformSettingsForm();

  if (settings.loading || settings.loadError || !settings.form) {
    return (
      <SettingsFormState
        loading={settings.loading}
        error={settings.loadError ?? LABELS.settingsUnavailable}
      />
    );
  }
  return (
    <PlatformSettingsForm
      form={settings.form}
      message={settings.message}
      saving={settings.saving}
      saveError={settings.saveError}
      onCommissionRateChange={settings.setCommissionRate}
      onTcsRateChange={settings.setTcsRatePercent}
      onTdsRateChange={settings.setTdsRatePercent}
      onTds194oExemptionThresholdChange={settings.setTds194oExemptionThreshold}
      onCommissionGstRateChange={settings.setCommissionGstRatePercent}
      onPlatformGstinChange={settings.setPlatformGstin}
      onPlatformLegalNameChange={settings.setPlatformLegalName}
      onPlatformStateChange={settings.setPlatformState}
      onAutoApproveChange={settings.setAutoApproveProducts}
      onAutoApproveReviewsChange={settings.setAutoApproveReviews}
      onAutoApproveQuestionsChange={settings.setAutoApproveQuestions}
      onReturnWindowChange={settings.setReturnWindow}
      onPayoutCycleChange={settings.setPayoutCycle}
      onFreeShippingThresholdChange={settings.setFreeShippingThreshold}
      onReturnShippingFeeChange={settings.setReturnShippingFee}
      onRefundSlaBusinessDaysChange={settings.setRefundSlaBusinessDays}
      onCriticalStockUnitsChange={settings.setCriticalStockUnits}
      onSupportEmailChange={settings.setSupportEmail}
      onSupportHoursChange={settings.setSupportHours}
      onTicketReopenWindowDaysChange={settings.setTicketReopenWindowDays}
      onBugVerifyWindowDaysChange={settings.setBugVerifyWindowDays}
      onBugCloseWindowDaysChange={settings.setBugCloseWindowDays}
      onCodEnabledChange={settings.setCodEnabled}
      onCodMinOrderValueChange={settings.setCodMinOrderValue}
      onCodMaxOrderValueChange={settings.setCodMaxOrderValue}
      onWalletRechargeEnabledChange={settings.setWalletRechargeEnabled}
      onWalletMinRechargeChange={settings.setWalletMinRechargeInr}
      onWalletMaxRechargeChange={settings.setWalletMaxRechargeInr}
      onWalletMaxBalanceChange={settings.setWalletMaxBalancePoints}
      onWalletRechargePresetsChange={settings.setWalletRechargePresetsInr}
      onPromotionalPointsTtlDaysChange={settings.setPromotionalPointsTtlDays}
      onScheduledReportsEnabledChange={settings.setScheduledReportsEnabled}
      onScheduledReportsTypesChange={settings.setScheduledReportsTypes}
      onScheduledReportsRecipientsChange={
        settings.setScheduledReportsRecipients
      }
      onScheduledReportsDayOfWeekChange={settings.setScheduledReportsDayOfWeek}
      onScheduledReportsHourUtcChange={settings.setScheduledReportsHourUtc}
      onMaintenanceEnabledChange={settings.setMaintenanceEnabled}
      onMaintenanceMessageChange={settings.setMaintenanceMessage}
      onMaintenanceUntilChange={settings.setMaintenanceUntil}
      onWelcomeOfferEnabledChange={settings.setWelcomeOfferEnabled}
      onWelcomeOfferPercentChange={settings.setWelcomeOfferPercent}
      onWelcomeOfferMaxDiscountChange={settings.setWelcomeOfferMaxDiscount}
      onWelcomeOfferMinOrderChange={settings.setWelcomeOfferMinOrder}
      onWelcomeOfferValidDaysChange={settings.setWelcomeOfferValidDays}
      onGiftCardsEnabledChange={settings.setGiftCardsEnabled}
      onGiftCardMinAmountChange={settings.setGiftCardMinAmountInr}
      onGiftCardMaxAmountChange={settings.setGiftCardMaxAmountInr}
      onGiftCardValidityDaysChange={settings.setGiftCardValidityDays}
      onGiftCardMaxDailyPurchasesChange={
        settings.setGiftCardMaxDailyPurchasesPerUser
      }
      onSave={settings.save}
    />
  );
}
