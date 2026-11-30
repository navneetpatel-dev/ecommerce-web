/** Frontend user API path builders — must stay aligned with backend mounts under `/api`. */
export const usersRoutes = {
  list: (query = "") => `/api/users${query ? `?${query}` : ""}`,
  create: "/api/users",
  assignees: (query = "") => `/api/users/assignees${query ? `?${query}` : ""}`,
  roles: "/api/users/roles",
  detail: (id: string) => `/api/users/${id}`,
  resendInvite: (id: string) => `/api/users/${id}/resend-invite`,
  revokeInvite: (id: string) => `/api/users/${id}/revoke-invite`,
  status: (id: string) => `/api/users/${id}/status`,
  addresses: (id: string) => `/api/users/${id}/addresses`,
} as const;

export const usersMeRoutes = {
  profile: "/api/users/me",
  export: "/api/users/me/export",
  addresses: "/api/users/addresses",
  address: (id: string) => `/api/users/addresses/${id}`,
  addressDefault: (id: string) => `/api/users/addresses/${id}/default`,
} as const;
