export const exportsRoutes = {
  create: "/api/exports",
  adminVendor: (id: string) =>
    `/api/exports/admin/vendor/${encodeURIComponent(id)}`,
  list: "/api/exports",
  status: (jobId: string) => `/api/exports/${jobId}`,
  download: (jobId: string) => `/api/exports/${jobId}/download`,
  cancel: (jobId: string) => `/api/exports/${jobId}`,
  acknowledge: (jobId: string) => `/api/exports/${jobId}/ack`,
} as const;
