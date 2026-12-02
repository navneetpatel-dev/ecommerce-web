"use client";

import { useRefreshCatalog } from "@/features/products";
import { useProductEditorState } from "@/features/products";

/** The vendor's product form: the shared editor state, refreshing the page after a save. */
export function useVendorProductFormState(options: {
  mode: "create" | "edit" | null;
  editId: string | null;
  close: () => void;
}) {
  const refreshCatalog = useRefreshCatalog();
  return useProductEditorState({
    ...options,
    onSaved: refreshCatalog,
  });
}
