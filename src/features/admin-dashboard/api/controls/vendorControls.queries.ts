import { useQuery } from "@tanstack/react-query";
import { vendorBankApi } from "./vendorControls.api";

export const vendorControlKeys = {
  bank: (id: string) => ["admin", "vendor-bank", id] as const,
};

export const useVendorBankChanges = (id: string) =>
  useQuery({
    queryKey: vendorControlKeys.bank(id),
    queryFn: () => vendorBankApi.list(id),
  });
