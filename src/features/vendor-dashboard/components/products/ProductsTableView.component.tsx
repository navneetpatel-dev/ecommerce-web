import type { ReactNode } from "react";
import { SkeletonRows } from "@/shared/components/Skeletons.component";
import { PaginationContainer } from "@/shared/containers/navigation/PaginationContainer.container";
import { PaginationResultSummary } from "@/shared/components/navigation/PaginationResultSummary.component";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import {
  ProductsTableHeader,
  ProductsTableContent,
} from "./ProductsTable/index";
import { productsTableViewStyles } from "../../styles/products/productsTable.styles";

interface ProductRow {
  id: string;
  name: string;
  slug?: string;
  sku: string;
  stock: number;
  lowStockAt: number;
  basePrice: number;
  status: string;
}

interface ProductsTableViewProps {
  search: string;
  status?: string;
  categoryId?: string;
  inStock?: string;
  minPrice?: string;
  maxPrice?: string;
  sort?: string;
  isLoading: boolean;
  products?: ProductRow[];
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
  onEditProduct?: (product: ProductRow) => void;
  onDeleteProduct?: (product: ProductRow) => void;
  onSubmitForApproval?: (product: ProductRow) => void;
  onManageImages?: (product: ProductRow) => void;
  onManageVariants?: (product: ProductRow) => void;
  onPreview?: (product: ProductRow) => void;
  onPause?: (product: ProductRow) => Promise<unknown>;
  onResume?: (product: ProductRow) => Promise<unknown>;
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
  const hasTotal = typeof total === "number" && total > 0;
  const resultFrom = (page - 1) * DEFAULT_PAGE_LIMIT + 1;
  const resultTo = hasTotal ? Math.min(page * DEFAULT_PAGE_LIMIT, total) : 0;

  const actionMessageNotice = actionMessage ? (
    <p className={productsTableViewStyles.notice}>{actionMessage}</p>
  ) : null;

  const resultSummary = hasTotal ? (
    <PaginationResultSummary
      from={resultFrom}
      to={resultTo}
      total={total}
      className={productsTableViewStyles.notice}
    />
  ) : null;

  const tableContent = isLoading ? (
    <SkeletonRows count={5} height="h-10 w-full" />
  ) : (
    <ProductsTableContent
      products={products}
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
  );

  const pagination = totalPages ? (
    <PaginationContainer
      currentPage={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  ) : null;

  return (
    <div>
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
      {actionMessageNotice}
      {resultSummary}
      {tableContent}
      {pagination}
    </div>
  );
}
