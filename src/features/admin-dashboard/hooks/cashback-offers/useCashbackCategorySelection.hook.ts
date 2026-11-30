"use client";

import { useMemo } from "react";
import { useCategories } from "@/features/categories";
import type { Category } from "@/shared/api/types";
import { LABELS } from "@/shared/constants/labels";

export interface CashbackCategorySelection {
  id: string;
  name: string;
  path?: string;
  imageUrl?: string | null;
}

function indexCategories(categories: Category[]) {
  const index = new Map<string, CashbackCategorySelection>();
  const visit = (nodes: Category[], ancestors: string[]) => {
    for (const { id, name, imageUrl, children } of nodes) {
      index.set(id, { id, name, imageUrl, path: ancestors.join(" › ") });
      if (children?.length) visit(children, [...ancestors, name]);
    }
  };
  visit(categories, []);
  return index;
}

/** Resolve saved choices independently of the picker’s current page or search. */
export function useCashbackCategorySelection(
  value: string[],
  onChange: (ids: string[]) => void,
) {
  const { data, isPending } = useCategories({ enabled: value.length > 0 });
  const index = useMemo(() => (data ? indexCategories(data) : null), [data]);
  const items = value.map(
    (id) =>
      index?.get(id) ?? {
        id,
        name: LABELS.cashbackOfferUnavailableCategory,
        path: id,
      },
  );

  const remove = (id: string) => onChange(value.filter((item) => item !== id));

  return { items, loading: isPending && value.length > 0, remove };
}
