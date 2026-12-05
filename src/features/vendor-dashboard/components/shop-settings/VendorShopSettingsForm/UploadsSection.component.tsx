"use client";

import { ImageIcon } from "lucide-react";
import { FileUpload } from "@/shared/components/FileUpload";
import { FormSection } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import {
  UPLOAD_ENTITY,
  UPLOAD_PURPOSE,
} from "@/shared/constants/uploads/uploads";
import { vendorShopSettingsFormStyles as styles } from "../../../styles/shop-settings/vendorShopSettingsForm.styles";

interface UploadsSectionProps {
  vendorId: string;
  saving: boolean;
  logoUrl: string | null;
  bannerUrl: string | null;
  onLogoUploaded: (url: string) => void;
  onBannerUploaded: (url: string) => void;
}

export function UploadsSection({
  vendorId,
  saving,
  logoUrl,
  bannerUrl,
  onLogoUploaded,
  onBannerUploaded,
}: UploadsSectionProps) {
  return (
    <FormSection
      title="Storefront branding"
      hint="Logo and banner displayed on your public shop page."
      columns={2}
    >
      <div className={styles.brandingGrid}>
        <div className={styles.brandingCard}>
          <div className={styles.brandingCardHeader}>
            <div className={styles.brandingTitleWrap}>
              <span className={styles.brandingIconBox}>
                <ImageIcon className={styles.brandingIcon} aria-hidden />
              </span>
              <div>
                <p className={styles.brandingTitle}>
                  {LABELS.vendorLogoUpload}
                </p>
                <p className={styles.brandingMeta}>
                  Square 512×512 (1:1) · PNG, JPEG, or WebP
                </p>
              </div>
            </div>
            <span className={styles.brandingBadge}>Max 2MB</span>
          </div>
          <FileUpload
            entityType={UPLOAD_ENTITY.VENDORS}
            entityId={vendorId}
            purpose={UPLOAD_PURPOSE.LOGO}
            accept="image/png,image/jpeg,image/webp"
            valueUrl={logoUrl}
            onUploaded={onLogoUploaded}
            disabled={!vendorId || saving}
            label=""
          />
        </div>

        <div className={styles.brandingCard}>
          <div className={styles.brandingCardHeader}>
            <div className={styles.brandingTitleWrap}>
              <span className={styles.brandingIconBox}>
                <ImageIcon className={styles.brandingIcon} aria-hidden />
              </span>
              <div>
                <p className={styles.brandingTitle}>
                  {LABELS.vendorBannerUpload}
                </p>
                <p className={styles.brandingMeta}>
                  Wide 1680×525 (16:5) · PNG, JPEG, or WebP
                </p>
              </div>
            </div>
            <span className={styles.brandingBadge}>Max 5MB</span>
          </div>
          <FileUpload
            entityType={UPLOAD_ENTITY.VENDORS}
            entityId={vendorId}
            purpose={UPLOAD_PURPOSE.BANNER}
            accept="image/png,image/jpeg,image/webp"
            valueUrl={bannerUrl}
            onUploaded={onBannerUploaded}
            disabled={!vendorId || saving}
            label=""
          />
        </div>
      </div>
    </FormSection>
  );
}
