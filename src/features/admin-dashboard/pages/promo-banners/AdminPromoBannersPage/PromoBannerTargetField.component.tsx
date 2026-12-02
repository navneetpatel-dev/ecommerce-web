"use client";

import type { ChangeEvent } from "react";
import { FormFieldFrame } from "@/shared/components/forms";
import { Input } from "@/shared/components/ui/input";
import { InfiniteSingleSelect } from "@/shared/components/InfiniteSingleSelect";
import { LABELS } from "@/shared/constants/labels";
import {
  PROMO_BANNER_LINK_TYPE,
  type PromoBannerLinkType,
} from "@/shared/constants/statuses";
import {
  CategoryPickerSelect,
  type CategoryOptionData,
} from "@/features/products";
import { useAdminVendorFilterSelect } from "../../../hooks/vendors/useAdminVendorFilterSelect.hook";
import { promoBannerSectionStyles } from "./adminPromoBanners.styles";
import {
  PROMO_BANNER_LINK_URL_MAX_LENGTH,
  getBannerLinkUrlError,
} from "./promoBannerValidation";
import {
  usePromoBannerCategorySelected,
  usePromoBannerProductSelect,
} from "./usePromoBannerTargetPickers.hook";

interface PromoBannerTargetFieldProps {
  linkType: PromoBannerLinkType;
  linkUrl: string;
  onLinkUrlChange: (value: string) => void;
  linkTargetId: string;
  onLinkTargetIdChange: (value: string) => void;
}

export function PromoBannerTargetField({
  linkType,
  linkUrl,
  onLinkUrlChange,
  linkTargetId,
  onLinkTargetIdChange,
}: PromoBannerTargetFieldProps) {
  const isCategory = linkType === PROMO_BANNER_LINK_TYPE.CATEGORY;
  const isVendor = linkType === PROMO_BANNER_LINK_TYPE.VENDOR;
  const isProduct = linkType === PROMO_BANNER_LINK_TYPE.PRODUCT;

  const categoryPicker = usePromoBannerCategorySelected({
    value: linkTargetId,
    enabled: isCategory,
  });
  const vendorSelect = useAdminVendorFilterSelect({
    value: isVendor ? linkTargetId : "",
    onChange: onLinkTargetIdChange,
    status: "APPROVED",
  });
  const productSelect = usePromoBannerProductSelect({
    value: linkTargetId,
    enabled: isProduct,
  });

  const handleLinkUrlChange = (event: ChangeEvent<HTMLInputElement>) =>
    onLinkUrlChange(event.target.value);

  const handleCategorySelect = (category: CategoryOptionData) => {
    categoryPicker.setPicked(category);
    onLinkTargetIdChange(category.id);
  };

  if (linkType === PROMO_BANNER_LINK_TYPE.URL) {
    const urlError = linkUrl.trim()
      ? (getBannerLinkUrlError(linkUrl) ?? undefined)
      : undefined;
    return (
      <FormFieldFrame
        label={LABELS.promoBannerLinkUrl}
        htmlFor="banner-link-url"
        className={promoBannerSectionStyles.colSpan2}
        error={urlError}
        hint={
          urlError
            ? undefined
            : "Enter https://... or a storefront path like /products?sort=newest"
        }
        counter={{ value: linkUrl, max: PROMO_BANNER_LINK_URL_MAX_LENGTH }}
      >
        <Input
          id="banner-link-url"
          value={linkUrl}
          maxLength={PROMO_BANNER_LINK_URL_MAX_LENGTH}
          placeholder="https://example.com/sale or /products?sort=newest"
          onChange={handleLinkUrlChange}
        />
      </FormFieldFrame>
    );
  }

  if (isCategory) {
    return (
      <FormFieldFrame
        label={LABELS.category}
        htmlFor="banner-category"
        className={promoBannerSectionStyles.colSpan2}
      >
        <CategoryPickerSelect
          value={linkTargetId}
          selected={categoryPicker.selected}
          onSelect={handleCategorySelect}
        />
      </FormFieldFrame>
    );
  }

  if (isVendor) {
    return (
      <FormFieldFrame
        label={LABELS.vendorName}
        htmlFor="banner-vendor"
        className={promoBannerSectionStyles.colSpan2}
      >
        <InfiniteSingleSelect
          value={linkTargetId}
          onChange={vendorSelect.handleChange}
          fetchPage={vendorSelect.fetchPage}
          pinnedOption={vendorSelect.pinnedOption}
          resetKey={`vendor:${vendorSelect.resetKey}`}
          allowNone={false}
          searchable
          placeholder={LABELS.selectVendor}
          searchPlaceholder={LABELS.searchVendors}
          emptyMessage={LABELS.noVendorsFound}
          pageSize={25}
        />
      </FormFieldFrame>
    );
  }

  return (
    <FormFieldFrame
      label={LABELS.product}
      htmlFor="banner-product"
      className={promoBannerSectionStyles.colSpan2}
    >
      <InfiniteSingleSelect
        value={linkTargetId}
        onChange={onLinkTargetIdChange}
        fetchPage={productSelect.fetchPage}
        pinnedOption={productSelect.pinnedOption}
        resetKey="product"
        allowNone={false}
        searchable
        placeholder={LABELS.selectProduct}
        searchPlaceholder={LABELS.searchProducts}
        emptyMessage={LABELS.noProductsFound}
        pageSize={25}
      />
    </FormFieldFrame>
  );
}
