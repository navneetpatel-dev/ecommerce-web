import type { CategoryPickerItem, productsApi } from "@/features/products";
export type CategoryCrumb = Pick<CategoryPickerItem, "id" | "name">;
export type CategoryFetcher = typeof productsApi.categoryPicker;
export interface VendorCategoryPickerProps {
  selectedIds: string[];
  onChange: (id: string, checked: boolean) => void;
  fetchPage?: CategoryFetcher;
}
export interface SelectedCategory {
  id: string;
  item?: CategoryPickerItem;
  loading: boolean;
  failed: boolean;
}
