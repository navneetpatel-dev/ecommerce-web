import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import type {
  BankChangeList,
  SuspendPayload,
} from "../../types/controls/vendorControls.types";

const route = API.adminVendorControls;

export const vendorBankApi = {
  list: (id: string) => apiClient.get<BankChangeList>(route.bankChanges(id)),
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
