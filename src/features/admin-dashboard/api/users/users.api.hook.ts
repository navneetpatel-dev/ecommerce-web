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
  ownerCandidates: async (params: {
    page: number;
    limit: number;
    search?: string;
    id?: string;
    signal?: AbortSignal;
  }) => {
    const { signal, ...query } = params;
    return unwrapPaginatedList(
      await apiClient.getWithResponse<
        Pick<CurrentUser, "id" | "name" | "email">[]
      >(`/api/users/vendor-owner-candidates?${buildSearchParams(query)}`, {
        signal,
      }),
    );
  },
  list: async (
    params: PaginationQuery & {
      tag?: string;
      restricted?: string;
      status?: string;
      roleId?: string;
      search?: string;
      unlinkedOnly?: boolean;
      accountType?: "unlinked" | "vendor_linked";
      emailVerified?: string;
      emailMarketingConsent?: string;
      createdFrom?: string;
      createdTo?: string;
    } = {},
    signal?: AbortSignal,
  ): Promise<PaginatedList<CurrentUser>> => {
    const res = await apiClient.getWithResponse<CurrentUser[]>(
      API.users.list(
        buildSearchParams({
          page: params.page,
          limit: params.limit,
          status: params.status,
          roleId: params.roleId,
          search: params.search,
          tag: params.tag,
          restricted: params.restricted,
          unlinkedOnly: params.unlinkedOnly,
          accountType: params.accountType,
          emailVerified: params.emailVerified,
          emailMarketingConsent: params.emailMarketingConsent,
          createdFrom: params.createdFrom,
          createdTo: params.createdTo,
        }).toString(),
      ),
      { signal },
    );
    return unwrapPaginatedList(res);
  },
  create: (payload: AdminCreateUserPayload, operationKey?: string) =>
    apiClient.post<
      CurrentUser & {
        creation?: {
          outcome: "CREATED" | "RESTORED";
          notification: { state: string; id?: string };
        };
      }
    >(API.users.create, payload, {
      headers: operationKey ? { "Idempotency-Key": operationKey } : {},
    }),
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
