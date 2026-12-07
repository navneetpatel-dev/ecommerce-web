import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { vendorShopSettingsFormStyles } from "../../../styles/shop-settings/vendorShopSettingsForm.styles";

interface ShopSettingsHeaderProps {
  isVendorOnboarding: boolean;
  businessName: string;
  showSaveActions: boolean;
  saving: boolean;
  onSave: () => void;
}

/** Title, store name and the Save button at the top of the shop settings form. */
export function ShopSettingsHeader({
  isVendorOnboarding,
  businessName,
  showSaveActions,
  saving,
  onSave,
}: ShopSettingsHeaderProps) {
  return (
    <div className={vendorShopSettingsFormStyles.header}>
      <div className={vendorShopSettingsFormStyles.headerLeft}>
        <h2 className={vendorShopSettingsFormStyles.headerHeading}>
          {isVendorOnboarding ? LABELS.kycChecklist : LABELS.vendorShopSettings}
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
  );
}
