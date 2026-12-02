"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchComparedProducts } from "../../utils/compare/fetchComparedProducts";
import { useEffect } from "react";
import {
  MAX_COMPARED_PRODUCTS,
  MIN_COMPARED_PRODUCTS,
} from "../../constants/compare/compare";
import { useCompareStore } from "../../stores/compare/compare.store";

/**
 * Compare tray for any surface (PLP bar + /compare page). The store read is
 * deferred to an effect because sessionStorage is not available during SSR.
 */
export function useCompare() {
  const mode = useCompareStore((state) => state.mode);
  const products = useCompareStore((state) => state.products);
  const toggleMode = useCompareStore((state) => state.toggleMode);
  const toggle = useCompareStore((state) => state.toggle);
  const clear = useCompareStore((state) => state.clear);
  const hydrate = useCompareStore((state) => state.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  const ids = products.map((product) => product.id);
  const current = useQuery({
    queryKey: ["products", "compare-public", ids],
    queryFn: () => fetchComparedProducts(ids),
    enabled: ids.length > 0,
    staleTime: 0,
    refetchOnWindowFocus: true,
    refetchInterval: 30000,
  });
  const fresh = ids.length ? (current.data?.products ?? []) : [];
  return {
    compareMode: mode,
    comparedProducts: fresh,
    isRefreshing: current.isFetching,
    unavailableCount: current.data?.unavailable ?? 0,
    failedCount: current.data?.failed ?? 0,
    retry: () => {
      void current.refetch();
    },
    hasSelections: ids.length > 0,
    comparedIds: ids,
    compareAtLimit: products.length >= MAX_COMPARED_PRODUCTS,
    canCompare: fresh.length >= MIN_COMPARED_PRODUCTS,
    toggleCompareMode: toggleMode,
    toggleCompareProduct: toggle,
    clearComparedProducts: clear,
    hydrate,
  };
}
