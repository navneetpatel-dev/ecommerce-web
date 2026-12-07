import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import type { VendorRelatedKind } from "../../types/controls/vendorRelated.types";
import { vendorRelatedApi } from "./vendorRelated.api";

export const useVendorRelated = (
  kind: VendorRelatedKind,
  vendorId: string,
  page: number,
) =>
  useQuery({
    queryKey: ["admin", "vendor-related", kind, vendorId, page] as const,
    queryFn: () => vendorRelatedApi.list(kind, vendorId, page),
    placeholderData: (previous) => previous,
  });

export const useVendorTickets = (vendorId: string) =>
  useInfiniteQuery({
    queryKey: ["admin", "vendor-related", "tickets-all", vendorId] as const,
    queryFn: ({ pageParam }) =>
      vendorRelatedApi.listTickets(vendorId, pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => last.nextCursor,
  });
