"use client";

import { useCallback, type ComponentProps } from "react";
import { Package } from "lucide-react";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { DiscardChangesDialog } from "@/shared/components/dialogs/DiscardChangesDialog.component";
import type { ProductDetail } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";
import { useDiscardChangesGuard } from "@/shared/hooks/dialogs/useDiscardChangesGuard.hook";
import { ProductEditorDialogBody } from "./ProductEditorDialogBody.component";
import type { ProductEditorForm } from "./ProductEditorForm.component";

type ProductEditorFormProps = ComponentProps<typeof ProductEditorForm>;

interface ProductEditorDialogProps {
  open: boolean;
  mode: "create" | "edit";
  /** Vendor edits are pending — closing asks for confirmation first. */
  isDirty?: boolean;
  onOpenChange: (open: boolean) => void;
  formProps: Omit<ProductEditorFormProps, "mode" | "onCancel">;
  onCancel: () => void;
  /** The saved product when editing, for the customer preview. */
  savedProduct?: ProductDetail | null;
}

/** Route-synced create/edit product dialog — matches admin workspace dialog patterns. */
export function ProductEditorDialog({
  open,
  mode,
  isDirty = false,
  onOpenChange,
  formProps,
  onCancel,
  savedProduct,
}: ProductEditorDialogProps) {
  const discard = useDiscardChangesGuard(isDirty);

  const performClose = useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);

  const handleOpenChange = (next: boolean) => {
    if (next) {
      onOpenChange(true);
      return;
    }
    discard.requestClose(performClose);
  };

  const handleCancel = () => {
    discard.requestClose(onCancel);
  };

  return (
    <>
      <AppDialog
        open={open}
        onOpenChange={handleOpenChange}
        icon={Package}
        eyebrow={mode === "edit" ? "Catalog editing" : "Catalog onboarding"}
        title={mode === "edit" ? LABELS.editProductTitle : LABELS.createProduct}
        description={
          mode === "edit" ? LABELS.editProductBody : LABELS.createProductBody
        }
        size="2xl"
        hideFooter
      >
        <ProductEditorDialogBody
          mode={mode}
          formProps={formProps}
          onCancel={handleCancel}
          savedProduct={savedProduct}
        />
      </AppDialog>

      <DiscardChangesDialog
        open={discard.confirmOpen}
        onOpenChange={discard.handleConfirmOpenChange}
        onDiscard={discard.confirmDiscard}
        onKeepEditing={discard.cancelDiscard}
      />
    </>
  );
}
