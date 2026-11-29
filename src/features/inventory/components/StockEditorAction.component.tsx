"use client";

import { Package, Save } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { Input } from "@/shared/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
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
  const errorMessage = editor.error ? (
    <p role="alert" className={styles.editorError}>
      {editor.error}
    </p>
  ) : null;

  return (
    <Dialog open={editor.open} onOpenChange={editor.handleOpenChange}>
      <DialogTrigger asChild>
        <RowActionButton kind="edit" icon={Package} label={LABELS.editStock} />
      </DialogTrigger>
      <DialogContent className={styles.dialog}>
        <form onSubmit={editor.handleSave}>
          <DialogHeader>
            <DialogTitle>{LABELS.updateStock}</DialogTitle>
            <DialogDescription>{subject}</DialogDescription>
          </DialogHeader>

          <div className={styles.editorBody}>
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
            {errorMessage}
          </div>

          <DialogFooter className={styles.editorFooter}>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={editor.handleCancel}
            >
              {LABELS.cancel}
            </Button>
            <Button type="submit" size="sm" loading={editor.pending}>
              <Save className={styles.editorSaveIcon} aria-hidden />
              <span>{LABELS.save}</span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
