"use client";

import { useMemo } from "react";
import { useStoredValue } from "../../../hooks/ui/useStoredValue.hook";
import type {
  DataTableColumn,
  DataTableProps,
  TableDensity,
} from "../../../types/data-table/types";

type PreferenceProps<T> = Pick<
  DataTableProps<T>,
  | "columns"
  | "tableId"
  | "density"
  | "onDensityChange"
  | "visibleColumnIds"
  | "onVisibleColumnIdsChange"
>;

/** The column ids saved under a key; none when nothing usable is stored. */
function parseColumnIds(stored: string | null): string[] {
  if (!stored) return [];
  try {
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

/** Row density and which columns show in what order, remembered per table. */
export function useTableViewPreferences<T>({
  columns: allColumns,
  tableId,
  density: controlledDensity,
  onDensityChange,
  visibleColumnIds: controlledVisibleColumnIds,
  onVisibleColumnIdsChange,
}: PreferenceProps<T>) {
  const storageKey = (name: string) =>
    tableId ? `datatable-${name}:${tableId}` : null;
  const [storedDensity, storeDensity] = useStoredValue(storageKey("density"));
  const [storedVisible, storeVisible] = useStoredValue(storageKey("cols"));
  const [storedOrder, storeOrder] = useStoredValue(storageKey("order"));

  const density =
    controlledDensity ??
    (storedDensity === "compact" ? "compact" : "comfortable");

  const columns = useMemo(
    () => allColumns.filter((column) => !column.exportOnly),
    [allColumns],
  );
  const allColumnIds = useMemo(() => columns.map((col) => col.id), [columns]);
  const internalVisibleColumnIds = useMemo(() => {
    const known = parseColumnIds(storedVisible).filter((id) =>
      allColumnIds.includes(id),
    );
    return known.length > 0 ? known : allColumnIds;
  }, [storedVisible, allColumnIds]);
  const visibleColumnIds =
    controlledVisibleColumnIds ?? internalVisibleColumnIds;
  // Columns added since the order was saved go last (see `orderedColumns`).
  const internalColumnOrder = useMemo(
    () => parseColumnIds(storedOrder),
    [storedOrder],
  );

  const handleDensityChange = (newDensity: TableDensity) => {
    onDensityChange?.(newDensity);
    storeDensity(newDensity);
  };

  const handleVisibleColumnIdsChange = (newIds: string[]) => {
    onVisibleColumnIdsChange?.(newIds);
    storeVisible(JSON.stringify(newIds));
  };

  const handleResetColumnVisibility = () => {
    handleVisibleColumnIdsChange(allColumnIds);
  };

  const handleColumnOrderChange = (newOrder: string[]) => {
    storeOrder(JSON.stringify(newOrder));
  };

  // Reorder columns based on columnOrder
  const orderedColumns = useMemo(() => {
    if (internalColumnOrder.length === 0) return columns;
    const colMap = new Map(columns.map((c) => [c.id, c]));
    const result: DataTableColumn<T>[] = [];
    for (const id of internalColumnOrder) {
      const col = colMap.get(id);
      if (col) {
        result.push(col);
        colMap.delete(id);
      }
    }
    for (const col of colMap.values()) {
      result.push(col);
    }
    return result;
  }, [columns, internalColumnOrder]);

  const activeColumns = orderedColumns.filter((col) =>
    visibleColumnIds.includes(col.id),
  );
  const resolvedColumns =
    activeColumns.length > 0 ? activeColumns : orderedColumns;

  return {
    density,
    visibleColumnIds,
    orderedColumns,
    exportColumns: [
      ...orderedColumns,
      ...allColumns.filter((col) => col.exportOnly),
    ],
    resolvedColumns,
    handleDensityChange,
    handleVisibleColumnIdsChange,
    handleResetColumnVisibility,
    handleColumnOrderChange,
  };
}
