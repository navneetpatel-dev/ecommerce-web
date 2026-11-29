/** The columns a bulk import file may have (mirrors the API's `BULK_IMPORT_CSV_FIELDS`). */
export const BULK_IMPORT_COLUMNS = [
  "categoryId",
  "category",
  "secondaryCategories",
  "name",
  "description",
  "basePrice",
  "compareAtPrice",
  "brand",
  "tags",
  "highlights",
  "specs",
  "warrantyMonths",
  "warrantyType",
  "hsnCode",
  "seoTitle",
  "seoDescription",
  "videoUrl",
  "sizeChartUrl",
  "codEnabled",
  "sku",
  "stock",
  "variantOptions",
  "weightGrams",
  "lowStockAt",
  "imageUrls",
] as const;

/** One example product, to be replaced with the seller's own. */
export const BULK_IMPORT_EXAMPLE: Partial<
  Record<(typeof BULK_IMPORT_COLUMNS)[number], string>
> = {
  category: "home/cookware",
  name: "Steel Kettle 1.5 L",
  description: "Stainless steel kettle with a heat-proof handle",
  basePrice: "1299",
  compareAtPrice: "1999",
  brand: "Acme",
  tags: "kettle|kitchen",
  highlights: "Boils in 4 minutes|2 year warranty",
  specs: "Material: Steel; Capacity: 1.5 L",
  sku: "KTL-15",
  stock: "25",
  variantOptions: "Colour: Silver",
  weightGrams: "900",
  lowStockAt: "5",
};
