"use client";

import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { FormPageSkeleton } from "@/shared/components/Skeletons.component";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { VendorShopSettingsForm } from "../../components/shop-settings/VendorShopSettingsForm/index";
import { useVendorShopSettingsForm } from "../../hooks/shop-settings/useVendorShopSettingsForm.hook";
import { vendorPagesStyles } from "../overview/vendorPages.styles";

export function VendorShopSettingsPage({
  targetVendorId,
}: { targetVendorId?: string } = {}) {
  return (
    <RequirePermission
      permission={
        targetVendorId ? PERMISSIONS.VENDOR_MANAGE : PERMISSIONS.PAYOUT_VIEW
      }
    >
      <ShopSettingsContent
        key={targetVendorId ?? "own-shop"}
        targetVendorId={targetVendorId}
      />
    </RequirePermission>
  );
}

function ShopSettingsContent({ targetVendorId }: { targetVendorId?: string }) {
  const settings = useVendorShopSettingsForm(targetVendorId);

  if (settings.loading) {
    return <FormPageSkeleton />;
  }

  if (settings.loadError) {
    return (
      <p role="alert" className={vendorPagesStyles.errorText}>
        {settings.loadError}
      </p>
    );
  }

  return (
    <VendorShopSettingsForm
      onBehalf={Boolean(targetVendorId)}
      vendorId={settings.vendorId}
      businessName={settings.businessName}
      vendorStatus={settings.vendorStatus}
      returnShippingFee={settings.returnShippingFee}
      codEnabled={settings.codEnabled}
      payoutFrequency={settings.payoutFrequency}
      bankDetails={settings.bankDetails}
      bankChangePending={settings.bankChangePending}
      logoUrl={settings.logoUrl}
      bannerUrl={settings.bannerUrl}
      entityType={settings.entityType}
      categoryIds={settings.categoryIds}
      checklistKey={settings.checklistKey}
      message={settings.message}
      saving={settings.saving}
      onReturnShippingFeeChange={settings.setReturnShippingFee}
      onCodEnabledChange={settings.setCodEnabled}
      onPayoutFrequencyChange={settings.setPayoutFrequency}
      onBankDetailsChange={settings.setBankDetails}
      savedAccountNumber={settings.savedAccountNumber}
      confirmAccountNumber={settings.confirmAccountNumber}
      onConfirmAccountNumberChange={settings.onConfirmAccountNumberChange}
      onLogoUploaded={settings.setLogoUrl}
      onBannerUploaded={settings.setBannerUrl}
      onEntityTypeChange={settings.setEntityType}
      onCategoryIdsChange={settings.setCategoryIds}
      onSaveCategories={settings.saveCategories}
      onSave={settings.save}
      onClearOverride={settings.clearOverride}
    />
  );
}
