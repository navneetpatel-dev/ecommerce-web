"use client";

import { ProductCategoryOption } from "@/features/products";
import { InfiniteMultiSelect } from "@/shared/components/InfiniteMultiSelect";
import { LABELS } from "@/shared/constants/labels";
import {
  fetchCashbackCategoryOptions,
  type CashbackCategoryOption,
} from "../../utils/cashback-offers/cashbackCategoryOptions";

interface CashbackCategoryMultiSelectProps {
  value: string[];
  onChange: (ids: string[]) => void;
  error?: boolean;
}

function renderCategory({
  name,
  depth,
  imageUrl,
  path,
}: CashbackCategoryOption) {
  return (
    <ProductCategoryOption
      name={name}
      depth={depth}
      imageUrl={imageUrl}
      path={path}
    />
  );
}

export function CashbackCategoryMultiSelect({
  value,
  onChange,
  error,
}: CashbackCategoryMultiSelectProps) {
  return (
    <InfiniteMultiSelect
      value={value}
      onChange={onChange}
      error={error}
      fetchPage={fetchCashbackCategoryOptions}
      renderOption={renderCategory}
      searchPlaceholder={LABELS.searchCategories}
      emptyMessage={LABELS.noCategoriesFound}
      idPrefix="cashback-category"
    />
  );
}
