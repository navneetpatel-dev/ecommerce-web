"use client";

import { useMemo } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { categoriesApi } from "../../../api/browse/categories.api";
import { categoryKeys } from "../../../api/browse/categories.queries";
import { facetNarrowingOf } from "../../../utils/facets/facetNarrowing";
import { useProductList, parseFacetSelections } from "@/features/products";
import type { ProductFilters } from "@/features/products";

function parseOptionalNumber(value: string | null): number | undefined {
  if (value === null || value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

export function useCategoryPlpData(slugPath: string[]) {
  const searchParams = useSearchParams();
  const path = slugPath.join("/");

  const categoryQuery = useQuery({
    queryKey: categoryKeys.resolve(path),
    queryFn: () => categoriesApi.resolvePath(path),
    enabled: slugPath.length > 0,
    retry: false,
  });

  const facetSelections = useMemo(
    () => parseFacetSelections(searchParams),
    [searchParams],
  );

  const filters: ProductFilters = useMemo(
    () => ({
      categoryId: categoryQuery.data?.id,
      includeDescendants: true,
      minPrice: parseOptionalNumber(searchParams.get("minPrice")),
      maxPrice: parseOptionalNumber(searchParams.get("maxPrice")),
      rating: parseOptionalNumber(searchParams.get("rating")),
      inStock: searchParams.get("inStock") === "true" ? true : undefined,
      sort: searchParams.get("sort") || undefined,
      page: parseOptionalNumber(searchParams.get("page")) || 1,
      limit: 20,
      attrs: facetSelections,
    }),
    [categoryQuery.data?.id, searchParams, facetSelections],
  );

  const narrowing = facetNarrowingOf(filters);
  const facetsQuery = useQuery({
    queryKey: categoryKeys.facets(
      categoryQuery.data?.id,
      facetSelections,
      narrowing,
    ),
    queryFn: () =>
      categoriesApi.facets(categoryQuery.data!.id, facetSelections, narrowing),
    enabled: Boolean(categoryQuery.data?.id),
    // Counts update in place as the shopper narrows, without the filters blinking out.
    placeholderData: keepPreviousData,
  });

  const productsQuery = useProductList(filters, {
    enabled: Boolean(categoryQuery.data?.id),
  });

  return {
    categoryQuery,
    facetsQuery,
    facetSelections,
    filters,
    productsQuery,
  };
}
