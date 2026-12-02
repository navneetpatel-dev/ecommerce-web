"use client";

import { SlidersHorizontal } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { LABELS } from "@/shared/constants/labels";
import { AttributesSortableList } from "./AttributesSortableList.component";
import { AttributeFormFields } from "./AttributeFormFields.component";
import { useAdminCategoryAttributesAction } from "../../../hooks/categories/useAdminCategoryAttributesAction.hook";

interface AdminCategoryAttributesActionProps {
  categoryId: string;
  categoryName: string;
}

export function AdminCategoryAttributesAction({
  categoryId,
  categoryName,
}: AdminCategoryAttributesActionProps) {
  const {
    open,
    rows,
    editingId,
    name,
    setName,
    type,
    setType,
    options,
    setOptions,
    error,
    loading,
    resetForm,
    onSave,
    onDelete,
    onDragEnd,
    startEdit,
    handleOpen,
    handleOpenChange,
  } = useAdminCategoryAttributesAction({ categoryId });

  return (
    <>
      <RowActionButton
        icon={SlidersHorizontal}
        label={LABELS.manageAttributes}
        onClick={handleOpen}
      />

      <AppDialog
        open={open}
        onOpenChange={handleOpenChange}
        icon={SlidersHorizontal}
        eyebrow="Catalog taxonomy"
        title={`${LABELS.categoryAttributes} — ${categoryName}`}
        description={LABELS.categoryAttributesHint}
        size="xl"
        submitting={loading}
        hideFooter
      >
        <AppDialogSection
          title="Existing attributes"
          hint={LABELS.categoryAttributesReorderHint}
          icon={SlidersHorizontal}
        >
          <AttributesSortableList
            rows={rows}
            loading={loading}
            onDragEnd={onDragEnd}
            onEdit={startEdit}
            onDelete={onDelete}
          />
        </AppDialogSection>

        <AppDialogSection
          title={editingId ? "Edit attribute" : "Add attribute"}
          hint="Configure attribute name, input type, and selectable options."
          icon={SlidersHorizontal}
        >
          <AttributeFormFields
            name={name}
            onNameChange={setName}
            type={type}
            onTypeChange={setType}
            options={options}
            onOptionsChange={setOptions}
            editingId={editingId}
            error={error}
            loading={loading}
            onReset={resetForm}
            onSave={onSave}
          />
        </AppDialogSection>
      </AppDialog>
    </>
  );
}
