import { apiClient } from "@/shared/api/client/client";
import {
  buildSearchParams,
  unwrapPaginatedList,
  type PaginatedList,
  type PaginationQuery,
} from "@/shared/api/client/pagination";
import type { VendorInfo } from "@/shared/api/types";
import { API } from "@/shared/constants/apiRoutes";
import type {
  ActivityEntry,
  AdminEntityKind,
  AdminMessagePayload,
  AdminNote,
  AdminSession,
  BulkChange,
  BulkResult,
  ForcePasswordResetMode,
} from "../../types/controls/adminControls.types";

/** The routes both a customer and a store have, picked by kind. */
const routesFor = (kind: AdminEntityKind) =>
  kind === "user" ? API.adminUserControls : API.adminVendorControls;

export const adminNotesApi = {
  list: async (
    kind: AdminEntityKind,
    id: string,
    page = 1,
    limit = 20,
  ): Promise<PaginatedList<AdminNote>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<AdminNote[]>(
        API.adminNotes.list(
          kind,
          id,
          buildSearchParams({ page, limit }).toString(),
        ),
      ),
    ),
  create: (
    kind: AdminEntityKind,
    id: string,
    payload: { body: string; pinned?: boolean },
  ) => apiClient.post<AdminNote>(API.adminNotes.create(kind, id), payload),
  update: (noteId: string, payload: { body?: string; pinned?: boolean }) =>
    apiClient.patch<AdminNote>(API.adminNotes.note(noteId), payload),
  remove: (noteId: string) =>
    apiClient.delete<{ deleted: boolean }>(API.adminNotes.note(noteId)),
};

export const adminTagsApi = {
  list: (kind: AdminEntityKind, id: string) =>
    apiClient.get<string[]>(API.adminTags.forEntity(kind, id)),
  replace: (kind: AdminEntityKind, id: string, tags: string[]) =>
    apiClient.put<string[]>(API.adminTags.forEntity(kind, id), { tags }),
  suggestions: (kind: AdminEntityKind, q?: string) =>
    apiClient.get<string[]>(
      API.adminTags.suggestions(
        buildSearchParams({ entityType: kind, q }).toString(),
      ),
    ),
};

export const adminActivityApi = {
  list: async (
    kind: AdminEntityKind,
    id: string,
    page = 1,
    limit = 20,
  ): Promise<PaginatedList<ActivityEntry>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<ActivityEntry[]>(
        routesFor(kind).activity(
          id,
          buildSearchParams({ page, limit }).toString(),
        ),
      ),
    ),
};

export const adminSessionsApi = {
  list: async (
    kind: AdminEntityKind,
    id: string,
    page: number,
    limit: number,
  ): Promise<PaginatedList<AdminSession>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<AdminSession[]>(
        `${routesFor(kind).sessions(id)}?${buildSearchParams({ page, limit })}`,
      ),
    ),
  revoke: (kind: AdminEntityKind, id: string, family: string) =>
    apiClient.delete<{ revoked: boolean }>(routesFor(kind).session(id, family)),
  forceLogout: (kind: AdminEntityKind, id: string, reason: string) =>
    apiClient.post<{ sessionsEnded?: number; usersLoggedOut?: number }>(
      routesFor(kind).forceLogout(id),
      { reason },
    ),
  forcePasswordReset: (
    kind: AdminEntityKind,
    id: string,
    mode: ForcePasswordResetMode,
    reason: string,
  ) =>
    apiClient.post<{ mode: string }>(routesFor(kind).forcePasswordReset(id), {
      mode,
      reason,
    }),
};

export const adminAccountApi = {
  restrict: (kind: AdminEntityKind, id: string, reason: string) =>
    apiClient.post<{ restricted: boolean }>(routesFor(kind).restrict(id), {
      reason,
    }),
  unrestrict: (kind: AdminEntityKind, id: string) =>
    apiClient.post<{ restricted: boolean }>(routesFor(kind).unrestrict(id), {}),
  message: (kind: AdminEntityKind, id: string, payload: AdminMessagePayload) =>
    apiClient.post<{ queued: boolean }>(routesFor(kind).message(id), payload),
  anonymizeUser: (id: string, confirmEmail: string, reason: string) =>
    apiClient.post<{ anonymized: boolean }>(
      API.adminUserControls.anonymize(id),
      { confirmEmail, reason },
    ),
  anonymizeVendor: (id: string, confirmName: string, reason: string) =>
    apiClient.post<{ anonymized: boolean }>(
      API.adminVendorControls.anonymize(id),
      { confirmName, reason },
    ),
  editUserProfile: (
    id: string,
    payload: {
      name?: string;
      phone?: string | null;
      email?: string;
      reason: string;
    },
  ) =>
    apiClient.patch<{ emailChanged: boolean }>(
      API.adminUserControls.adminProfile(id),
      payload,
    ),
  blockUser: (id: string, reason: string, blockedUntil?: string) =>
    apiClient.patch(API.users.status(id), {
      status: "BLOCKED",
      reason,
      ...(blockedUntil ? { blockedUntil } : {}),
    }),
  unblockUser: (id: string) =>
    apiClient.patch(API.users.status(id), { status: "ACTIVE" }),
};

export const adminBulkApi = {
  run: (kind: AdminEntityKind, ids: string[], change: BulkChange) =>
    apiClient.post<BulkResult[]>(routesFor(kind).bulk, { ids, change }),
};

/** The vendors list with the Super Admin's extra filters (tag, restricted) on top of the usual ones. */
export const adminVendorListApi = {
  list: async (
    params: PaginationQuery & Record<string, string | number | undefined>,
    signal?: AbortSignal,
  ): Promise<PaginatedList<VendorInfo>> =>
    unwrapPaginatedList(
      await apiClient.getWithResponse<VendorInfo[]>(
        API.vendors.list(buildSearchParams(params).toString()),
        { signal },
      ),
    ),
};
