"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { API } from "@/shared/constants/apiRoutes";
import { PATHS } from "@/shared/constants/paths/paths";
import { useUrlFilterParams } from "@/shared/hooks/navigation/useUrlFilterParams.hook";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import { AdminBulkActions } from "../../components/controls/AdminBulkActions.component";
import { useServerCsvExport } from "../shared/useServerCsvExport.hook";
import type { AdminEntityKind } from "../../types/controls/adminControls.types";

type ControlFilterKey = "tag" | "restricted";

/**
 * What the Users and Vendors lists add: a tag and a restricted filter, "View" and a row click going to the
 * record's page, and a CSV of everything the current filters match.
 */
export function useAdminListControls(
  kind: AdminEntityKind,
  baseFilters: Record<string, string | undefined>,
) {
  const router = useRouter();
  const url = useUrlFilterParams<ControlFilterKey>();
  const tag = url.get("tag");
  const restricted = url.get("restricted");
  // One stable object, so a list that depends on it reloads only when a filter actually changes.
  const params = useMemo(
    () => ({ tag: tag || undefined, restricted: restricted || undefined }),
    [tag, restricted],
  );
  const [refreshNonce, setRefreshNonce] = useState(0);
  const routes =
    kind === "user" ? API.adminUserControls : API.adminVendorControls;

  const onRowClick = useCallback(
    (row: AdminDataRow) =>
      router.push(
        kind === "user"
          ? PATHS.admin.userDetail(String(row.id))
          : PATHS.admin.vendorDetail(String(row.id)),
      ),
    [router, kind],
  );
  const exportActions = useServerCsvExport(
    routes.exportCsv,
    {
      ...baseFilters,
      tag: tag || undefined,
      restricted: restricted || undefined,
    },
    kind === "user" ? "users.csv" : "vendors.csv",
  );

  const reloadList = () => setRefreshNonce((current) => current + 1);
  const bulkActions = (ids: string[], deselectAll: () => void): ReactNode => (
    <AdminBulkActions
      kind={kind}
      ids={ids}
      deselectAll={deselectAll}
      onDone={reloadList}
    />
  );

  return {
    refreshNonce,
    bulkActions,
    tag,
    restricted,
    /** Added to the list request. */
    params,
    onTagChange: url.set("tag"),
    onRestrictedChange: url.set("restricted"),
    onRowClick,
    exportActions,
  };
}
