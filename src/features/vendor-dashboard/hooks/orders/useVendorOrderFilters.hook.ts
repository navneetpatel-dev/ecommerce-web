import { useState } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";

const emptyFilters = {
  search: "",
  status: "",
  paymentStatus: "",
  paymentMethod: "",
  createdFrom: "",
  createdTo: "",
};

export function useVendorOrderFilters(
  targetVendorId: string | undefined,
  setPage: (page: number) => void,
) {
  const [filters, setFilters] = useState(emptyFilters);
  const search = useDebouncedValue(filters.search.trim(), 350);

  const changeFilter = (key: keyof typeof emptyFilters) => (value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
    setPage(1);
  };

  const onClear = () => {
    setFilters(emptyFilters);
    setPage(1);
  };

  return {
    queryFilters: { ...filters, search, vendorId: targetVendorId },
    hasActiveFilters: Object.values(filters).some(Boolean),
    filters: {
      ...filters,
      onSearchChange: changeFilter("search"),
      onStatusChange: changeFilter("status"),
      onPaymentStatusChange: changeFilter("paymentStatus"),
      onPaymentMethodChange: changeFilter("paymentMethod"),
      onCreatedFromChange: changeFilter("createdFrom"),
      onCreatedToChange: changeFilter("createdTo"),
      onClear,
    },
  };
}
