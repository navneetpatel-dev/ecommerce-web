"use client";

import type { UseFormReturn } from "react-hook-form";
import { FolderPlus, Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { ButtonGroup } from "@/shared/components/ui/button-group";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { AdminCategoryCreateForm } from "../AdminCategoryCreateForm.component";
import type { CategoryFormInput } from "../../../schemas/categories/categories.schema";
import { categoriesPageHeaderStyles } from "../../../styles/categories/categoriesPageHeader.styles";
import { useCategoriesPageHeader } from "../../../hooks/categories/useCategoriesPageHeader.hook";

export interface CategoriesPageHeaderProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  form: UseFormReturn<CategoryFormInput>;
  onSubmit: (data: CategoryFormInput) => void;
  isPending: boolean;
  error?: string | null;
}

export function CategoriesPageHeader({
  open,
  setOpen,
  form,
  onSubmit,
  isPending,
  error = null,
}: CategoriesPageHeaderProps) {
  const { handleSubmit } = useCategoriesPageHeader({ form, onSubmit });

  return (
    <div className={categoriesPageHeaderStyles.root}>
      <div className={categoriesPageHeaderStyles.headingWrapper}>
        <h1 className={categoriesPageHeaderStyles.title}>
          {LABELS.categories}
        </h1>
        <p className={categoriesPageHeaderStyles.hint}>
          {LABELS.createCategoryHint}
        </p>
      </div>
      <ButtonGroup className={categoriesPageHeaderStyles.buttonGroup}>
        <AppDialog
          open={open}
          onOpenChange={setOpen}
          trigger={
            <Button type="button" size="sm" fullWidth="mobile">
              <Plus aria-hidden />
              {LABELS.createCategory}
            </Button>
          }
          icon={FolderPlus}
          eyebrow="Catalog taxonomy"
          title={LABELS.createCategory}
          description={LABELS.createCategoryHint}
          size="lg"
          submitting={isPending}
          dirty={form.formState.isDirty}
          hideFooter
        >
          <AppDialogSection
            title="Category details"
            hint="Set name, parent hierarchy, commission, and SEO metadata."
            icon={FolderPlus}
          >
            <form
              onSubmit={handleSubmit}
              className={categoriesPageHeaderStyles.form}
            >
              <AdminCategoryCreateForm
                form={form}
                isPending={isPending}
                error={error}
              />
            </form>
          </AppDialogSection>
        </AppDialog>
      </ButtonGroup>
    </div>
  );
}
