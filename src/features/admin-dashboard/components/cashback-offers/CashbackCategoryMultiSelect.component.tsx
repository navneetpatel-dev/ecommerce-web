"use client";

import { ProductCategoryOption } from "@/features/products";
import { InfiniteMultiSelect } from "@/shared/components/InfiniteMultiSelect";
import { LABELS } from "@/shared/constants/labels";
import { useCashbackCategorySelection } from "../../hooks/cashback-offers/useCashbackCategorySelection.hook";
import { adminCashbackOffersStyles as styles } from "../../styles/cashback-offers/adminCashbackOffers.styles";
import { CashbackCategorySelectionSummary } from "./CashbackCategorySelection.component";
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
  const { items, loading, remove } = useCashbackCategorySelection(
    value,
    onChange,
  );

  return (
    <div className={styles.categoryField}>
      <CashbackCategorySelectionSummary
        items={items}
        loading={loading}
        onRemove={remove}
      />
      <InfiniteMultiSelect
        value={value}
        onChange={onChange}
        error={error}
        fetchPage={fetchCashbackCategoryOptions}
        renderOption={renderCategory}
        searchPlaceholder={LABELS.searchCategories}
        emptyMessage={LABELS.noCategoriesFound}
        showSummary={false}
        idPrefix="cashback-category"
      />
    </div>
  );
}
