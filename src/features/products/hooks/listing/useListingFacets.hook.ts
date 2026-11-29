import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  categoriesApi,
  categoryKeys,
  facetNarrowingOf,
} from "@/features/categories";
import type { ProductFilters } from "../../api/listing/products.api";

/** The chosen category's filters on a results page (search included), counted as it is narrowed. */
export function useListingFacets(filters: ProductFilters) {
  const { categoryId } = filters;
  const selected = filters.attrs ?? {};
  const narrowing = facetNarrowingOf(filters);
  const query = useQuery({
    queryKey: categoryKeys.facets(categoryId, selected, narrowing),
    queryFn: () => categoriesApi.facets(categoryId!, selected, narrowing),
    enabled: Boolean(categoryId),
    placeholderData: keepPreviousData,
  });
  return categoryId ? (query.data?.facets ?? []) : [];
}
