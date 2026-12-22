"use client";
import { ProductPriceSortFields } from "@/features/products";
import { productPriceStyles as styles } from "./AdminProductsPriceSortRow.styles";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";

export interface AdminProductsPriceSortRowProps {
  inStock?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  onInStockChange?: (val: string) => void;
  onMinPriceChange?: (val: string) => void;
  onMaxPriceChange?: (val: string) => void;
  onSortChange?: (val: string) => void;
}

const ALL_OPTION = "__ALL__";

const STOCK_OPTIONS = [
  { value: ALL_OPTION, label: "All Inventory" },
  { value: "in_stock", label: "In Stock Only" },
  { value: "out_of_stock", label: "Out of Stock" },
];

export function AdminProductsPriceSortRow(
  props: AdminProductsPriceSortRowProps,
) {
  const { inStock = "", onInStockChange } = props;

  const handleSelect = (setter?: (val: string) => void) => (val: string) => {
    setter?.(val === ALL_OPTION ? "" : val);
  };

  return (
    <div className={styles.row}>
      <FormFieldFrame label="Inventory" htmlFor="admin-products-stock">
        <Select
          value={inStock || ALL_OPTION}
          onValueChange={handleSelect(onInStockChange)}
        >
          <SelectTrigger id="admin-products-stock">
            <SelectValue placeholder="All Inventory" />
          </SelectTrigger>
          <SelectContent>
            {STOCK_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FormFieldFrame>

      <ProductPriceSortFields {...props} idPrefix="admin-products" />
    </div>
  );
}
