"use client";

import { useCallback, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import type { AdminVendorsAllFiltersModel } from "../../types/vendors/adminVendorsPage.types";

type VendorExtraFilterKey =
  | "entityType"
  | "kycVerified"
  | "codEnabled"
  | "payoutFrequency"
  | "state"
  | "createdFrom"
  | "createdTo";

const VENDOR_EXTRA_FILTER_KEYS: VendorExtraFilterKey[] = [
  "entityType",
  "kycVerified",
  "codEnabled",
  "payoutFrequency",
  "state",
  "createdFrom",
  "createdTo",
];

export function useAdminVendorsFiltersState() {
  const searchParams = useSearchParams();
  const urlFilters = useUrlFilterParams<VendorExtraFilterKey>();

  const [userSearch, setUserSearch] = useState<string | null>(null);
  const [userStatus, setUserStatus] = useState<string | null>(null);

  const search =
    userSearch ?? searchParams.get("search") ?? searchParams.get("q") ?? "";
  const status = userStatus ?? searchParams.get("status") ?? "";
  const entityType = urlFilters.get("entityType");
  const kycVerified = urlFilters.get("kycVerified");
  const codEnabled = urlFilters.get("codEnabled");
  const payoutFrequency = urlFilters.get("payoutFrequency");
  const state = urlFilters.get("state");
  const createdFrom = urlFilters.get("createdFrom");
  const createdTo = urlFilters.get("createdTo");

  const debouncedSearch = useDebouncedValue(search.trim(), 350);
  const debouncedState = useDebouncedValue(state.trim(), 350);

  const activeFilterCount = [
    status,
    entityType,
    kycVerified,
    codEnabled,
    payoutFrequency,
    state.trim(),
    createdFrom,
    createdTo,
  ].filter(Boolean).length;

  const onClearFilters = useCallback(() => {
    setUserStatus("");
    urlFilters.clearAll(VENDOR_EXTRA_FILTER_KEYS);
  }, [urlFilters]);

  const responsive = useResponsiveTableFilters({
    onSearchChange: setUserSearch,
    onClear: onClearFilters,
  });

  const filters: AdminVendorsAllFiltersModel = {
    search,
    status,
    entityType,
    kycVerified,
    codEnabled,
    payoutFrequency,
    state,
    createdFrom,
    createdTo,
    activeFilterCount,
    onSearchChange: setUserSearch,
    onStatusChange: setUserStatus,
    onEntityTypeChange: urlFilters.set("entityType"),
    onKycVerifiedChange: urlFilters.set("kycVerified"),
    onCodEnabledChange: urlFilters.set("codEnabled"),
    onPayoutFrequencyChange: urlFilters.set("payoutFrequency"),
    onStateChange: urlFilters.set("state"),
    onCreatedFromChange: urlFilters.set("createdFrom"),
    onCreatedToChange: urlFilters.set("createdTo"),
    onClearFilters,
    ...responsive,
  };

  return { filters, debouncedSearch, debouncedState };
}
