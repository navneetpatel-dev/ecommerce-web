import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import { fetchCursorPage } from "@/shared/api/client/cursorPagination";
import { PATHS } from "@/shared/constants/paths/paths";
import { formatDate } from "@/shared/utils/formatting/formatDate";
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
const day = (row: Raw): string => {
  const value = text(row, ["createdAt"]);
  return value ? formatDate(value) : "";
};

const MAP: Record<VendorRelatedKind, (row: Raw) => RelatedRow> = {
  products: (row) => ({
    id: text(row, ["id"]),
    title: text(row, ["name"], "Product"),
    meta: day(row),
    status: text(row, ["status"]) || null,
    amount: number(row, ["basePrice", "price"]),
    href: null,
  }),
  orders: (row) => ({
    id: text(row, ["id"]),
    title: `Order ${text(row, ["orderReference", "orderId", "id"]).slice(0, 8)}`,
    meta: day(row),
    status: text(row, ["status"]) || null,
    amount: number(row, ["subtotal", "total"]),
    href: null,
  }),
  payouts: (row) => ({
    id: text(row, ["id"]),
    title: `Payout ${text(row, ["id"]).slice(0, 8)}`,
    meta: day(row),
    status: text(row, ["status"]) || null,
    amount: number(row, ["netAmount", "amount", "totalAmount"]),
    href: null,
  }),
  tickets: (row) => ({
    id: text(row, ["id"]),
    title: `${text(row, ["ticketNumber"])} ${text(row, ["subject"])}`.trim(),
    meta: day(row),
    status: text(row, ["status"]) || null,
    amount: null,
    href: PATHS.admin.supportTicket(text(row, ["id"])),
  }),
  ledger: (row) => ({
    id: text(row, ["id"]),
    title: `Order ${text(row, ["orderId", "subOrderId", "id"]).slice(0, 8)}`,
    meta: day(row),
    status: text(row, ["status"]) || null,
    amount: number(row, ["commissionAmount", "amount", "netPayable"]),
    href: null,
  }),
};

const pathFor = (
  kind: VendorRelatedKind,
  vendorId: string,
  query: string,
): string => {
  switch (kind) {
    case "products":
      return API.products.list(`${query}&vendorId=${vendorId}`);
    case "orders":
      return API.suborders.list(`${query}&vendorId=${vendorId}`);
    case "payouts":
      return `${API.payouts.list}?${query}&vendorId=${vendorId}`;
    case "tickets":
      return API.supportTickets.admin(`${query}&vendorId=${vendorId}`);
    case "ledger":
      return `${API.commissions.vendor(vendorId)}?${query}`;
  }
};

export const vendorRelatedApi = {
  list: async (
    kind: VendorRelatedKind,
    vendorId: string,
    page = 1,
    limit = 10,
  ): Promise<PaginatedList<RelatedRow>> => {
    const query = buildSearchParams({ page, limit }).toString();
    const response = await apiClient.getWithResponse<Raw[]>(
      pathFor(kind, vendorId, query),
    );
    const result = unwrapPaginatedList(response);
    return { ...result, items: result.items.map(MAP[kind]) };
  },
  /** Tickets are read by cursor (the API keys them on date and id), so they have no page numbers. */
  listTickets: async (vendorId: string, cursor: string | null) => {
    const query = buildSearchParams({
      limit: 10,
      ...(cursor ? { cursor } : {}),
    }).toString();
    const result = await fetchCursorPage<Raw>(
      pathFor("tickets", vendorId, query),
    );
    return { ...result, items: result.items.map(MAP.tickets) };
  },
};
