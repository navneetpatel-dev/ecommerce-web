import { useQuery } from "@tanstack/react-query";
import { vendorBankApi } from "./vendorControls.api";

export const vendorControlKeys = {
  bank: (id: string) => ["admin", "vendor-bank", id] as const,
};

export const useVendorBankChanges = (id: string, page: number, limit: number) =>
  useQuery({
    // The page comes last, so a decision still refreshes every page.
    queryKey: [...vendorControlKeys.bank(id), page, limit] as const,
    queryFn: () => vendorBankApi.list(id, page, limit),
    placeholderData: (previous) => previous,
  });
