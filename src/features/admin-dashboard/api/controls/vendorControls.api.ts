import { apiClient } from "@/shared/api/client/client";
import { buildSearchParams } from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type {
  BankChangeList,
  SuspendPayload,
} from "../../types/controls/vendorControls.types";

const route = API.adminVendorControls;

export const vendorBankApi = {
  list: async (id: string, page: number, limit: number) => {
    const response = await apiClient.getWithResponse<BankChangeList>(
      `${route.bankChanges(id)}?${buildSearchParams({ page, limit })}`,
    );
    const pagination = response.meta?.pagination as
      { totalPages?: number } | undefined;
    return { ...response.data, totalPages: pagination?.totalPages ?? 1 };
  },
  approve: (id: string, requestId: string, note?: string) =>
    apiClient.post(
      route.bankChangeAction(id, requestId, "approve"),
      note ? { note } : {},
    ),
  reject: (id: string, requestId: string, note: string) =>
    apiClient.post(route.bankChangeAction(id, requestId, "reject"), { note }),
};

export const vendorDocumentApi = {
  setExpiry: (id: string, documentId: string, expiresAt: string | null) =>
    apiClient.patch<{ id: string; expiresAt: string | null }>(
      route.documentExpiry(id, documentId),
      { expiresAt },
    ),
};

export const vendorStatusApi = {
  suspend: (id: string, payload: SuspendPayload) =>
    apiClient.patch(API.vendors.suspend(id), payload),
  unsuspend: (id: string) => apiClient.patch(API.vendors.unsuspend(id), {}),
};
