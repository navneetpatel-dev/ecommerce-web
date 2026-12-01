import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminUsersApi } from "./users.api.hook";
import { ordersApi } from "@/features/orders";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import { notifySuccess } from "@/shared/stores/notifications/toast.store";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";

export const adminUserKeys = {
  all: ["admin", "users"] as const,
  detail: (id: string) => [...adminUserKeys.all, "detail", id] as const,
  addresses: (id: string) => [...adminUserKeys.all, "addresses", id] as const,
  orders: (id: string, page: number) =>
    [...adminUserKeys.all, "orders", id, page] as const,
};

export function useAdminUser(id: string | undefined) {
  return useQuery({
    queryKey: adminUserKeys.detail(id ?? ""),
    queryFn: () => adminUsersApi.getById(id!),
    enabled: Boolean(id),
  });
}

export function useAdminUserAddresses(id: string | undefined) {
  return useQuery({
    queryKey: adminUserKeys.addresses(id ?? ""),
    queryFn: () => adminUsersApi.getAddresses(id!),
    enabled: Boolean(id),
  });
}

/** Admin-only: orders scoped to a single user (GET /orders?userId=...). */
export function useAdminUserOrders(
  id: string | undefined,
  page = 1,
  limit = DEFAULT_PAGE_LIMIT,
) {
  return useQuery({
    queryKey: adminUserKeys.orders(id ?? "", page),
    queryFn: () => ordersApi.myOrders(page, limit, id),
    enabled: Boolean(id),
    placeholderData: (prev) => prev,
  });
}

export function useResendUserInvite(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => adminUsersApi.resendInvite(id),
    onSuccess: (res) => {
      notifySuccess(
        res.kind === "SETUP"
          ? "Setup email scheduled for user"
          : "Verification email scheduled for user",
      );
      void qc.invalidateQueries({ queryKey: adminUserKeys.detail(id) });
    },
    onError: (err) => {
      notifyError(getApiErrorMessage(err, "Could not resend email"));
    },
  });
}

export function useRevokeUserInvite(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => adminUsersApi.revokeInvite(id),
    onSuccess: () => {
      notifySuccess("Pending setup link revoked");
      void qc.invalidateQueries({ queryKey: adminUserKeys.detail(id) });
    },
    onError: (err) => {
      notifyError(getApiErrorMessage(err, "Could not revoke invite"));
    },
  });
}
