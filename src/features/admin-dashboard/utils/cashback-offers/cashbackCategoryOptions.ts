import { productsApi, type CategoryOptionData } from "@/features/products";
import type {
  InfiniteMultiSelectOption,
  InfiniteMultiSelectPageQuery,
  InfiniteMultiSelectPageResult,
} from "@/shared/components/InfiniteMultiSelect";

export type CashbackCategoryOption = InfiniteMultiSelectOption &
  Omit<CategoryOptionData, "gst">;

export async function fetchCashbackCategoryOptions(
  query: InfiniteMultiSelectPageQuery,
): Promise<InfiniteMultiSelectPageResult<CashbackCategoryOption>> {
  const result = await productsApi.categoryPicker(query);
  return {
    ...result,
    items: result.items.map(({ id, name, depth, imageUrl, path }) => ({
      id,
      label: path ? `${path} › ${name}` : name,
      name,
      depth,
      imageUrl,
      path,
    })),
  };
}
