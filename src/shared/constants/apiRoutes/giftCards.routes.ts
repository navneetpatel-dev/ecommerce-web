/** Frontend gift card API path builders — must stay aligned with backend mounts under `/api`. */
export const giftCardsRoutes = {
  purchase: "/api/gift-cards/purchase",
  verify: "/api/gift-cards/verify",
  redeem: "/api/gift-cards/redeem",
  byCode: (code: string) => `/api/gift-cards/${encodeURIComponent(code)}`,
  mine: "/api/gift-cards/mine",
  resend: (id: string) => `/api/gift-cards/${id}/resend`,
  adminIssue: "/api/gift-cards/admin/issue",
  adminList: "/api/gift-cards/admin",
  adminLiability: "/api/gift-cards/admin/liability",
  adminCancel: (id: string) => `/api/gift-cards/admin/${id}/cancel`,
  adminRetryRefund: (id: string) => `/api/gift-cards/admin/${id}/retry-refund`,
  adminResend: (id: string) => `/api/gift-cards/admin/${id}/resend`,
  adminExtendExpiry: (id: string) =>
    `/api/gift-cards/admin/${id}/extend-expiry`,
  adminTimeline: (id: string) => `/api/gift-cards/admin/${id}/timeline`,
} as const;
