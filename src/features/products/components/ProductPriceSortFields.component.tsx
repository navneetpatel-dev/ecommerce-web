"use client";

import { LABELS } from "@/shared/constants/labels";
import { Input } from "@/shared/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";

export interface ProductPriceSortFieldsProps {
  idPrefix: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;

  onMinPriceChange?: (val: string) => void;
  onMaxPriceChange?: (val: string) => void;
  onSortChange?: (val: string) => void;
}

const ALL_OPTION = "__ALL__";

const SORT_OPTIONS = [
  { value: ALL_OPTION, label: "Default Sort" },
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "trending", label: "Trending / Popular" },
];

export function ProductPriceSortFields(props: ProductPriceSortFieldsProps) {
  const {
    idPrefix,
    minPrice = "",
    maxPrice = "",
    sort = "",

    onMinPriceChange,
    onMaxPriceChange,
    onSortChange,
  } = props;

  const changeMin = (event: React.ChangeEvent<HTMLInputElement>) =>
    onMinPriceChange?.(event.target.value);
  const changeMax = (event: React.ChangeEvent<HTMLInputElement>) =>
    onMaxPriceChange?.(event.target.value);
  const changeSort = (value: string) =>
    onSortChange?.(value === ALL_OPTION ? "" : value);
  return (
    <>
      <FormFieldFrame
        label={LABELS.priceFilterMinLabel}
        htmlFor={`${idPrefix}-min-price`}
      >
        <Input
          id={`${idPrefix}-min-price`}
          type="number"
          min={0}
          placeholder={LABELS.priceFilterMinPlaceholder}
          value={minPrice}
          onChange={changeMin}
        />
      </FormFieldFrame>

      <FormFieldFrame
        label={LABELS.priceFilterMaxLabel}
        htmlFor={`${idPrefix}-max-price`}
      >
        <Input
          id={`${idPrefix}-max-price`}
          type="number"
          min={0}
          placeholder={LABELS.priceFilterMaxPlaceholder}
          value={maxPrice}
          onChange={changeMax}
        />
      </FormFieldFrame>

      <FormFieldFrame label="Sort By" htmlFor={`${idPrefix}-sort`}>
        <Select value={sort || ALL_OPTION} onValueChange={changeSort}>
          <SelectTrigger id={`${idPrefix}-sort`}>
            <SelectValue placeholder="Default Sort" />
          </SelectTrigger>
          <SelectContent>
            <SortOptions />
          </SelectContent>
        </Select>
      </FormFieldFrame>
    </>
  );
}
function SortOptions() {
  return SORT_OPTIONS.map((opt) => (
    <SelectItem key={opt.value} value={opt.value}>
      {opt.label}
    </SelectItem>
  ));
}
