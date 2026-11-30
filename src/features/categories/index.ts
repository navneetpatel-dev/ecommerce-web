// Categories feature — public API
export { categoriesApi } from "./api/browse/categories.api";
export type { CategoryImpact } from "./api/browse/categories.api";
export { useCategories, categoryKeys } from "./api/browse/categories.queries";
export { facetNarrowingOf } from "./utils/facets/facetNarrowing";
export {
  resolveCategoryBySlugServer,
  buildCategoryBreadcrumbTrail,
  toCategoryMetadataInput,
  hasFilterOrSortParams,
  categoryNotFoundMetadata,
} from "./api/plp/categoryResolve.server";
export type {
  ResolvedCategorySeo,
  CategoryBreadcrumbTrail,
} from "./types/plp/categorySeo.types";
export { CategoryCard } from "./components/browse/CategoryCard.component";
export { CategoryMoreCard } from "./components/browse/CategoryMoreCard.component";
export { CategoryIcon } from "./components/browse/CategoryIcon.component";
export { CategoryTreeSelectItems } from "./components/select/CategoryTreeSelectItems.component";
export { CategoriesMegaMenu } from "./components/mega-menu/CategoriesMegaMenu/index";
export { CategoriesPage } from "./pages/browse/CategoriesPage.page";
export { CategoryPlpPage } from "./pages/plp/CategoryPlpPage.page";
export {
  getRootCategories,
  getChildCategories,
  resolveCategoryImageUrl,
  categoryHref,
  buildCategorySlugPath,
  flattenCategories,
  flattenCategoriesWithDepth,
} from "./utils/browse/categoryHelpers";
export type {
  CategoryRateChange,
  CategoryRateImpact,
} from "./api/browse/categories.api";
