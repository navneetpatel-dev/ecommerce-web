"use client";

import { useEffect, useState } from "react";
import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";

type CategoryData = Record<string, unknown>;

/** The full category behind a detail dialog; null while loading or if it can't be read. */
export function useCategoryDetail(categoryId: string | null) {
  const [loaded, setLoaded] = useState<{
    id: string;
    data: CategoryData | null;
  } | null>(null);

  useEffect(() => {
    if (!categoryId) return;
    let cancelled = false;
    const keep = (data: CategoryData | null) => {
      if (!cancelled) setLoaded({ id: categoryId, data });
    };
    apiClient
      .get<CategoryData>(API.categories.detail(categoryId))
      .then(keep)
      .catch(() => keep(null));
    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  const current = loaded && loaded.id === categoryId ? loaded : null;
  return {
    fetched: current?.data ?? null,
    isLoading: Boolean(categoryId) && !current,
  };
}
