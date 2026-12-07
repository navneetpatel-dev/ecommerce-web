"use client";

import { useCallback } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";

export type UserFilterKey =
  | "search"
  | "status"
  | "emailVerified"
  | "emailMarketingConsent"
  | "createdFrom"
  | "createdTo";

const USER_FILTER_KEYS: UserFilterKey[] = [
  "status",
  "emailVerified",
  "emailMarketingConsent",
  "createdFrom",
  "createdTo",
];

export function useAdminUsersFiltersState() {
  const urlFilters = useUrlFilterParams<UserFilterKey>({
    search: ["q"],
  });

  const search = urlFilters.get("search");
  const status = urlFilters.get("status");
  const emailVerified = urlFilters.get("emailVerified");
  const emailMarketingConsent = urlFilters.get("emailMarketingConsent");
  const createdFrom = urlFilters.get("createdFrom");
  const createdTo = urlFilters.get("createdTo");

  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const onClearFilters = useCallback(
    () => urlFilters.clearAll(USER_FILTER_KEYS),
    [urlFilters],
  );

  const responsive = useResponsiveTableFilters({
    onSearchChange: urlFilters.set("search"),
    onClear: onClearFilters,
  });

  return {
    search,
    debouncedSearch,
    status,
    emailVerified,
    emailMarketingConsent,
    createdFrom,
    createdTo,
    onSearchChange: urlFilters.set("search"),
    onStatusChange: urlFilters.set("status"),
    onEmailVerifiedChange: urlFilters.set("emailVerified"),
    onMarketingConsentChange: urlFilters.set("emailMarketingConsent"),
    onCreatedFromChange: urlFilters.set("createdFrom"),
    onCreatedToChange: urlFilters.set("createdTo"),
    onClear: onClearFilters,
    ...responsive,
  };
}
