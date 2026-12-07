import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import {
  fetchCursorPage,
  type CursorPage,
} from "@/shared/api/client/cursorPagination";
import { buildSearchParams } from "@/shared/api/client/pagination";
import type {
  BugAffectedModule,
  BugReporterRole,
  BugReportSeverity,
  BugReportStatus,
} from "@/shared/constants/statuses";

import type {
  BugComment,
  BugReport,
  CreateBugReportBody,
} from "./bugReports.types";
export * from "./bugReports.types";
export type { CursorPage };

function buildQuery(
  params: Record<string, string | number | undefined | null>,
): string {
  return buildSearchParams(params).toString();
}

export type BugListParams = {
  limit?: number;
  cursor?: string | null;
  search?: string;
  status?: BugReportStatus;
  severity?: BugReportSeverity;
  affectedModule?: BugAffectedModule;
  reporterRole?: BugReporterRole;
};

export const bugReportsApi = {
  create: (
    body: CreateBugReportBody,
    pageUrl?: string | null,
    targetVendorId?: string,
  ) =>
    apiClient.post<BugReport>(
      targetVendorId
        ? API.bugReports.adminVendor(targetVendorId)
        : API.bugReports.root,
      body,
      pageUrl ? { headers: { "X-Page-Url": pageUrl } } : undefined,
    ),

  listMine: (params: BugListParams = {}) =>
    fetchCursorPage<BugReport>(
      API.bugReports.mine(
        buildQuery({
          limit: params.limit,
          cursor: params.cursor,
          search: params.search,
          status: params.status,
          severity: params.severity,
        }),
      ),
    ),

  listAdmin: (params: BugListParams = {}) =>
    fetchCursorPage<BugReport>(
      API.bugReports.admin(
        buildQuery({
          limit: params.limit,
          cursor: params.cursor,
          search: params.search,
          status: params.status,
          severity: params.severity,
          affectedModule: params.affectedModule,
          reporterRole: params.reporterRole,
        }),
      ),
    ),

  getById: (id: string) => apiClient.get<BugReport>(API.bugReports.detail(id)),

  triage: (
    id: string,
    body: {
      severity: BugReportSeverity;
      affectedModule: BugAffectedModule;
      assignedToId?: string | null;
    },
  ) => apiClient.post<BugReport>(API.bugReports.triage(id), body),

  updateAssignment: (
    id: string,
    body: {
      severity: BugReportSeverity;
      affectedModule: BugAffectedModule;
      assignedToId?: string | null;
    },
  ) => apiClient.post<BugReport>(API.bugReports.assignment(id), body),

  updateStatus: (id: string, status: BugReportStatus) =>
    apiClient.post<BugReport>(API.bugReports.status(id), { status }),

  markDuplicate: (id: string, duplicateOf: string) =>
    apiClient.post<BugReport>(API.bugReports.duplicate(id), { duplicateOf }),

  wontFix: (id: string, reason: string) =>
    apiClient.post<BugReport>(API.bugReports.wontFix(id), { reason }),

  verify: (id: string) => apiClient.post<BugReport>(API.bugReports.verify(id)),

  listComments: (
    id: string,
    params: { limit?: number; cursor?: string | null } = {},
  ) =>
    fetchCursorPage<BugComment>(
      API.bugReports.comments(
        id,
        buildQuery({ limit: params.limit, cursor: params.cursor }),
      ),
    ),

  addComment: (
    id: string,
    body: { body: string; reporterVisible?: boolean; stillHappening?: boolean },
  ) => apiClient.post<BugComment>(API.bugReports.comments(id), body),
};
