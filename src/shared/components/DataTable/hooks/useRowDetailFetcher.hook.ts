import { useState, useCallback, useRef } from "react";
import { toDetailRecord } from "../utils.component";

interface UseRowDetailFetcherOptions<T> {
  fetchRowDetail?: (row: T) => Promise<Record<string, unknown>>;
  getRowId?: (row: T, index: number) => string;
}

export function useRowDetailFetcher<T>({
  fetchRowDetail,
  getRowId,
}: UseRowDetailFetcherOptions<T>) {
  const [detailRow, setDetailRow] = useState<T | null>(null);
  const [detailRecord, setDetailRecord] = useState<Record<
    string,
    unknown
  > | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestRef = useRef(0);
  const indexRef = useRef(0);
  const cacheRef = useRef<
    Map<string, { row: T; record: Record<string, unknown> }>
  >(new Map());

  const openRow = useCallback(
    (row: T, index: number) => {
      const requestId = ++requestRef.current;
      indexRef.current = index;
      setDetailRow(row);
      setError(null);

      if (!fetchRowDetail) {
        setDetailRecord(toDetailRecord(row));
        setIsLoading(false);
        return;
      }

      const rowKey = getRowId
        ? getRowId(row, index)
        : (row as { id?: string | number })?.id != null
          ? String((row as { id: string | number }).id)
          : null;

      const cached = rowKey ? cacheRef.current.get(rowKey) : null;
      if (cached?.row === row) {
        setDetailRecord(cached.record);
        setIsLoading(false);
        return;
      }

      const summary = toDetailRecord(row);
      setDetailRecord(summary);
      setIsLoading(true);

      fetchRowDetail(row)
        .then((fullRecord) => {
          if (requestId !== requestRef.current) return;
          // Some detail endpoints supply the record without list-only aggregates.
          const enrichedRecord = { ...summary, ...fullRecord };
          if (rowKey) {
            cacheRef.current.set(rowKey, { row, record: enrichedRecord });
          }
          setDetailRecord(enrichedRecord);
          setIsLoading(false);
        })
        .catch((err: unknown) => {
          if (requestId !== requestRef.current) return;
          setError(
            err instanceof Error ? err.message : "Failed to load details",
          );
          setIsLoading(false);
        });
    },
    [fetchRowDetail, getRowId],
  );

  const close = useCallback(() => {
    requestRef.current++;
    setDetailRow(null);
    setDetailRecord(null);
    setIsLoading(false);
    setError(null);
  }, []);

  const retry = useCallback(() => {
    if (detailRow != null) openRow(detailRow, indexRef.current);
  }, [detailRow, openRow]);

  return {
    detailRow,
    retry,
    detailRecord,
    isLoading,
    error,
    openRow,
    close,
  };
}
