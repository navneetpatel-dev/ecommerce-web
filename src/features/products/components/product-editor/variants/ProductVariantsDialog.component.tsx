"use client";

import { Layers, Plus } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { Button } from "@/shared/components/ui/button";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { LABELS } from "@/shared/constants/labels";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { usePermissions } from "@/shared/hooks/auth/usePermissions.hook";
import { useProductVariantsDialog } from "../../../hooks/product-editor/useProductVariantsDialog.hook";
import { keepsLastItem } from "../../../utils/product-editor/listingRules";
import { variantsEditorStyles } from "../../../styles/product-editor/variantsEditor.styles";
import { PriceChangeReasonField } from "../PriceChangeReasonField.component";
import { ListingReviewDialog } from "../ListingReviewDialog.component";
import { ListingReviewNotice } from "../ListingReviewNotice.component";
import { ExistingVariantList } from "./ExistingVariantList.component";
import { NewVariantList } from "./NewVariantList.component";
import { VariantCategoryContext } from "./variantCategory.context";

interface ProductVariantsDialogProps {
  productId: string;
  productName: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChanged?: () => void;
}

/** Manage a saved product's variants: edit price, stock and options, add and (with product.delete) remove. */
export function ProductVariantsDialog({
  productId,
  productName,
  open,
  onOpenChange,
  onChanged,
}: ProductVariantsDialogProps) {
  const { hasPermission } = usePermissions();
  const dialog = useProductVariantsDialog({ productId, open, onChanged });
  const keepsLast = keepsLastItem(dialog.product?.status, dialog.rows.length);
  const mayDelete = hasPermission(PERMISSIONS.PRODUCT_DELETE);
  const canDelete = mayDelete && !keepsLast;
  const priceLocked = dialog.pricing.lock.locked;

  return (
    <AppDialog
      open={open}
      onOpenChange={onOpenChange}
      icon={Layers}
      eyebrow="Product variants"
      title={formatLabel(LABELS.variantsTitle, { name: productName })}
      description={LABELS.variantsBody}
      size="2xl"
      hideFooter
    >
      <ListingReviewNotice notice={dialog.review.notice} />
      <ListingReviewDialog confirm={dialog.review.confirm} />
      {dialog.error ? (
        <p role="alert" className="text-sm text-danger">
          {dialog.error}
        </p>
      ) : null}
      {priceLocked && dialog.pricing.lock.hint ? (
        <p className={variantsEditorStyles.empty}>{dialog.pricing.lock.hint}</p>
      ) : null}

      <AppDialogSection
        title="Pricing & variants"
        hint="Update SKUs, prices, stock, and variant options."
        icon={Layers}
      >
        <div className={variantsEditorStyles.reasonBox}>
          <PriceChangeReasonField
            disabled={dialog.busyKey !== null}
            reason={{
              required: dialog.pricing.reasonRequired,
              value: dialog.reason,
              error: dialog.reasonError,
              onChange: dialog.handleReasonChange,
            }}
          />
        </div>

        {dialog.loading ? (
          <Skeleton className="h-16 w-full rounded-md" />
        ) : (
          <div className={variantsEditorStyles.stack}>
            <VariantCategoryContext.Provider
              value={dialog.product?.categoryId ?? ""}
            >
              {dialog.rows.length === 0 && dialog.newRows.length === 0 ? (
                <p className={variantsEditorStyles.empty}>
                  {LABELS.noVariantsYet}
                </p>
              ) : null}
              <ExistingVariantList
                rows={dialog.rows}
                variants={dialog.product?.variants}
                images={dialog.product?.images}
                errors={dialog.rowErrors}
                busyKey={dialog.busyKey}
                priceLocked={priceLocked}
                canDelete={canDelete}
                onPatch={dialog.patchExisting}
                onSave={dialog.saveExisting}
                onRemove={dialog.removeExisting}
              />
              {mayDelete && keepsLast ? (
                <p className={variantsEditorStyles.empty}>
                  {LABELS.lastVariantHint}
                </p>
              ) : null}
              <NewVariantList
                rows={dialog.newRows}
                errors={dialog.rowErrors}
                busyKey={dialog.busyKey}
                priceLocked={priceLocked}
                onPatch={dialog.patchNew}
                onSave={dialog.saveNew}
                onDiscard={dialog.discardNew}
              />
            </VariantCategoryContext.Provider>
            <div className={variantsEditorStyles.actions}>
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={priceLocked}
                onClick={dialog.addNewRow}
              >
                <Plus aria-hidden />
                <span>{LABELS.addVariant}</span>
              </Button>
            </div>
          </div>
        )}
      </AppDialogSection>
    </AppDialog>
  );
}
