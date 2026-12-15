import { useVendorTablePagination } from "../overview/useVendorTablePagination.hook";
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { returnsApi } from "@/features/returns";
import { vendorKeys } from "../../api/overview/vendor.queries";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";

/**
 * Vendor return management data: list of returns on this vendor's suborders.
 */
export function useVendorReturnManagement() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [reasonCode, setReasonCode] = useState("");
  const [createdFrom, setCreatedFrom] = useState("");
  const [createdTo, setCreatedTo] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const queryFilters = useMemo(
    () => ({
      search: debouncedSearch || undefined,
      status: status || undefined,
      type: type || undefined,
      reasonCode: reasonCode || undefined,
      createdFrom: createdFrom || undefined,
      createdTo: createdTo || undefined,
    }),
    [debouncedSearch, status, type, reasonCode, createdFrom, createdTo],
  );

  const { data, isLoading, isFetching, isError, error, refetch } = useQuery({
    queryKey: vendorKeys.returns.page(page, queryFilters),
    queryFn: () => returnsApi.vendorList(page, undefined, queryFilters),
  });

  const applyFilter =
    (setFilter: (value: string) => void) => (value: string) => {
      setFilter(value);
      setPage(1);
    };

  const handleClearFilters = () => {
    setSearch("");
    setStatus("");
    setType("");
    setReasonCode("");
    setCreatedFrom("");
    setCreatedTo("");
    setPage(1);
  };

  const loadError = isError
    ? getApiErrorMessage(error, LABELS.couldNotLoadReturns)
    : null;

  const hasActiveFilters = Boolean(
    search || status || type || reasonCode || createdFrom || createdTo,
  );
  const pagination = useVendorTablePagination(
    data,
    page,
    setPage,
    hasActiveFilters,
  );
  return {
    data,
    pagination,
    refreshing: isFetching,
    refetch,
    isLoading,
    loadError,
    filters: {
      search,
      status,
      type,
      reasonCode,
      createdFrom,
      createdTo,
      onSearchChange: applyFilter(setSearch),
      onStatusChange: applyFilter(setStatus),
      onTypeChange: applyFilter(setType),
      onReasonCodeChange: applyFilter(setReasonCode),
      onCreatedFromChange: applyFilter(setCreatedFrom),
      onCreatedToChange: applyFilter(setCreatedTo),
      onClear: handleClearFilters,
    },
    hasActiveFilters,
  };
}
