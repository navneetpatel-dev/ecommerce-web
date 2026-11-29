"use client";

import { useContext } from "react";
import { useQuery } from "@tanstack/react-query";
import { categoriesApi } from "@/features/categories";
import { VariantCategoryContext } from "../../components/product-editor/variants/variantCategory.context";
import {
  asOptionName,
  asOptionValue,
  fromOptionPairs,
  sameOptionName,
  toOptionPairs,
  type OptionPair,
} from "../../utils/product-editor/optionPairs";

/**
 * A variant's options as fields: one for each filter of the product's category (and those above
 * it), then any others as name and value pairs. All are stored in the one options text.
 */
export function useVariantOptions(
  text: string,
  onChange: (text: string) => void,
) {
  const categoryId = useContext(VariantCategoryContext);
  const query = useQuery({
    queryKey: ["categories", "variant-options", categoryId],
    queryFn: () => categoriesApi.variantOptions(categoryId),
    enabled: Boolean(categoryId),
    staleTime: 1000 * 60 * 5,
  });
  const choices = query.data ?? [];
  const pairs = toOptionPairs(text);
  const indexOf = (name: string) =>
    pairs.findIndex((pair) => sameOptionName(pair.name, name));
  const emit = (next: OptionPair[]) => onChange(fromOptionPairs(next));

  const filters = choices.map((filter) => ({
    ...filter,
    value: pairs[indexOf(filter.name)]?.value ?? "",
  }));
  const others = pairs
    .map((pair, index) => ({ ...pair, index }))
    .filter(
      (pair) =>
        !choices.some((filter) => sameOptionName(filter.name, pair.name)),
    );

  /** An empty value takes the option off the variant. */
  const setFilter = (name: string, raw: string) => {
    const value = asOptionValue(raw);
    const at = indexOf(name);
    if (!value) return emit(pairs.filter((_, index) => index !== at));
    const pair = { name, value };
    return emit(
      at < 0
        ? [...pairs, pair]
        : pairs.map((old, index) => (index === at ? pair : old)),
    );
  };
  const setOther = (at: number, patch: Partial<OptionPair>) =>
    emit(
      pairs.map((pair, index) =>
        index === at
          ? {
              name: asOptionName(patch.name ?? pair.name),
              value: asOptionValue(patch.value ?? pair.value),
            }
          : pair,
      ),
    );
  const removeOther = (at: number) =>
    emit(pairs.filter((_, index) => index !== at));
  const addOther = () => emit([...pairs, { name: "", value: "" }]);

  return {
    needsCategory: !categoryId,
    failed: query.isError,
    filters,
    others,
    setFilter,
    setOther,
    removeOther,
    addOther,
  };
}
