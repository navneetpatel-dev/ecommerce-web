/** Super Admin controls on users and vendors. Must stay aligned with the API's `/users`, `/vendors`, `/admin-notes` and `/admin-tags` mounts. */
export type AdminEntityKind = "user" | "vendor";

const q = (query: string) => (query ? `?${query}` : "");

export const adminNotesRoutes = {
  list: (kind: AdminEntityKind, id: string, query = "") =>
    `/api/admin-notes/${kind}/${id}${q(query)}`,
  create: (kind: AdminEntityKind, id: string) =>
    `/api/admin-notes/${kind}/${id}`,
  note: (noteId: string) => `/api/admin-notes/note/${noteId}`,
} as const;

export const adminTagsRoutes = {
  forEntity: (kind: AdminEntityKind, id: string) =>
    `/api/admin-tags/${kind}/${id}`,
  suggestions: (query: string) => `/api/admin-tags/suggestions?${query}`,
} as const;

/** The controls both a customer and a store have; `base` is `/api/users` or `/api/vendors`. */
const entity = (base: string) => ({
  bulk: `${base}/bulk`,
  exportCsv: (query = "") => `${base}/export${q(query)}`,
  restrict: (id: string) => `${base}/${id}/restrict`,
  unrestrict: (id: string) => `${base}/${id}/unrestrict`,
  message: (id: string) => `${base}/${id}/message`,
  forceLogout: (id: string) => `${base}/${id}/force-logout`,
  forcePasswordReset: (id: string) => `${base}/${id}/force-password-reset`,
  sessions: (id: string) => `${base}/${id}/sessions`,
  session: (id: string, family: string) =>
    `${base}/${id}/sessions/${encodeURIComponent(family)}`,
  anonymize: (id: string) => `${base}/${id}/anonymize`,
  activity: (id: string, query = "") => `${base}/${id}/activity${q(query)}`,
});

export const adminUserControlsRoutes = {
  ...entity("/api/users"),
  adminProfile: (id: string) => `/api/users/${id}/admin-profile`,
  returns: (id: string, query = "") => `/api/users/${id}/returns${q(query)}`,
  tickets: (id: string, query = "") => `/api/users/${id}/tickets${q(query)}`,
  wallet: (id: string, query = "") => `/api/users/${id}/wallet${q(query)}`,
  cashback: (id: string) => `/api/users/${id}/cashback`,
  walletAdjust: (id: string) => `/api/users/${id}/wallet-adjust`,
  addresses: (id: string) => `/api/users/${id}/admin-addresses`,
  address: (id: string, addressId: string) =>
    `/api/users/${id}/addresses/${addressId}`,
  addressAction: (id: string, addressId: string, action: string) =>
    `/api/users/${id}/addresses/${addressId}/${action}`,
  cart: (id: string) => `/api/users/${id}/cart`,
  cartItems: (id: string) => `/api/users/${id}/cart/items`,
  cartItem: (id: string, itemId: string) =>
    `/api/users/${id}/cart/items/${itemId}`,
  cancelOrder: (id: string, orderId: string) =>
    `/api/users/${id}/orders/${orderId}/cancel`,
  assistedQuote: (id: string) => `/api/users/${id}/assisted-quote`,
  assistedOrders: (id: string) => `/api/users/${id}/assisted-orders`,
  supportCoupon: (id: string) => `/api/users/${id}/support-coupon`,
  contentCounts: (id: string) => `/api/users/${id}/content-counts`,
  contentItems: (id: string, query = "") =>
    `/api/users/${id}/content-items${q(query)}`,
  moderateContent: (id: string) => `/api/users/${id}/moderate-content`,
} as const;

export const adminVendorControlsRoutes = {
  ...entity("/api/vendors"),
  orderList: (id: string) => `/api/vendors/${id}/order-list`,
  productList: (id: string) => `/api/vendors/${id}/product-list`,
  payoutList: (id: string) => `/api/vendors/${id}/payout-list`,
  bankChanges: (id: string) => `/api/vendors/${id}/bank-changes`,
  bankChangeAction: (id: string, requestId: string, action: string) =>
    `/api/vendors/${id}/bank-changes/${requestId}/${action}`,
  documentExpiry: (id: string, documentId: string) =>
    `/api/vendors/${id}/documents/${documentId}/expiry`,
} as const;
