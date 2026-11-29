import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "./categories.api";
import type { FacetNarrowing } from "../../utils/facets/facetNarrowing";

export const categoryKeys = {
  all: ["categories"] as const,
  resolve: (path: string) => [...categoryKeys.all, "resolve", path] as const,
  facets: (
    categoryId: string | undefined,
    selections: Record<string, string[]>,
    narrowing: FacetNarrowing = {},
  ) =>
    [...categoryKeys.all, "facets", categoryId, selections, narrowing] as const,
};

export function useCategories(options: { enabled?: boolean } = {}) {
  return useQuery({
    queryKey: categoryKeys.all,
    queryFn: () => categoriesApi.list(),
    staleTime: 1000 * 60 * 5,
    enabled: options.enabled ?? true,
  });
}
