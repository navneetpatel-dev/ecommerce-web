"use client";

import { useRef, useState } from "react";
import { nextPageOf, type PaginatedList } from "@/shared/api/client/pagination";
import type { CursorPage } from "@/shared/api/client/cursorPagination";
import type { DataTableColumn } from "@/shared/types/data-table/types";
import {
  downloadTable,
  type ExportFormat,
} from "@/shared/utils/data-table/downloadTable";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { notifyError } from "@/shared/stores/notifications/errorToast.store";
import { useAuthStore } from "@/shared/stores/auth/auth.store";

export type CustomerExportPage<T> = (
  cursor: string | null,
) => Promise<CursorPage<T>>;

export function customerNumberedExport<T>(
  fetchPage: (page: number) => Promise<PaginatedList<T>>,
): CustomerExportPage<T> {
  return async (cursor) => {
    const page = await fetchPage(cursor === null ? 1 : Number(cursor));
    const next = nextPageOf(page);
    return {
      items: page.items,
      nextCursor: next === undefined ? null : String(next),
    };
  };
}

function getCustomerId() {
  const { accessToken, currentUser } = useAuthStore.getState();
  return accessToken && currentUser?.role === "CUSTOMER"
    ? currentUser.id
    : null;
}

export function useCustomerListExport<T extends { id: string }>(
  columns: DataTableColumn<T>[],
  filename: string,
  fetchPage: CustomerExportPage<T>,
) {
  const customerId = useAuthStore((state) =>
    state.accessToken && state.currentUser?.role === "CUSTOMER"
      ? state.currentUser.id
      : null,
  );
  const [exporting, setExporting] = useState(false);
  const running = useRef(false);

  const exportMatching = async (format: ExportFormat) => {
    if (running.current || !customerId || customerId !== getCustomerId())
      return;
    running.current = true;
    setExporting(true);
    try {
      const rows = new Map<string, T>();
      const visited = new Set<string>();
      let cursor: string | null = null;
      do {
        const page = await fetchPage(cursor);
        if (customerId !== getCustomerId()) return;
        for (const row of page.items) rows.set(row.id, row);
        cursor = page.nextCursor;
        if (cursor !== null) {
          if (visited.has(cursor)) throw new Error(LABELS.downloadFailed);
          visited.add(cursor);
        }
      } while (cursor !== null);
      downloadTable(format, columns, [...rows.values()], filename);
    } catch (error) {
      if (customerId === getCustomerId()) {
        notifyError(getApiErrorMessage(error, LABELS.downloadFailed));
      }
    } finally {
      running.current = false;
      setExporting(false);
    }
  };

  return {
    allowed: customerId !== null,
    exporting,
    onExport: (format: ExportFormat) => void exportMatching(format),
  };
}
