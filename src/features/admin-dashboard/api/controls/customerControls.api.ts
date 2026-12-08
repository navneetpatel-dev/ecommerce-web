import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
  type PaginatedList,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type {
  AdminAddress,
  AdjustBalancePayload,
  AssistedOrderPayload,
  CashbackView,
  ContentCounts,
  CreateAddressPayload,
  CustomerCart,
  CustomerContentItem,
  CustomerContentKind,
  CustomerReturn,
  CustomerTicket,
  EditAddressPayload,
  ModerateContentPayload,
  SupportCouponPayload,
  WalletView,
} from "../../types/controls/customerControls.types";

const route = API.adminUserControls;
const pageQuery = (page: number, limit: number) =>
  buildSearchParams({ page, limit }).toString();

export const customerViewsApi = {
  returns: async (
    id: string,
    page = 1,
    limit = 10,
  ): Promise<PaginatedList<CustomerReturn>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<CustomerReturn[]>(
        route.returns(id, pageQuery(page, limit)),
      ),
    ),
  tickets: async (
    id: string,
    page = 1,
    limit = 10,
  ): Promise<PaginatedList<CustomerTicket>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<CustomerTicket[]>(
        route.tickets(id, pageQuery(page, limit)),
      ),
    ),
  wallet: (id: string, page = 1, limit = 10) =>
    apiClient.get<WalletView>(route.wallet(id, pageQuery(page, limit))),
  cashback: (id: string) => apiClient.get<CashbackView>(route.cashback(id)),
  adjustBalance: (id: string, payload: AdjustBalancePayload) =>
    apiClient.post<{ balance: number }>(route.walletAdjust(id), payload),
};

export const customerAddressApi = {
  list: (id: string) => apiClient.get<AdminAddress[]>(route.addresses(id)),
  create: (id: string, payload: CreateAddressPayload) =>
    apiClient.post<AdminAddress>(route.addresses(id), payload),
  edit: (id: string, addressId: string, payload: EditAddressPayload) =>
    apiClient.patch<AdminAddress>(route.address(id, addressId), payload),
  verify: (id: string, addressId: string) =>
    apiClient.post<AdminAddress>(
      route.addressAction(id, addressId, "verify"),
      {},
    ),
  blacklist: (id: string, addressId: string, reason: string) =>
    apiClient.post<AdminAddress>(
      route.addressAction(id, addressId, "blacklist"),
      { reason },
    ),
  unblacklist: (id: string, addressId: string) =>
    apiClient.post<AdminAddress>(
      route.addressAction(id, addressId, "unblacklist"),
      {},
    ),
};

export const customerCartApi = {
  get: (id: string) => apiClient.get<CustomerCart>(route.cart(id)),
  add: (
    id: string,
    payload: { variantId: string; quantity: number; reason: string },
  ) => apiClient.post<CustomerCart>(route.cartItems(id), payload),
  setQuantity: (
    id: string,
    itemId: string,
    payload: { quantity: number; reason: string },
  ) => apiClient.patch<CustomerCart>(route.cartItem(id, itemId), payload),
  remove: (id: string, itemId: string, reason: string) =>
    apiClient.delete<CustomerCart>(route.cartItem(id, itemId), { reason }),
  quote: (id: string, payload: Omit<AssistedOrderPayload, "reason">) =>
    apiClient.post<{
      grandTotal: number;
      discount: number;
      amountDue: number;
      walletBalance: number;
      codAvailable: boolean;
      codUnavailableReason?: string | null;
      codReasons?: string[];
      codBlockers?: Array<{
        scope:
          | "empty"
          | "platform"
          | "order_min"
          | "order_max"
          | "product"
          | "seller"
          | "category";
        reason: string;
        sellerName?: string | null;
        productName?: string | null;
        variantSku?: string | null;
        categoryName?: string | null;
      }>;
    }>(route.assistedQuote(id), payload),
  placeOrder: (id: string, payload: AssistedOrderPayload) =>
    apiClient.post<Record<string, unknown>>(route.assistedOrders(id), payload),
  supportCoupon: (id: string, payload: SupportCouponPayload) =>
    apiClient.post<{ code: string; endDate: string }>(
      route.supportCoupon(id),
      payload,
    ),
};

export const customerModerationApi = {
  counts: (id: string) => apiClient.get<ContentCounts>(route.contentCounts(id)),
  items: async (
    id: string,
    params: {
      kind: CustomerContentKind;
      status?: string;
      page: number;
      limit?: number;
    },
  ) =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<CustomerContentItem[]>(
        route.contentItems(
          id,
          buildSearchParams({
            kind: params.kind,
            ...(params.status ? { status: params.status } : {}),
            page: params.page,
            limit: params.limit ?? 10,
          }).toString(),
        ),
      ),
    ),
  moderate: (id: string, payload: ModerateContentPayload) =>
    apiClient.post<ContentCounts>(route.moderateContent(id), payload),
};

export const customerOrderApi = {
  cancel: (id: string, orderId: string, reason: string) =>
    apiClient.post<Record<string, unknown>>(route.cancelOrder(id, orderId), {
      reason,
    }),
};
