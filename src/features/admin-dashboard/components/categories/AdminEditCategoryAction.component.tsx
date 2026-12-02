"use client";

import { FolderEdit, Pencil } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { FormActions } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import type { CategoryGstInfo } from "@/shared/api/types";
import { CategoryTaxSection } from "./CategoryTaxSection.component";
import { CategoryRateImpactNotice } from "./CategoryRateImpactNotice.component";
import { AdminCategoryFormFields } from "./AdminCategoryFormFields.component";
import { useAdminEditCategoryAction } from "../../hooks/categories/useAdminEditCategoryAction.hook";
import { adminEditCategoryActionStyles as styles } from "../../styles/categories/adminEditCategoryAction.styles";

interface AdminEditCategoryActionProps {
  category: {
    id: string;
    name: string;
    parentId?: string | null;
    imageUrl?: string | null;
    status?: string | null;
    seoTitle?: string | null;
    seoDescription?: string | null;
    commissionRate?: number | null;
    returnWindowDays?: number | null;
    codEnabled?: boolean;
    defaultWarrantyMonths?: number | null;
    defaultWarrantyType?: string | null;
    gst?: CategoryGstInfo;
  };
  onSaved: () => void;
}

export function AdminEditCategoryAction({
  category,
  onSaved,
}: AdminEditCategoryActionProps) {
  const {
    open,
    isPending,
    error,
    form,
    canSubmit,
    rates,
    openEditor,
    closeEditor,
    handleOpenChange,
    onSubmit,
  } = useAdminEditCategoryAction({ category, onSaved });

  return (
    <>
      <RowActionButton
        kind="edit"
        icon={Pencil}
        label={LABELS.edit}
        disabled={isPending}
        onClick={openEditor}
      />

      <AppDialog
        open={open}
        onOpenChange={handleOpenChange}
        icon={FolderEdit}
        eyebrow="Catalog taxonomy"
        title={LABELS.editCategoryTitle}
        description={LABELS.editCategoryBody}
        size="xl"
        submitting={isPending}
        hideFooter
      >
        <form onSubmit={onSubmit} className={styles.form}>
          <AppDialogSection
            title="Category settings"
            hint="Update hierarchy, commission, return policy, and tax rules."
            icon={FolderEdit}
          >
            <AdminCategoryFormFields
              form={form}
              excludeCategoryId={category.id}
              idPrefix={`category-edit-${category.id}`}
            />
            <CategoryTaxSection categoryId={category.id} gst={category.gst} />
            <CategoryRateImpactNotice rates={rates} disabled={isPending} />
            {error ? (
              <p role="alert" className={styles.errorMessage}>
                {error}
              </p>
            ) : null}
            <FormActions>
              <Button
                type="button"
                variant="secondary"
                onClick={closeEditor}
                disabled={isPending}
              >
                {LABELS.cancel}
              </Button>
              <DisabledActionHint
                disabled={!canSubmit || isPending}
                message={LABELS.enterCategoryNameToSave}
              >
                <Button type="submit" disabled={!canSubmit || isPending}>
                  {LABELS.save}
                </Button>
              </DisabledActionHint>
            </FormActions>
          </AppDialogSection>
        </form>
      </AppDialog>
    </>
  );
}
