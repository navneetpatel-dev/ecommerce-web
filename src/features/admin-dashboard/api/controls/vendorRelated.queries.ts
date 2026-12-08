import { useQuery } from "@tanstack/react-query";
import type { VendorRelatedKind } from "../../types/controls/vendorRelated.types";
import { vendorRelatedApi } from "./vendorRelated.api";

export const useVendorRelated = (
  kind: VendorRelatedKind,
  vendorId: string,
  page: number,
  status: string,
  enabled = true,
) =>
  useQuery({
    queryKey: [
      "admin",
      "vendor-related",
      kind,
      vendorId,
      page,
      status,
    ] as const,
    queryFn: () => vendorRelatedApi.list(kind, vendorId, page, status),
    placeholderData: (previous) => previous,
    enabled,
  });

export const useVendorTickets = (
  vendorId: string,
  cursor: string | null,
  status: string,
  enabled = true,
) =>
  useQuery({
    queryKey: [
      "admin",
      "vendor-related",
      "tickets-all",
      vendorId,
      status,
      cursor,
    ] as const,
    queryFn: () => vendorRelatedApi.listTickets(vendorId, cursor, status),
    placeholderData: (previous) => previous,
    enabled,
  });
