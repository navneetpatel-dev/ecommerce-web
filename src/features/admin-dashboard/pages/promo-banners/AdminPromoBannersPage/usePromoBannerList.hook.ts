"use client";
import { useCallback, useMemo, useState } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import { usePromoBanners } from "./usePromoBanners.hook";
import { buildPromoBannerColumns } from "./promoBannerColumns";
const PAGE_SIZE = 20;
type PromoFilterKey =
  "search" | "status" | "linkType" | "hasImage" | "startFrom" | "endTo";
export function usePromoBannerList() {
  const [page, setPage] = useState(1);
  const urlFilters = useUrlFilterParams<PromoFilterKey>({ search: ["q"] });
  const searchQuery = urlFilters.get("search");
  const statusFilter = urlFilters.get("status") || "ALL";
  const linkTypeFilter = urlFilters.get("linkType");
  const hasImageFilter = urlFilters.get("hasImage");
  const startFrom = urlFilters.get("startFrom");
  const endTo = urlFilters.get("endTo");
  const debouncedSearch = useDebouncedValue(searchQuery.trim(), 350);

  const promo = usePromoBanners({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch || undefined,
    status: statusFilter !== "ALL" ? statusFilter : undefined,
    linkType: linkTypeFilter || undefined,
    hasImage: hasImageFilter || undefined,
    startFrom: startFrom || undefined,
    endTo: endTo || undefined,
  });

  const columns = useMemo(() => buildPromoBannerColumns(), []);

  const isFiltered = Boolean(
    debouncedSearch ||
    statusFilter !== "ALL" ||
    linkTypeFilter ||
    hasImageFilter ||
    startFrom ||
    endTo,
  );

  const pagination = useMemo(() => {
    const meta = promo.paginationMeta;
    const from = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;
    const to = Math.min(meta.page * meta.limit, meta.total);
    return {
      page: meta.page,
      totalPages: Math.max(1, meta.totalPages),
      total: meta.total,
      from,
      to,
      isFiltered,
      onPageChange: setPage,
    };
  }, [promo.paginationMeta, isFiltered]);

  const setFilter = useCallback(
    (key: PromoFilterKey, value: string) => {
      setPage(1);
      urlFilters.set(key)(value);
    },
    [urlFilters],
  );

  const handleResetFilters = useCallback(() => {
    setPage(1);
    urlFilters.clearAll([
      "search",
      "status",
      "linkType",
      "hasImage",
      "startFrom",
      "endTo",
    ]);
  }, [urlFilters]);

  const openCreate = () => promo.setIsCreateOpen(true);
  const onSearchQueryChange = (value: string) => setFilter("search", value);
  const onStatusFilterChange = (value: string) =>
    setFilter("status", value === "ALL" ? "" : value);
  const onLinkTypeFilterChange = (value: string) =>
    setFilter("linkType", value);
  const onHasImageFilterChange = (value: string) =>
    setFilter("hasImage", value);
  const onStartFromChange = (value: string) => setFilter("startFrom", value);
  const onEndToChange = (value: string) => setFilter("endTo", value);
  return {
    promo,
    columns,
    pagination,
    searchQuery,
    statusFilter,
    linkTypeFilter,
    hasImageFilter,
    startFrom,
    endTo,
    handleResetFilters,
    openCreate,
    onSearchQueryChange,
    onStatusFilterChange,
    onLinkTypeFilterChange,
    onHasImageFilterChange,
    onStartFromChange,
    onEndToChange,
  };
}
