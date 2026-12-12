"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEFAULT_PAGE_LIMIT } from "@/shared/constants/pagination/pagination";
import { LABELS } from "@/shared/constants/labels";
import { getApiErrorMessage } from "@/shared/utils/api-errors/apiErrorMessage";
import { useClientPagination } from "@/shared/hooks/pagination/useClientPagination.hook";
import { normalizeResult } from "../../utils/shared/adminDataListNormalize";

export type AdminDataRow = Record<string, unknown>;

export type AdminListLoadFn = (params: {
  page: number;
  limit: number;
  signal?: AbortSignal;
}) => Promise<unknown>;

export function useAdminDataList(
  load: AdminListLoadFn,
  pageSize = DEFAULT_PAGE_LIMIT,
) {
  const [mode, setMode] = useState<"server" | "client">("server");
  const [serverRows, setServerRows] = useState<AdminDataRow[]>([]);
  const [clientRows, setClientRows] = useState<AdminDataRow[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [pending, setPending] = useState<"load" | "reload" | null>("load");
  const [settledLoad, setSettledLoad] = useState<AdminListLoadFn>();
  const requestSequence = useRef(0);
  const pendingRequest = useRef<AbortController | null>(null);
  const loading = pending === "load" || settledLoad !== load;
  const refreshing = pending === "reload";
  const [error, setError] = useState<string | null>(null);

  const client = useClientPagination(clientRows, pageSize);

  const fetchPage = useCallback(
    function fetchPage(nextPage: number, background = false) {
      const request = ++requestSequence.current;
      pendingRequest.current?.abort();
      const controller = new AbortController();
      pendingRequest.current = controller;
      setPending(background ? "reload" : "load");
      setError(null);
      load({ page: nextPage, limit: pageSize, signal: controller.signal })
        .then((raw) => {
          if (request !== requestSequence.current) return;
          const data = normalizeResult(raw);
          setMode(Array.isArray(data) ? "client" : "server");
          if (Array.isArray(data)) {
            setClientRows(data);
            return;
          }
          const resolvedPage = data.page || nextPage;
          const resolvedTotalPages = Math.max(1, data.totalPages);
          // Inflated totals can leave empty deep pages — clamp to last real page.
          if (
            !data.items.length &&
            data.total > 0 &&
            resolvedPage > resolvedTotalPages
          )
            return fetchPage(resolvedTotalPages);
          setServerRows(data.items);
          setPage(resolvedPage);
          setTotal(data.total);
          setTotalPages(resolvedTotalPages);
        })
        .catch((err) => {
          if (request !== requestSequence.current) return;
          setError(getApiErrorMessage(err, LABELS.couldNotLoadData));
        })
        .finally(() => {
          if (request !== requestSequence.current) return;
          pendingRequest.current = null;
          setSettledLoad(() => load);
          setPending(null);
        });
    },
    [load, pageSize],
  );

  useEffect(() => {
    fetchPage(1);
    return () => {
      requestSequence.current += 1;
      pendingRequest.current?.abort();
    };
  }, [fetchPage]);

  const onPageChange = useCallback(
    (nextPage: number) => {
      if (mode === "client") return client.onPageChange(nextPage);
      setPage(nextPage);
      fetchPage(nextPage);
    },
    [mode, client, fetchPage],
  );

  const reload = useCallback(() => {
    if (mode === "client") {
      fetchPage(1, true);
      return;
    }
    fetchPage(page, true);
  }, [mode, fetchPage, page]);

  const rows = mode === "client" ? client.pageRows : serverRows;
  const currentPage = mode === "client" ? client.page : page;
  const pages = mode === "client" ? client.totalPages : totalPages;
  const resultTotal = mode === "client" ? client.total : total;
  const from =
    mode === "client"
      ? client.from
      : resultTotal === 0 || rows.length === 0
        ? 0
        : (currentPage - 1) * pageSize + 1;
  const to =
    mode === "client"
      ? client.to
      : rows.length === 0
        ? 0
        : Math.min((currentPage - 1) * pageSize + rows.length, resultTotal);

  return useMemo(
    () => ({
      rows,
      loading,
      refreshing,
      error,
      reload,
      page: currentPage,
      totalPages: pages,
      total: resultTotal,
      from,
      to,
      onPageChange,
      mode,
    }),
    [
      rows,
      loading,
      refreshing,
      error,
      reload,
      currentPage,
      pages,
      resultTotal,
      from,
      to,
      onPageChange,
      mode,
    ],
  );
}

export { inferAdminColumns } from "../../utils/shared/adminDataListNormalize";
