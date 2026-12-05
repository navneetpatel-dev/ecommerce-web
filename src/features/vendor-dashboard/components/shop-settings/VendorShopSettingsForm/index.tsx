"use client";

import { useState } from "react";
import { FormActions, FormStack } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import type { VendorEntityType } from "@/shared/constants/statuses";
import type {
  VendorPayoutFrequency,
  VendorBankDetails,
} from "../../../api/overview/vendor.api";
import { CategoriesSection } from "./CategoriesSection.component";
import { UploadsSection } from "./UploadsSection.component";
import { KycChecklistSection } from "./KycChecklistSection.component";
import { FulfillmentSection } from "./FulfillmentSection.component";
import { BankDetailsSection } from "./BankDetailsSection.component";
import { vendorShopSettingsFormStyles } from "../../../styles/shop-settings/vendorShopSettingsForm.styles";

interface VendorShopSettingsFormProps {
  vendorId: string;
  businessName: string;
  vendorStatus?: string | null;
  returnShippingFee: number | null;
  codEnabled: boolean;
  payoutFrequency: VendorPayoutFrequency | null;
  bankDetails?: VendorBankDetails | null;
  logoUrl: string | null;
  bannerUrl: string | null;
  entityType: VendorEntityType | null;
  categoryIds: string[];
  checklistKey: number;
  onBehalf?: boolean;
  message?: string | null;
  saving: boolean;
  onReturnShippingFeeChange: (value: number | null) => void;
  onCodEnabledChange: (value: boolean) => void;
  onPayoutFrequencyChange: (value: VendorPayoutFrequency | null) => void;
  onBankDetailsChange?: (details: VendorBankDetails) => void;
  savedAccountNumber: string;
  confirmAccountNumber: string;
  onConfirmAccountNumberChange: (value: string) => void;
  onLogoUploaded: (url: string) => void;
  onBannerUploaded: (url: string) => void;
  onEntityTypeChange: (value: VendorEntityType) => void;
  onCategoryIdsChange: (ids: string[]) => void;
  onSaveCategories: () => void;
  onSave: () => void;
  onClearOverride: () => void;
}

export function VendorShopSettingsForm({
  vendorId,
  businessName,
  vendorStatus,
  returnShippingFee,
  codEnabled,
  payoutFrequency,
  bankDetails,
  logoUrl,
  bannerUrl,
  entityType,
  categoryIds,
  checklistKey,
  onBehalf,
  message,
  saving,
  onReturnShippingFeeChange,
  onCodEnabledChange,
  onPayoutFrequencyChange,
  onBankDetailsChange,
  savedAccountNumber,
  confirmAccountNumber,
  onConfirmAccountNumberChange,
  onLogoUploaded,
  onBannerUploaded,
  onEntityTypeChange,
  onCategoryIdsChange,
  onSaveCategories,
  onSave,
  onClearOverride,
}: VendorShopSettingsFormProps) {
  const [kycIncomplete, setKycIncomplete] = useState(false);
  const isVendorOnboarding =
    !onBehalf && Boolean(vendorStatus) && vendorStatus !== "APPROVED";
  const needsCategories = !entityType || categoryIds.length === 0;
  const needsBankDetails = !savedAccountNumber;
  const showCategories = !isVendorOnboarding || needsCategories;
  const showUploads = !isVendorOnboarding;
  const showFulfillment = !isVendorOnboarding;
  const showBankDetails = !isVendorOnboarding || needsBankDetails;
  const showKyc = isVendorOnboarding || Boolean(onBehalf) || kycIncomplete;
  const showSaveActions =
    showCategories || showUploads || showFulfillment || showBankDetails;

  return (
    <div className={vendorShopSettingsFormStyles.root}>
      <FormStack className={vendorShopSettingsFormStyles.stack}>
        <div className={vendorShopSettingsFormStyles.header}>
          <div className={vendorShopSettingsFormStyles.headerLeft}>
            <h2 className={vendorShopSettingsFormStyles.headerHeading}>
              {isVendorOnboarding
                ? LABELS.kycChecklist
                : LABELS.vendorShopSettings}
            </h2>
            <p className={vendorShopSettingsFormStyles.headerDescription}>
              {isVendorOnboarding
                ? LABELS.kycChecklistHint
                : LABELS.vendorShopSettingsHint}
            </p>
            {businessName ? (
              <p className={vendorShopSettingsFormStyles.headerBusinessName}>
                {businessName}
              </p>
            ) : null}
          </div>
          {showSaveActions ? (
            <Button
              type="button"
              className={vendorShopSettingsFormStyles.headerSubmitBtn}
              disabled={saving}
              onClick={onSave}
            >
              {LABELS.saveSettings}
            </Button>
          ) : null}
        </div>

        {showCategories ? (
          <CategoriesSection
            vendorId={vendorId}
            checklistKey={checklistKey}
            onBehalf={onBehalf}
            entityType={entityType}
            categoryIds={categoryIds}
            saving={saving}
            onEntityTypeChange={onEntityTypeChange}
            onCategoryIdsChange={onCategoryIdsChange}
            onSaveCategories={onSaveCategories}
            onKycIncompleteChange={setKycIncomplete}
          />
        ) : null}

        {showUploads ? (
          <UploadsSection
            vendorId={vendorId}
            saving={saving}
            logoUrl={logoUrl}
            bannerUrl={bannerUrl}
            onLogoUploaded={onLogoUploaded}
            onBannerUploaded={onBannerUploaded}
          />
        ) : null}

        {showKyc ? (
          <KycChecklistSection
            vendorId={vendorId}
            saving={saving}
            checklistKey={checklistKey}
            onBehalf={onBehalf}
          />
        ) : null}

        {showFulfillment ? (
          <FulfillmentSection
            returnShippingFee={returnShippingFee}
            codEnabled={codEnabled}
            payoutFrequency={payoutFrequency}
            onReturnShippingFeeChange={onReturnShippingFeeChange}
            onCodEnabledChange={onCodEnabledChange}
            onPayoutFrequencyChange={onPayoutFrequencyChange}
          />
        ) : null}

        {showBankDetails ? (
          <BankDetailsSection
            bankDetails={bankDetails ?? null}
            onChange={onBankDetailsChange ?? (() => {})}
            savedAccountNumber={savedAccountNumber}
            confirmAccount={confirmAccountNumber}
            onConfirmChange={onConfirmAccountNumberChange}
          />
        ) : null}

        {showSaveActions ? (
          <FormActions leading={message}>
            {showFulfillment ? (
              <Button
                type="button"
                variant="outline"
                disabled={saving}
                onClick={onClearOverride}
              >
                {LABELS.vendorReturnShippingFeeClear}
              </Button>
            ) : null}
            <Button
              type="button"
              fullWidth="mobile"
              disabled={saving}
              onClick={onSave}
            >
              {LABELS.saveSettings}
            </Button>
          </FormActions>
        ) : null}
      </FormStack>
    </div>
  );
}
