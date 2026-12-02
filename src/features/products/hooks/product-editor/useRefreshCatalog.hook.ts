"use client";
import { useQueryClient } from "@tanstack/react-query";
import { invalidateCatalog } from "../../utils/product-editor/invalidateCatalog";
export function useRefreshCatalog() {
  const client = useQueryClient();
  return () => {
    void invalidateCatalog(client);
  };
}
