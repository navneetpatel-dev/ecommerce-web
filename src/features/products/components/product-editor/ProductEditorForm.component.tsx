"use client";

import { Eye } from "lucide-react";
import { cn } from "@/shared/utils/dom/cn";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormActions, FormStack } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { ProductCatalogSection } from "./ProductCatalogSection.component";
import { ListingReviewDialog } from "./ListingReviewDialog.component";
import { ListingReviewNotice } from "./ListingReviewNotice.component";
import { ProductDetailsSection } from "./ProductDetailsSection.component";
import { ProductEditImagesSection } from "./ProductEditImagesSection.component";
import { ProductImagesSection } from "./ProductImagesSection.component";
import { ProductMediaSection } from "./ProductMediaSection.component";
import { ProductPoliciesSection } from "./ProductPoliciesSection.component";
import { PriceChangeReasonField } from "./PriceChangeReasonField.component";
import { ProductVariantsEditor } from "./variants/ProductVariantsEditor.component";
import { ProductSeoSection } from "./ProductSeoSection.component";
import { ProductEditorFormSkeleton } from "./ProductEditorFormSkeleton.component";
import { useProductFormController } from "../../hooks/product-editor/useProductFormController.hook";
import { productEditorFormStyles } from "../../styles/product-editor/productEditorForm.styles";
import type { ProductEditorFormProps } from "../../types/product-editor/types";

export function ProductEditorForm({
  mode,
  savedProduct = null,
  values,
  category,
  imageUrls,
  draftUploadId,
  submitError,
  apiFieldErrors,
  submitting,
  loading = false,
  onChange,
  onImageUrlsChange,
  onImagesChanged,
  onValidSubmit,
  onCancel,
  pricingLock,
  vendorField,
  reason,
  variants,
  onPreview,
  review,
  priceFromVariants,
}: ProductEditorFormProps) {
  const disabled = submitting || loading;
  const showImages = mode === "create";
  const variantImagesCount = showImages
    ? (variants?.rows ?? []).reduce((n, r) => n + (r.imageUrls?.length ?? 0), 0)
    : 0;
  const totalImagesCount = showImages
    ? imageUrls.length + variantImagesCount
    : 0;
  const previewButton = onPreview ? (
    <Button
      type="button"
      variant="outline"
      className={cn(productEditorFormStyles.previewButton, "w-full sm:w-auto")}
      onClick={onPreview}
    >
      <Eye aria-hidden />
      {LABELS.previewAsCustomer}
    </Button>
  ) : undefined;

  const {
    getError,
    canSubmit,
    disableHint,
    patchValues,
    handleSubmit,
    priceGuide,
  } = useProductFormController({
    values,
    loading,
    totalImagesCount,
    apiFieldErrors,
    onChange,
    onValidSubmit,
  });

  if (loading) return <ProductEditorFormSkeleton />;

  const reviewDialog = review ? (
    <ListingReviewDialog confirm={review.confirm} />
  ) : null;

  return (
    <form className={productEditorFormStyles.form} onSubmit={handleSubmit}>
      <FormStack>
        <ListingReviewNotice notice={review?.notice} />
        {vendorField}
        <ProductDetailsSection
          values={values}
          category={category}
          disabled={disabled}
          getError={getError}
          patchValues={patchValues}
          priceGuide={priceGuide}
          pricingLock={pricingLock}
          fieldNotes={review?.fieldNotes}
          priceFromVariants={priceFromVariants}
        />

        <PriceChangeReasonField reason={reason} disabled={disabled} />

        <ProductCatalogSection
          values={values}
          disabled={disabled}
          getError={getError}
          patchValues={patchValues}
        />
        <ProductPoliciesSection
          values={values}
          disabled={disabled}
          getError={getError}
          patchValues={patchValues}
          pricingLock={pricingLock}
          fieldNotes={review?.fieldNotes}
        />
        <ProductMediaSection
          values={values}
          draftUploadId={draftUploadId}
          disabled={disabled}
          getError={getError}
          patchValues={patchValues}
        />
        <ProductSeoSection
          values={values}
          disabled={disabled}
          getError={getError}
          patchValues={patchValues}
        />
        {showImages ? (
          <ProductImagesSection
            imageUrls={imageUrls}
            variantImagesCount={variantImagesCount}
            draftUploadId={draftUploadId}
            disabled={disabled}
            onImageUrlsChange={onImageUrlsChange}
          />
        ) : (
          <ProductEditImagesSection
            product={savedProduct}
            disabled={disabled}
            onChanged={onImagesChanged}
          />
        )}

        {showImages && variants ? (
          <ProductVariantsEditor
            rows={variants.rows}
            draftUploadId={draftUploadId}
            totalImagesCount={totalImagesCount}
            errors={variants.errors}
            disabled={disabled}
            categoryId={values.categoryId}
            onChange={variants.onChange}
          />
        ) : null}

        {submitError ? (
          <p role="alert" className={productEditorFormStyles.submitError}>
            {submitError}
          </p>
        ) : null}

        <FormActions leading={previewButton}>
          <Button
            variant="outline"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            {LABELS.cancel}
          </Button>
          <DisabledActionHint disabled={!canSubmit} message={disableHint}>
            <Button
              type="submit"
              disabled={!canSubmit || disabled}
              loading={submitting}
            >
              {mode === "edit"
                ? submitting
                  ? LABELS.updatingEllipsis
                  : LABELS.saveChanges
                : submitting
                  ? LABELS.creatingEllipsis
                  : LABELS.createProduct}
            </Button>
          </DisabledActionHint>
        </FormActions>
      </FormStack>
      {reviewDialog}
    </form>
  );
}
