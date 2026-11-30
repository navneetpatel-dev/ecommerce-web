import { apiClient } from "@/shared/api/client/client";
import {
  unwrapPaginatedList,
  buildSearchParams,
  type PaginatedList,
  type PaginationQuery,
} from "@/shared/api/client/pagination";
import { API } from "@/shared/constants/apiRoutes";
import type { UserStatus } from "@/shared/constants/statuses";
import type { Address, CurrentUser } from "@/shared/api/types";
import { assigneesApi } from "@/shared/api/assignees.api";

// Assignee lookup is shared infrastructure (consumed by shared/AssigneeSelect);
// re-exported here so existing admin-dashboard consumers keep their import paths.
export type {
  AssigneeCandidate,
  AssigneePermission,
} from "@/shared/api/assignees.api";

export interface AdminCreateUserPayload {
  name: string;
  email: string;
  phone?: string | null;
  onboardingMode: "INVITE" | "PASSWORD";
  password?: string;
  emailVerified?: boolean;
  mustChangePassword?: boolean;
  restoreIfDeleted?: boolean;
  initialAddress?: {
    line1: string;
    line2?: string | null;
    city: string;
    state: string;
    pincode: string;
  };
  emailMarketingConsent?: boolean;
}

export const adminUsersApi = {
  list: async (
    params: PaginationQuery & {
      status?: string;
      roleId?: string;
      search?: string;
      unlinkedOnly?: boolean;
    } = {},
  ): Promise<PaginatedList<CurrentUser>> => {
    const res = await apiClient.getWithResponse<CurrentUser[]>(
      API.users.list(
        buildSearchParams({
          page: params.page,
          limit: params.limit,
          status: params.status,
          roleId: params.roleId,
          search: params.search,
          unlinkedOnly: params.unlinkedOnly,
        }).toString(),
      ),
    );
    return unwrapPaginatedList(res);
  },
  create: (payload: AdminCreateUserPayload) =>
    apiClient.post<CurrentUser>(API.users.create, payload),
  resendInvite: (id: string) =>
    apiClient.post<{ kind: "SETUP" | "VERIFICATION" }>(
      API.users.resendInvite(id),
      {},
    ),
  revokeInvite: (id: string) =>
    apiClient.post<{ revokedAt: string }>(API.users.revokeInvite(id), {}),
  listAssignees: assigneesApi.listAssignees,
  listRoles: () =>
    apiClient.get<{ id: string; name: string }[]>(API.users.roles),
  getById: (id: string) => apiClient.get<CurrentUser>(API.users.detail(id)),
  getAddresses: (id: string) =>
    apiClient.get<Address[]>(API.users.addresses(id)),
  updateStatus: (id: string, status: UserStatus) =>
    apiClient.patch<{ message: string }>(API.users.status(id), { status }),
  delete: (id: string) => apiClient.delete(API.users.detail(id)),
};
