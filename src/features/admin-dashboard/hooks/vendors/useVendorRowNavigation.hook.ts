"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { PATHS } from "@/shared/constants/paths/paths";

/** A vendor row's View (and row click): straight to the store's page, wherever the vendor is listed. */
export function useVendorRowNavigation() {
  const router = useRouter();
  return useCallback(
    (row: { id: string | number }) =>
      router.push(PATHS.admin.vendorDetail(String(row.id))),
    [router],
  );
}
