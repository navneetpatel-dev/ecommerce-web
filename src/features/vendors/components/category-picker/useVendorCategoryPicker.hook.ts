import { useState, type ChangeEvent } from "react";
import { useQueries, useQuery } from "@tanstack/react-query";
import { productsApi, type CategoryPickerItem } from "@/features/products";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import type {
  CategoryCrumb,
  SelectedCategory,
  VendorCategoryPickerProps,
} from "./vendorCategoryPicker.types";
const PAGE_SIZE = 6;
export function useVendorCategoryPicker({
  selectedIds,
  onChange,
  fetchPage = productsApi.categoryPicker,
}: VendorCategoryPickerProps) {
  const [browse, setBrowse] = useState({
    trail: [] as CategoryCrumb[],
    page: 1,
    search: "",
  });
  const [known, setKnown] = useState<Record<string, CategoryPickerItem>>({});
  const search = useDebouncedValue(browse.search.trim(), 250);
  const waiting = search !== browse.search.trim();
  const parentId = browse.trail.at(-1)?.id ?? "root";
  const query = useQuery({
    queryKey: ["vendor-creation-categories", parentId, search, browse.page],
    queryFn: () =>
      fetchPage({
        page: browse.page,
        limit: PAGE_SIZE,
        parentId: search ? undefined : parentId,
        search: search || undefined,
      }),
    enabled: !waiting,
    staleTime: 30_000,
  });
  const lookups = useQueries({
    queries: selectedIds.map((id) => ({
      queryKey: ["vendor-creation-category", id],
      queryFn: () => fetchPage({ page: 1, limit: 1, id }),
      enabled: !known[id],
      staleTime: 60_000,
    })),
  });
  const selected: SelectedCategory[] = selectedIds.map((id, index) => ({
    id,
    item: known[id] ?? lookups[index]?.data?.items[0],
    loading: !known[id] && lookups[index]?.isPending,
    failed: !known[id] && Boolean(lookups[index]?.isError),
  }));
  const changeSearch = (event: ChangeEvent<HTMLInputElement>) =>
    setBrowse((previous) => ({
      ...previous,
      search: event.target.value,
      page: 1,
    }));
  const clearSearch = () =>
    setBrowse((previous) => ({ ...previous, search: "", page: 1 }));
  const navigate = (index: number) =>
    setBrowse((previous) => ({
      trail: previous.trail.slice(0, index + 1),
      page: 1,
      search: "",
    }));
  const openCategory = (item: CategoryPickerItem) =>
    setBrowse({
      trail: [
        ...(item.ancestors ?? browse.trail),
        { id: item.id, name: item.name },
      ],
      page: 1,
      search: "",
    });
  const toggle = (item: CategoryPickerItem, checked: boolean) => {
    if (checked) setKnown((previous) => ({ ...previous, [item.id]: item }));
    onChange(item.id, checked);
  };
  const remove = (id: string) => onChange(id, false);
  const previousPage = () =>
    setBrowse((previous) => ({
      ...previous,
      page: Math.max(1, previous.page - 1),
    }));
  const nextPage = () =>
    setBrowse((previous) => ({ ...previous, page: previous.page + 1 }));
  const retry = () => {
    void query.refetch();
  };
  const loading = waiting || query.isPending;
  const total = loading || query.isError ? 0 : (query.data?.total ?? 0);
  const totalPages = Math.max(1, query.data?.totalPages ?? 1);
  return {
    search: browse.search,
    searching: Boolean(search),
    trail: browse.trail,
    page: browse.page,
    selected,
    selectedCount: `${selectedIds.length} selected`,
    items: query.data?.items ?? [],
    loading,
    error: !waiting && query.error,
    showResults: !loading && !query.isError,
    resultSummary: search
      ? `Search results across all categories`
      : (browse.trail.at(-1)?.name ?? "All categories"),
    emptyMessage: search
      ? "No matching categories. Try another name."
      : "No active categories in this level.",
    total,
    totalPages,
    pageSummary: loading
      ? "Loading…"
      : query.isError
        ? "Unavailable"
        : `Page ${browse.page} of ${totalPages}`,
    from: total ? (browse.page - 1) * PAGE_SIZE + 1 : 0,
    to: Math.min(browse.page * PAGE_SIZE, total),
    previousDisabled: loading || query.isFetching || browse.page <= 1,
    nextDisabled: loading || query.isFetching || browse.page >= totalPages,
    changeSearch,
    clearSearch,
    navigate,
    openCategory,
    toggle,
    remove,
    previousPage,
    nextPage,
    retry,
  };
}
