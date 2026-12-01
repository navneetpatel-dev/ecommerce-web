"use client";

import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";

const FILTER_KEYS = [
  "search",
  "status",
  "type",
  "vendorId",
  "discountBearer",
  "stackable",
  "showInOffers",
  "startFrom",
  "endTo",
] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

/** The coupon list filters, kept in the URL; any change goes back to the first page. */
export function useAdminCouponFilters(resetPage: () => void) {
  const urlFilters = useUrlFilterParams<FilterKey>({ search: ["q"] });
  const search = urlFilters.get("search");
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const change = (key: FilterKey) => (value: string) => {
    urlFilters.set(key)(value);
    resetPage();
  };

  const clear = () => {
    urlFilters.clearAll([...FILTER_KEYS]);
    resetPage();
  };

  return {
    debouncedSearch,
    values: {
      search,
      status: urlFilters.get("status"),
      type: urlFilters.get("type"),
      vendorId: urlFilters.get("vendorId"),
      discountBearer: urlFilters.get("discountBearer"),
      stackable: urlFilters.get("stackable"),
      showInOffers: urlFilters.get("showInOffers"),
      startFrom: urlFilters.get("startFrom"),
      endTo: urlFilters.get("endTo"),
    },
    onSearchChange: change("search"),
    onStatusChange: change("status"),
    onTypeChange: change("type"),
    onVendorChange: change("vendorId"),
    onDiscountBearerChange: change("discountBearer"),
    onStackableChange: change("stackable"),
    onShowInOffersChange: change("showInOffers"),
    onStartFromChange: change("startFrom"),
    onEndToChange: change("endTo"),
    onClear: clear,
  };
}
