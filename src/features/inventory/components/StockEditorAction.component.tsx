"use client";

import { Package } from "lucide-react";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { Input } from "@/shared/components/ui/input";
import { AppDialog } from "@/shared/components/dialogs/AppDialog.component";
import { AppDialogSection } from "@/shared/components/dialogs/AppDialogSection.component";
import { FormFieldFrame } from "@/shared/components/forms";
import { LABELS } from "@/shared/constants/labels";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import type { StockRow } from "@/shared/api/inventory.api";
import { useStockEditorDialog } from "../hooks/useStockEditorDialog.hook";
import { inventoryStyles as styles } from "../styles/inventory.styles";

interface StockEditorActionProps {
  row: StockRow;
  reload: () => void;
}

/** "Edit stock" in a row menu, with its dialog. */
export function StockEditorAction({ row, reload }: StockEditorActionProps) {
  const editor = useStockEditorDialog(row.stock, row.id, reload);
  const inputId = `stock-input-${row.id}`;
  const subject = formatLabel(LABELS.stockHistoryFor, {
    name: row.productName,
    sku: row.sku,
  });

  return (
    <AppDialog
      open={editor.open}
      onOpenChange={editor.handleOpenChange}
      trigger={
        <RowActionButton kind="edit" icon={Package} label={LABELS.editStock} />
      }
      icon={Package}
      eyebrow="Inventory"
      title={LABELS.updateStock}
      description={subject}
      size="sm"
      submitting={editor.pending}
      onSubmit={editor.handleSave}
      submitLabel={LABELS.save}
    >
      <AppDialogSection
        title="Available quantity"
        hint="Enter the updated sellable stock count for this SKU."
        icon={Package}
      >
        <FormFieldFrame label={LABELS.stock} htmlFor={inputId}>
          <Input
            id={inputId}
            type="text"
            inputMode="numeric"
            value={editor.stock}
            onChange={editor.handleStockChange}
            placeholder={String(row.stock)}
          />
        </FormFieldFrame>
        {editor.error ? (
          <p role="alert" className={styles.editorError}>
            {editor.error}
          </p>
        ) : null}
      </AppDialogSection>
    </AppDialog>
  );
}
