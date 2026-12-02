"use client";

import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { VariantSelector } from "../VariantSelector.component";
import { productVariantDialogStyles } from "../../../styles/variants/productVariantDialog.styles";
import { useProductVariantDialogPresentation } from "../../../hooks/variants/useProductVariantDialogPresentation.hook";

export interface ProductVariantDialogProps {
  open: boolean;
  productName: string;
  productSlug: string;
  onOpenChange: (open: boolean) => void;
  onConfirm: (variantId: string) => void;
  isAddingToCart: boolean;
}

export function ProductVariantDialog({
  open,
  productName,
  productSlug,
  onOpenChange,
  onConfirm,
  isAddingToCart,
}: ProductVariantDialogProps) {
  const {
    titleRef,
    product,
    isLoading,
    selection,
    canAdd,
    handleOpenAutoFocus,
    handleConfirm,
  } = useProductVariantDialogPresentation({
    open,
    productSlug,
    onConfirm,
  });

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={SlidersHorizontal}
      eyebrow="Product options"
      title={LABELS.selectOptions}
      description={productName}
      size="md"
      titleRef={titleRef}
      onOpenAutoFocus={handleOpenAutoFocus}
      hideFooter={!product}
      footer={
        product ? (
          <div className="flex justify-end">
            <Button
              className={productVariantDialogStyles.confirmButton}
              disabled={!canAdd}
              loading={isAddingToCart}
              onClick={handleConfirm}
            >
              {LABELS.addToCart}
            </Button>
          </div>
        ) : undefined
      }
    >
      <AppDialogSection
        title="Choose variant"
        hint="Select available options to add to your cart."
        icon={SlidersHorizontal}
      >
        {isLoading ? (
          <div className={productVariantDialogStyles.loaderWrapper}>
            <span className={productVariantDialogStyles.spinner} />
            <span className={productVariantDialogStyles.srOnly}>
              {LABELS.loading}
            </span>
          </div>
        ) : product ? (
          <VariantSelector
            attributeGroups={selection.attributeGroups}
            currentPrice={selection.currentPrice}
            currentStock={selection.currentStock}
            isAvailable={selection.isAvailable}
            changesOtherChoices={selection.changesOtherChoices}
            isActive={selection.isActive}
            onSelectValue={selection.selectValue}
          />
        ) : (
          <p className={productVariantDialogStyles.emptyText}>
            {LABELS.couldNotLoadProduct}
          </p>
        )}
      </AppDialogSection>
    </AppDialog>
  );
}
