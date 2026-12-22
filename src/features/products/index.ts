// Products feature — public API
export {
  useProduct,
  useProductList,
  usePrefetchProduct,
} from "./api/listing/products.queries";
export { ProductCard } from "./components/card/ProductCard.component";
export { ProductSeoJsonLd } from "./components/detail/ProductSeoJsonLd.component";
export { ProductGrid } from "./components/listing/ProductGrid.component";
export { ProductCardContainer } from "./containers/card/ProductCardContainer.container";
export { VariantSelector } from "./components/variants/VariantSelector.component";
export { ProductListingPage } from "./pages/listing/ProductListingPage.page";
export { ProductDetailPage } from "./pages/detail/ProductDetailPage.page";
export { productsApi } from "./api/listing/products.api";
export { useGstPricePreview } from "./api/listing/products.queries";
export {
  PRODUCT_FIELD_LIMITS,
  ADMIN_NOTE_LIMITS,
  VARIANT_LIMITS,
} from "./constants/listing-form/productFields";
export {
  emptySpecRow,
  emptyProductListingValues,
  listingValuesFromProduct,
  parseProductListingForm,
  productFormFieldErrors,
  toProductWriteBody,
  type ProductCodMode,
  type ProductListingFormField,
  type ProductListingFormValues,
  type ProductWriteBody,
} from "./schemas/listing-form/products.schema";
export { ProductEditorDialog } from "./components/product-editor/ProductEditorDialog.component";
export { ProductEditImagesSection } from "./components/product-editor/ProductEditImagesSection.component";
export { createProductWithImages } from "./utils/product-editor/createProductWithImages";
export { useProductEditorState } from "./hooks/product-editor/useProductEditorState.hook";
export { ProductVariantsEditor } from "./components/product-editor/variants/ProductVariantsEditor.component";
export type { VariantDraft } from "./utils/product-editor/variantDrafts";
export { ProductCategorySelect as CategoryPickerSelect } from "./components/product-editor/ProductCategorySelect.component";
export { pickerItemToCategory } from "./utils/product-editor/categoryGst";
export type { CategoryOptionData } from "./types/product-editor/types";
export { ProductCategoryOption } from "./components/product-editor/ProductCategoryOption.component";
export { ProductVariantsDialog } from "./components/product-editor/variants/ProductVariantsDialog.component";
export { PlatformListedBadge } from "./components/product-editor/PlatformListedBadge.component";
export { ProductCustomerPreviewDialog } from "./components/preview/ProductCustomerPreviewDialog.component";
export { SORT_OPTIONS } from "./hooks/listing/useProductListing.hook";
export type {
  CategoryPickerItem,
  ProductFilters,
  ProductListResponse,
  BulkImportRowResult,
} from "./api/listing/products.api";
export { FiltersBottomSheet as ProductFiltersBottomSheet } from "./pages/listing/ProductListingPage/FiltersBottomSheet.component";
export { FilterSidebar } from "./components/filters/FilterSidebar.component";
export { SortBar } from "./components/sort/SortBar.component";
export { RecentlyViewedSection } from "./components/related/RecentlyViewedSection.component";
export { useRecentlyViewed } from "./hooks/related/useRecentlyViewed.hook";
export {
  productDetailToListItem,
  productNeedsVariantHydration,
} from "./utils/card/productListItem";
export { ProductCompareBar } from "./components/compare/ProductCompareBar.component";
export { ProductCompareSection } from "./components/compare/ProductCompareSection.component";
export { MAX_COMPARED_PRODUCTS } from "./constants/compare/compare";
export { ComparePage } from "./pages/compare/ComparePage.page";
export { useCompare } from "./hooks/compare/useCompare.hook";
export {
  parseFilters,
  filtersToParams,
  parseFacetSelections,
  writeRepeatedSearchParam,
  FILTER_RESERVED_PARAMS,
} from "./utils/filters/productFilters/index";
export { FILTER_INPUT_DEBOUNCE_MS } from "./constants/filters/filterTiming";
export { PriceChangeReasonField } from "./components/product-editor/PriceChangeReasonField.component";
export { ProductRejectionNote } from "./components/status/ProductRejectionNote.component";
export { ProductStatusBadge } from "./components/status/ProductStatusBadge.component";
export { ProductListingNotes } from "./components/status/ProductListingNotes.component";
export { ProductStatusSummary } from "./components/status/ProductStatusSummary.component";
export { ProductAboveMrpNote } from "./components/status/ProductAboveMrpNote.component";
export {
  listingNotes,
  productStatusExportText,
} from "./utils/status/listingNotes";
export { keepsLastItem } from "./utils/product-editor/listingRules";
export { useDirtyFormHandlers } from "./hooks/product-editor/useDirtyFormHandlers.hook";

export { useRefreshCatalog } from "./hooks/product-editor/useRefreshCatalog.hook";

export { ProductImportPage } from "./pages/imports/ProductImportPage.page";
export { ProductPriceSortFields } from "./components/ProductPriceSortFields.component";
export { ProductImagesDialog } from "./components/ProductImagesDialog.component";
