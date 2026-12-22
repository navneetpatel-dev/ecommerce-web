"use client";
import { ProductPriceSortFields } from "@/features/products";
import { productPriceStyles as styles } from "./ProductsTablePriceSortRow.styles";
interface ProductsTablePriceSortRowProps {
  minPrice: string;
  onMinPriceChange?: (value: string) => void;
  maxPrice: string;
  onMaxPriceChange?: (value: string) => void;
  sort: string;
  onSortChange?: (value: string) => void;
}

export function ProductsTablePriceSortRow(
  props: ProductsTablePriceSortRowProps,
) {
  return (
    <div className={styles.row}>
      <ProductPriceSortFields {...props} idPrefix="vendor-products" />
    </div>
  );
}
