"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useInventoryStockEditor } from "./useInventoryStockEditor.hook";

/** The stock dialog of one row: opening, typing and saving. */
export function useStockEditorDialog(
  currentStock: number,
  variantId: string,
  reload: () => void,
) {
  const [open, setOpen] = useState(false);
  const editor = useInventoryStockEditor(currentStock, variantId);

  const handleOpenChange = (next: boolean) => {
    if (next) editor.reset();
    setOpen(next);
  };
  const handleStockChange = (event: ChangeEvent<HTMLInputElement>) =>
    editor.setStock(
      event.target.value.replace(/\D/g, "").replace(/^0+(?=\d)/, ""),
    );
  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    if (await editor.save(reload)) setOpen(false);
  };
  const handleCancel = () => setOpen(false);

  return {
    open,
    stock: editor.stock,
    pending: editor.pending,
    error: editor.error,
    handleOpenChange,
    handleStockChange,
    handleSave,
    handleCancel,
  };
}
