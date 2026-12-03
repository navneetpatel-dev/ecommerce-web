/** Frontend finance API path builders — must stay aligned with backend mounts under `/api`. */
export const walletRoutes = {
  balance: "/api/wallet/balance",
  transactions: "/api/wallet/transactions",
  statement: (query = "") => `/api/wallet/statement${query ? `?${query}` : ""}`,
  recharge: "/api/wallet/recharge",
  rechargePreview: (amountInr: number) =>
    `/api/wallet/recharge/preview?amountInr=${encodeURIComponent(String(amountInr))}`,
  rechargeVerify: "/api/wallet/recharge/verify",
  rechargeStatus: (id: string) => `/api/wallet/recharge/${id}`,
  rechargeInvoice: (id: string) => `/api/wallet/recharge/${id}/invoice`,
} as const;

export const walletAdminRoutes = {
  adjust: (userId: string) => `/api/admin/wallet/${userId}/adjust`,
  /** Find the account to adjust (needs wallet.adjust, unlike the Users admin). */
  users: (query: string) => `/api/admin/wallet/users?${query}`,
} as const;

export const commissionsRoutes = {
  list: "/api/commissions",
  invoices: "/api/commissions/invoices",
  invoicePdf: (invoiceId: string) =>
    `/api/commissions/invoices/${invoiceId}/pdf`,
  vendor: (vendorId: string) => `/api/commissions/vendor/${vendorId}`,
} as const;

export const payoutsRoutes = {
  list: "/api/payouts",
  process: "/api/payouts/process",
  vendor: (vendorId: string) => `/api/payouts/vendor/${vendorId}`,
  markPaid: (id: string) => `/api/payouts/${id}/mark-paid`,
  markFailed: (id: string) => `/api/payouts/${id}/mark-failed`,
  retry: (id: string) => `/api/payouts/${id}/retry`,
} as const;

export const couponsRoutes = {
  adminVendorAbsorbedSummary: (id: string) =>
    `/api/coupons/admin/vendor/${encodeURIComponent(id)}/absorbed-summary`,
  adminVendor: (vendorId: string, id?: string) =>
    `/api/coupons/admin/vendor/${encodeURIComponent(vendorId)}${id ? `/${encodeURIComponent(id)}` : ""}`,
  apply: "/api/coupons/apply",
  remove: "/api/coupons/remove",
  eligible: "/api/coupons/eligible",
  eligiblePublic: "/api/coupons/eligible-public",
  list: "/api/coupons",
  create: "/api/coupons",
  detail: (id: string) => `/api/coupons/${id}`,
  status: (id: string) => `/api/coupons/${id}/status`,
  analytics: (id: string) => `/api/coupons/${id}/analytics`,
  bulk: "/api/coupons/bulk",
  batches: "/api/coupons/batches",
  batchStatus: (id: string) => `/api/coupons/batches/${id}/status`,
  customerOptions: (query: string) => `/api/coupons/customer-options?${query}`,
  notifyAlerts: "/api/coupons/jobs/notify-alerts",
  vendor: {
    list: "/api/coupons/vendor",
    create: "/api/coupons/vendor",
    absorbedSummary: "/api/coupons/vendor/absorbed-summary",
    detail: (id: string) => `/api/coupons/vendor/${id}`,
    status: (id: string) => `/api/coupons/vendor/${id}/status`,
    analytics: (id: string) => `/api/coupons/vendor/${id}/analytics`,
  },
} as const;
