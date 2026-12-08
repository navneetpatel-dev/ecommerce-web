import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import { fetchCursorPage } from "@/shared/api/client/cursorPagination";
import { PATHS } from "@/shared/constants/paths/paths";
import { adminCustomerControlsLabels } from "@/shared/constants/labels/adminCustomerControls";
import { adminVendorViewLabels as copy } from "@/shared/constants/labels/adminVendorView";
import { formatDate } from "@/shared/utils/formatting/formatDate";
import { formatLabel } from "@/shared/utils/formatting/formatLabel";
import { formatStatusLabel } from "@/shared/utils/formatting/formatStatus";
import { formatInr } from "@/shared/utils/formatting/orderFormat";
import type {
  RelatedRow,
  VendorRelatedKind,
} from "../../types/controls/vendorRelated.types";

type Raw = Record<string, unknown>;

const text = (row: Raw, keys: string[], fallback = ""): string => {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value) return value;
    if (typeof value === "number") return String(value);
  }
  return fallback;
};
const number = (row: Raw, keys: string[]): number | null => {
  for (const key of keys) {
    const value = Number(row[key]);
    if (row[key] !== undefined && row[key] !== null && Number.isFinite(value))
      return value;
  }
  return null;
};
const reference = (row: Raw, keys: string[]): string =>
  text(row, keys).slice(0, 8).toUpperCase();

const base = (row: Raw) => ({
  id: text(row, ["id"]),
  createdAt: text(row, ["createdAt"]) || null,
  status: text(row, ["status"]) || null,
  href: null,
  sku: null,
  detail: null,
});

const period = (row: Raw): string | null => {
  const from = text(row, ["periodStart"]);
  const to = text(row, ["periodEnd"]);
  return from && to
    ? formatLabel(copy.payoutPeriod, {
        from: formatDate(from),
        to: formatDate(to),
      })
    : null;
};

const MAP: Record<VendorRelatedKind, (row: Raw) => RelatedRow> = {
  products: (row) => ({
    ...base(row),
    title: text(row, ["name"], "Product"),
    amount: number(row, ["basePrice", "price"]),
    sku: text(row, ["sku"]) || null,
  }),
  orders: (row) => ({
    ...base(row),
    title: formatLabel(adminCustomerControlsLabels.product.orderLine, {
      ref: reference(row, ["orderReference", "orderId", "id"]),
      items: number(row, ["itemCount"]) ?? 0,
    }),
    amount: number(row, ["subtotal", "total"]),
  }),
  payouts: (row) => ({
    ...base(row),
    title: `Payout ${reference(row, ["id"])}`,
    amount: number(row, ["netAmount", "amount", "totalAmount"]),
    detail: period(row),
  }),
  tickets: (row) => {
    const category = text(row, ["category"]);
    return {
      ...base(row),
      title: [text(row, ["ticketNumber"]), text(row, ["subject"])]
        .filter(Boolean)
        .join(" · "),
      amount: null,
      href: PATHS.admin.supportTicket(text(row, ["id"])),
      detail: category ? formatStatusLabel(category) : null,
    };
  },
  ledger: (row) => {
    const sale = number(row, ["saleAmount"]);
    return {
      ...base(row),
      title: `Order ${reference(row, ["orderId", "subOrderId", "id"])}`,
      amount: number(row, ["commissionAmount", "amount", "netPayable"]),
      detail:
        sale === null
          ? null
          : formatLabel(copy.ledgerSale, { amount: formatInr(sale) }),
    };
  },
};

const pathFor = (
  kind: VendorRelatedKind,
  vendorId: string,
  query: string,
): string => {
  const scoped = `${query}&vendorId=${vendorId}`;
  switch (kind) {
    // The store page's own lean lists: only what a row shows.
    case "products":
      return `${API.adminVendorControls.productList(vendorId)}?${query}`;
    case "orders":
      return `${API.adminVendorControls.orderList(vendorId)}?${query}`;
    case "payouts":
      return `${API.adminVendorControls.payoutList(vendorId)}?${query}`;
    case "tickets":
      return API.supportTickets.admin(scoped);
    case "ledger":
      // The per-store route returns every line and takes no filter.
      return `${API.commissions.list}?${scoped}`;
  }
};

export const vendorRelatedApi = {
  list: async (
    kind: VendorRelatedKind,
    vendorId: string,
    page = 1,
    status = "",
    limit = 10,
  ): Promise<PaginatedList<RelatedRow>> => {
    const query = buildSearchParams({
      page,
      limit,
      ...(status ? { status } : {}),
    }).toString();
    const response = await apiClient.getWithResponse<Raw[]>(
      pathFor(kind, vendorId, query),
    );
    const result = unwrapPaginatedList(response);
    return { ...result, items: result.items.map(MAP[kind]) };
  },
  /** Tickets are read by cursor (the API keys them on date and id), so they have no page numbers. */
  listTickets: async (vendorId: string, cursor: string | null, status = "") => {
    const query = buildSearchParams({
      limit: 10,
      ...(status ? { status } : {}),
      ...(cursor ? { cursor } : {}),
    }).toString();
    const result = await fetchCursorPage<Raw>(
      pathFor("tickets", vendorId, query),
    );
    return { ...result, items: result.items.map(MAP.tickets) };
  },
};
