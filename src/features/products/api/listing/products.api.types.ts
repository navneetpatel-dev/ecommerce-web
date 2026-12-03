import type { PaginatedList } from "@/shared/api/client/pagination";
import type { ProductListItem } from "@/shared/api/types";

export interface BulkImportRowResult {
  row: number;
  success: boolean;
  productId?: string;
  error?: string;
}

export interface ProductFilters {
  categoryId?: string;
  vendorId?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  /** Only products with a variant in stock (B-23). */
  inStock?: boolean;
  sort?: string;
  page?: number;
  limit?: number;
  status?: string;
  includeDescendants?: boolean;
  excludeProductId?: string;
  /** Attribute facet selections: filterKey → values (OR within key). */
  attrs?: Record<string, string[]>;
  /** A shop page: only what is on sale, even to the seller or the platform. */
  view?: "shop";
}

export type ProductListResponse = PaginatedList<ProductListItem>;

/** What customers pay for a pre-GST price in a category, and the GST rate charged. */
export interface GstPricePreview {
  gstPercentage: number;
  displayPrice: number;
  /** Present when an MRP was sent: what the customer page shows for it, computed by the API. */
  compareAtPrice?: number | null;
  showMrp?: boolean;
  discountPercent?: number | null;
  savings?: number | null;
  /** What the customer pays for each variant price that was sent, in order. */
  variantDisplayPrices?: number[];
}

/** One category of the product form's picker, with its GST (own or inherited). */
export interface CategoryPickerItem {
  parentId?: string | null;
  childCount?: number;
  ancestors?: Array<{ id: string; name: string }>;
  id: string;
  name: string;
  depth: number;
  imageUrl: string | null;
  /** Where a search result sits in the tree ("Home & Kitchen › Cookware"). */
  path: string | null;
  gstPercentage: number;
  priceBandThreshold: number | null;
  gstPercentageAbove: number | null;
}

export interface VariantWriteBody {
  sendForReview?: boolean;
  sku: string;
  attributes: Record<string, string>;
  price: number;
  stock: number;
  /** Left out: 500 g. */
  weightGrams?: number;
  /** Left out: 5. */
  lowStockAt?: number;
  /** With a stock change to a saved variant: the stock the editor showed. */
  expectedStock?: number;
  /** Required when a platform admin changes the price of a live product. */
  changeReason?: string;
}
