import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";

type LowStockVariantResponse = {
  id: string;
  sku: string;
  stock: number;
  lowStockAt: number;
  product?: { name?: string | null } | null;
};

export type LowStockInventoryRow = {
  id: string;
  productName: string;
  sku: string;
  stock: number;
  lowStockAt: number;
};

function mapLowStockRow(row: LowStockVariantResponse): LowStockInventoryRow {
  return {
    id: row.id,
    productName: row.product?.name ?? "Unknown product",
    sku: row.sku,
    stock: Number(row.stock),
    lowStockAt: Number(row.lowStockAt),
  };
}

export type LowStockQuery = {
  vendorId?: string;
  page?: number;
  limit?: number;
  search?: string;
  level?: string;
  sort?: string;
};

export type StockLevel = "OUT_OF_STOCK" | "CRITICAL" | "LOW" | "OK";

type StockVariantResponse = {
  id: string;
  productId: string;
  sku: string;
  stock: number;
  lowStockAt: number;
  stockLevel: StockLevel;
  attributes?: Record<string, string> | null;
  product: {
    name: string;
    slug: string;
    status: string;
    vendor?: { businessName?: string | null } | null;
  };
};

/** One option's stock on the inventory pages. */
export type StockRow = {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  productStatus: string;
  sku: string;
  /** "Colour: Red; Size: M", or empty. */
  options: string;
  stock: number;
  lowStockAt: number;
  stockLevel: StockLevel;
  sellerName: string;
};

function mapStockRow(row: StockVariantResponse): StockRow {
  return {
    id: row.id,
    productId: row.productId,
    productName: row.product.name,
    productSlug: row.product.slug,
    productStatus: row.product.status,
    sku: row.sku,
    options: Object.entries(row.attributes ?? {})
      .map(([name, value]) => `${name}: ${value}`)
      .join("; "),
    stock: Number(row.stock),
    lowStockAt: Number(row.lowStockAt),
    stockLevel: row.stockLevel,
    sellerName: row.product.vendor?.businessName ?? "",
  };
}

export type StockQuery = {
  vendorId?: string;
  page?: number;
  limit?: number;
  search?: string;
  /** This level and everything worse. */
  level?: string;
  /** Product status. */
  status?: string;
  sort?: string;
};

/** One line of an option's stock history. */
export type StockMovement = {
  id: string;
  quantityBefore: number;
  quantityAfter: number;
  change: number;
  reason: string;
  by: "SYSTEM" | "SELLER" | "CUSTOMER" | "PLATFORM";
  actorName: string | null;
  createdAt: string;
};

/** Inventory endpoints used by admin and vendor dashboards. */
export const inventoryApi = {
  /** One page of variants at or under their alert level; the server filters and sorts. */
  lowStock: async (
    query: LowStockQuery = {},
  ): Promise<PaginatedList<LowStockInventoryRow>> => {
    const params = buildSearchParams({ ...query }).toString();
    const res = await apiClient.getWithResponse<LowStockVariantResponse[]>(
      params ? `${API.inventory.lowStock}?${params}` : API.inventory.lowStock,
    );
    const page = unwrapPaginatedList(res);
    return { ...page, items: page.items.map(mapLowStockRow) };
  },
  /** Every option, one page at a time; `criticalUnits` is the platform's critical level. */
  variants: async (query: StockQuery = {}) => {
    const params = buildSearchParams({ ...query }).toString();
    const res = await apiClient.getWithResponse<StockVariantResponse[]>(
      `${API.inventory.variants}?${params}`,
    );
    const page = unwrapPaginatedList(res);
    return {
      ...page,
      items: page.items.map(mapStockRow),
      criticalUnits: Number(res.meta?.criticalUnits ?? 0),
    };
  },
  /** An option's stock history, newest first. */
  movements: async (
    variantId: string,
    page = 1,
  ): Promise<PaginatedList<StockMovement>> => {
    const res = await apiClient.getWithResponse<StockMovement[]>(
      `${API.inventory.variantMovements(variantId)}?page=${page}&limit=20`,
    );
    return unwrapPaginatedList(res);
  },
  /** `expectedStock`: the stock the editor showed, so concurrent order changes survive. */
  updateStock: (variantId: string, stock: number, expectedStock?: number) =>
    apiClient.patch<LowStockVariantResponse>(
      API.inventory.variantStock(variantId),
      { stock, expectedStock },
    ),
};
