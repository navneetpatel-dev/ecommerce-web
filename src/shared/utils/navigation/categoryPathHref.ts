import { PATHS } from "@/shared/constants/paths/paths";

/**
 * The page of a category from its full `a/b/c` path. A subcategory's slug alone is not a
 * page, so links are built from the path; without one they go to the category index.
 */
export function categoryPathHref(path: string | null | undefined): string {
  const slugs = path?.split("/").filter(Boolean) ?? [];
  return slugs.length ? PATHS.category(...slugs) : PATHS.categories;
}
