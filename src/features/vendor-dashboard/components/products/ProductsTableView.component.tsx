import type { ReactNode } from "react";
import type { ProductTableRow } from "../../types/products/ProductsTable-types";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import {
  ProductsTableHeader,
  ProductsTableContent,
} from "./ProductsTable/index";
import { productsTableViewStyles } from "../../styles/products/productsTable.styles";

interface ProductsTableViewProps {
  search: string;
  status?: string;
  categoryId?: string;
  inStock?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  isLoading: boolean;
  products?: ProductTableRow[];
  page: number;
  totalPages?: number;
  total?: number;
  isDeleting?: boolean;
  isSubmitting?: boolean;
  actionMessage?: string | null;
  onSearchChange: (value: string) => void;
  onStatusChange?: (value: string) => void;
  onCategoryChange?: (value: string) => void;
  onInStockChange?: (value: string) => void;
  onMinPriceChange?: (value: string) => void;
  onMaxPriceChange?: (value: string) => void;
  onSortChange?: (value: string) => void;
  onClear?: () => void;
  onPageChange: (page: number) => void;
  onAddProduct?: () => void;
  importAction?: ReactNode;
  onEditProduct?: (product: ProductTableRow) => void;
  onDeleteProduct?: (product: ProductTableRow) => void;
  onSubmitForApproval?: (product: ProductTableRow) => void;
  onManageImages?: (product: ProductTableRow) => void;
  onManageVariants?: (product: ProductTableRow) => void;
  onPreview?: (product: ProductTableRow) => void;
  onPause?: (product: ProductTableRow) => Promise<unknown>;
  onResume?: (product: ProductTableRow) => Promise<unknown>;
}

export function ProductsTableView(props: ProductsTableViewProps) {
  const {
    search,
    status,
    categoryId,
    inStock,
    minPrice,
    maxPrice,
    sort,
    isLoading,
    products,
    page,
    totalPages,
    total,
    isDeleting,
    isSubmitting,
    actionMessage,
    onSearchChange,
    onStatusChange,
    onCategoryChange,
    onInStockChange,
    onMinPriceChange,
    onMaxPriceChange,
    onSortChange,
    onClear,
    onPageChange,
    onAddProduct,
    importAction,
    onEditProduct,
    onDeleteProduct,
    onSubmitForApproval,
    onManageImages,
    onManageVariants,
    onPreview,
    onPause,
    onResume,
  } = props;
  const pagination = {
    page,
    totalPages: totalPages ?? 1,
    onPageChange,
    total,
    from: total ? (page - 1) * DEFAULT_PAGE_LIMIT + 1 : 0,
    to: total ? Math.min(page * DEFAULT_PAGE_LIMIT, total) : 0,
  };

  return (
    <div className={productsTableViewStyles.stack}>
      <ProductsTableHeader
        search={search}
        onSearchChange={onSearchChange}
        status={status}
        onStatusChange={onStatusChange}
        categoryId={categoryId}
        onCategoryChange={onCategoryChange}
        inStock={inStock}
        onInStockChange={onInStockChange}
        minPrice={minPrice}
        onMinPriceChange={onMinPriceChange}
        maxPrice={maxPrice}
        onMaxPriceChange={onMaxPriceChange}
        sort={sort}
        onSortChange={onSortChange}
        onClear={onClear}
        onAddProduct={onAddProduct}
        importAction={importAction}
      />
      {actionMessage ? (
        <p role="status" className={productsTableViewStyles.notice}>
          {actionMessage}
        </p>
      ) : null}
      <ProductsTableContent
        loading={isLoading}
        products={products}
        pagination={pagination}
        onEdit={onEditProduct}
        onDelete={onDeleteProduct}
        onSubmitForApproval={onSubmitForApproval}
        onManageImages={onManageImages}
        onManageVariants={onManageVariants}
        onPreview={onPreview}
        onPause={onPause}
        onResume={onResume}
        isDeleting={isDeleting}
        isSubmitting={isSubmitting}
      />
    </div>
  );
}
