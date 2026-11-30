import { flattenCategories, useCategories } from "@/features/categories";

/** The name of the category a results page is narrowed to, at any level of the tree. */
export function useListingCategoryName(categoryId?: string) {
  const { data: categories = [] } = useCategories();
  return flattenCategories(categories).find(
    (category) => category.id === categoryId,
  )?.name;
}
