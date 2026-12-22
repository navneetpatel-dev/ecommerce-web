/** Frontend order/shipping API path builders — must stay aligned with backend mounts under `/api`. */
export const ordersRoutes = {
  list: (query = "") => `/api/orders${query ? `?${query}` : ""}`,
  detail: (id: string) => `/api/orders/${id}`,
  status: (id: string) => `/api/orders/${id}/status`,
  retryRefund: (id: string) => `/api/orders/${id}/retry-refund`,
  cancel: (id: string) => `/api/orders/${id}/cancel`,
} as const;

export const subordersRoutes = {
  list: (query = "") => `/api/suborders${query ? `?${query}` : ""}`,
  status: (id: string) => `/api/suborders/${id}/status`,
  retryRefund: (id: string) => `/api/suborders/${id}/retry-refund`,
} as const;

export const returnsRoutes = {
  list: "/api/returns",
  admin: "/api/returns/admin",
  estimate: (query: string) => `/api/returns/estimate?${query}`,
  vendorList: (query = "") => `/api/returns/vendor/me${query}`,
  create: "/api/returns",
  transition: (id: string) => `/api/returns/${id}/transition`,
  detail: (id: string) => `/api/returns/${id}`,
  cancel: (id: string) => `/api/returns/${id}/cancel`,
  delete: (id: string) => `/api/returns/${id}`,
  creditNote: (id: string) => `/api/returns/${id}/credit-note`,
  debitNote: (id: string) => `/api/returns/${id}/debit-note`,
  retryRefund: (id: string) => `/api/returns/${id}/retry-refund`,
  restock: (id: string) => `/api/returns/${id}/restock`,
} as const;

export const reviewsRoutes = {
  forProduct: (productId: string) => `/api/reviews/product/${productId}`,
  create: "/api/reviews",
  mine: "/api/reviews/my-reviews",
  vote: (id: string) => `/api/reviews/${id}/vote`,
  approve: (id: string) => `/api/reviews/${id}/approve`,
  reject: (id: string) => `/api/reviews/${id}/reject`,
  moderation: "/api/reviews/moderation",
  respond: (id: string) => `/api/reviews/${id}/respond`,
  vendorMe: "/api/reviews/vendor/me",
  adminVendor: (id: string) =>
    `/api/reviews/admin/vendor/${encodeURIComponent(id)}`,
} as const;

export const shippingRoutes = {
  rates: "/api/shipping/rates",
  serviceability: "/api/shipping/serviceability",
  pincode: "/api/shipping/pincode",
  zones: "/api/shipping/zones",
  zone: (id: string) => `/api/shipping/zones/${id}`,
  adminRates: "/api/shipping/rates/admin",
  adminRatesPage: "/api/shipping/admin/rates/page",
  createRate: "/api/shipping/rates",
  rate: (id: string) => `/api/shipping/rates/${id}`,
  tracking: (trackingNumber: string) =>
    `/api/shipping/tracking/${trackingNumber}`,
  reschedule: (trackingNumber: string) =>
    `/api/shipping/tracking/${trackingNumber}/reschedule`,
  adminRtoShipments: "/api/shipping/admin/rto-shipments",
  adminRtoDetail: (id: string) => `/api/shipping/admin/rto-shipments/${id}`,
  adminRedeliveries: "/api/shipping/admin/redeliveries",
  confirmRedelivery: (shipmentId: string) =>
    `/api/shipping/admin/redeliveries/${shipmentId}/confirm`,
  adminShipmentStatus: (shipmentId: string) =>
    `/api/shipping/admin/shipments/${shipmentId}/status`,
} as const;

export const taxRoutes = {
  rules: "/api/tax/rules",
  impact: "/api/tax/rules/impact",
  rule: (id: string, query = "") => `/api/tax/rules/${id}${query}`,
  effective: (categoryId: string) =>
    `/api/tax/rules/effective?categoryId=${categoryId}`,
} as const;
