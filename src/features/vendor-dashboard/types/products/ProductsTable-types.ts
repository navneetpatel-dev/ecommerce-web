import type { ReactNode } from "react";

/** Row model shared by the vendor products table pieces (Rule 10). */
export interface ProductTableRow {
  id: string;
  name: string;
  slug?: string;
  sku: string;
  categoryName?: string | null;
  brand?: string | null;
  stock: number;
  lowStockAt: number;
  basePrice: number;
  status: string;
  listedByPlatform?: boolean;
  rejectionNote?: string | null;
  offSaleReason?: string | null;
  archiveReason?: string | null;
  aboveMrp?: boolean;
  aboveMrpVariants?: number;
}

interface ProductActionCallbacks {
  onEdit?: (product: ProductTableRow) => void;
  onDelete?: (product: ProductTableRow) => void;
  onSubmitForApproval?: (product: ProductTableRow) => void;
  /** Returned to the confirmation, which shows why when the API refuses. */
  onPause?: (product: ProductTableRow) => Promise<unknown>;
  onResume?: (product: ProductTableRow) => Promise<unknown>;
  onPreview?: (product: ProductTableRow) => void;
  onManageImages?: (product: ProductTableRow) => void;
  onManageVariants?: (product: ProductTableRow) => void;
  isDeleting?: boolean;
  isSubmitting?: boolean;
}

export interface ProductRowActionsProps extends ProductActionCallbacks {
  product: ProductTableRow;
}

export interface ProductsTableHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  status?: string;
  onStatusChange?: (value: string) => void;
  categoryId?: string;
  onCategoryChange?: (value: string) => void;
  inStock?: string;
  onInStockChange?: (value: string) => void;
  minPrice?: string;
  onMinPriceChange?: (value: string) => void;
  maxPrice?: string;
  onMaxPriceChange?: (value: string) => void;
  sort?: string;
  onSortChange?: (value: string) => void;
  onClear?: () => void;
  onAddProduct?: () => void;
  importAction?: ReactNode;
}

export type ProductsTableContentProps = ProductActionCallbacks;
