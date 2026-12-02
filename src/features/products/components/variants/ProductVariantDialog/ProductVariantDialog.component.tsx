"use client";

import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { MediaImage } from "@/shared/components/media/MediaImage.component";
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

  const activeVariantId = selection.selectedVariant?.id ?? null;
  const variantImageUrl =
    (activeVariantId
      ? product?.images?.find((img) => img.variantId === activeVariantId)?.url
      : undefined) ??
    product?.images?.[0]?.url ??
    product?.imageUrl ??
    null;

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
          <div className="space-y-4">
            {variantImageUrl ? (
              <div className="flex items-center gap-3 rounded-xl border border-line/70 bg-paper/50 p-3">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-lg border border-line bg-paper">
                  <MediaImage
                    src={variantImageUrl}
                    alt={productName}
                    sizes="64px"
                    imageClassName="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body-sm font-semibold text-ink">
                    {productName}
                  </p>
                  {selection.selectedVariant?.sku ? (
                    <p className="font-mono text-caption text-ink-muted">
                      {LABELS.sku}: {selection.selectedVariant.sku}
                    </p>
                  ) : null}
                </div>
              </div>
            ) : null}
            <VariantSelector
              attributeGroups={selection.attributeGroups}
              currentPrice={selection.currentPrice}
              currentStock={selection.currentStock}
              isAvailable={selection.isAvailable}
              changesOtherChoices={selection.changesOtherChoices}
              isActive={selection.isActive}
              onSelectValue={selection.selectValue}
            />
          </div>
        ) : (
          <p className={productVariantDialogStyles.emptyText}>
            {LABELS.couldNotLoadProduct}
          </p>
        )}
      </AppDialogSection>
    </AppDialog>
  );
}
