"use client";

import { useEffect } from "react";
import { VendorCategoryPicker } from "@/features/vendors";
import { FormFieldFrame, FormSection } from "@/shared/components/forms";
import { Button } from "@/shared/components/ui/button";
import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import type { VendorEntityType } from "@/shared/constants/statuses";
import { vendorDocumentTypeLabel } from "@/shared/utils/formatting/vendorDocumentTypeLabel";
import { useCategoryMissingDocs } from "../../../hooks/shop-settings/useCategoryMissingDocs.hook";
import { vendorShopSettingsFormStyles } from "../../../styles/shop-settings/vendorShopSettingsForm.styles";
import { VendorEntityTypeOptions } from "./VendorEntityTypeOptions.component";

interface CategoriesSectionProps {
  vendorId: string;
  checklistKey: number;
  onBehalf?: boolean;
  entityType: VendorEntityType | null;
  categoryIds: string[];
  saving: boolean;
  onEntityTypeChange: (value: VendorEntityType) => void;
  onCategoryIdsChange: (ids: string[]) => void;
  onSaveCategories: () => void;
  onKycIncompleteChange?: (incomplete: boolean) => void;
}

export function CategoriesSection({
  vendorId,
  checklistKey,
  onBehalf,
  entityType,
  categoryIds,
  saving,
  onEntityTypeChange,
  onCategoryIdsChange,
  onSaveCategories,
  onKycIncompleteChange,
}: CategoriesSectionProps) {
  const { missingDocs, checklistIncomplete, loading } = useCategoryMissingDocs({
    vendorId,
    entityType,
    categoryIds,
    checklistKey,
    onBehalf,
  });

  useEffect(() => {
    onKycIncompleteChange?.(checklistIncomplete);
  }, [checklistIncomplete, onKycIncompleteChange]);

  const handleEntityTypeChange = (value: string) =>
    onEntityTypeChange(value as VendorEntityType);

  const handleToggleCategory = (id: string, checked: boolean) => {
    if (checked) {
      if (!categoryIds.includes(id)) {
        onCategoryIdsChange([...categoryIds, id]);
      }
      return;
    }
    onCategoryIdsChange(categoryIds.filter((item) => item !== id));
  };

  return (
    <FormSection
      title={LABELS.vendorCategories}
      hint={LABELS.vendorCategoriesHint}
    >
      <FormFieldFrame
        label={LABELS.entityType}
        className={vendorShopSettingsFormStyles.inputCol}
      >
        <Select
          value={entityType ?? undefined}
          onValueChange={handleEntityTypeChange}
        >
          <SelectTrigger>
            <SelectValue placeholder={LABELS.entityType} />
          </SelectTrigger>
          <SelectContent>
            <VendorEntityTypeOptions />
          </SelectContent>
        </Select>
      </FormFieldFrame>

      <div className={vendorShopSettingsFormStyles.fullWidthCol}>
        <VendorCategoryPicker
          selectedIds={categoryIds}
          onChange={handleToggleCategory}
        />
      </div>

      {entityType &&
      categoryIds.length > 0 &&
      (loading || missingDocs.length > 0) ? (
        <div className={vendorShopSettingsFormStyles.bannerRoot} role="status">
          <p className="mb-2 text-body-sm font-semibold text-ink">
            {loading
              ? "Checking additional required documents…"
              : "Additional required documents"}
          </p>
          {!loading ? (
            <ul className="flex flex-wrap gap-2">
              {missingDocs.map((docType) => (
                <li
                  key={docType}
                  className="inline-flex items-center rounded-full border border-brand/25 bg-brand-subtle px-3 py-1 text-caption font-medium text-brand"
                >
                  {vendorDocumentTypeLabel(docType)}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className={vendorShopSettingsFormStyles.fullWidthCol}>
        <Button
          type="button"
          disabled={saving || !entityType || categoryIds.length === 0}
          onClick={onSaveCategories}
        >
          {LABELS.saveCategories}
        </Button>
      </div>
    </FormSection>
  );
}
