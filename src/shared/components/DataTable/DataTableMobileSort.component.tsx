import { cn } from "@/shared/utils/dom/cn";
import { LABELS } from "@/shared/constants/labels";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { mobileTableSortStyles as styles } from "../../styles/data-table/dataTableComponents.styles";
import type {
  ColumnSortState,
  DataTableColumn,
} from "../../types/data-table/types";
import { columnLabel } from "./utils.component";

const DEFAULT_SORT = "default";
const DIRECTIONS = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
] as const;

interface DataTableMobileSortProps<T> {
  columns: DataTableColumn<T>[];
  compact?: boolean;
  sortStates: ColumnSortState[];
  onSort: (sort: ColumnSortState | null) => void;
}

export function DataTableMobileSort<T>({
  columns,
  compact,
  sortStates,
  onSort,
}: DataTableMobileSortProps<T>) {
  const options = columns
    .filter((column) => column.mobileSortValue && column.sortable !== false)
    .flatMap((column) =>
      DIRECTIONS.map(({ value, label }) => ({
        id: column.id + ":" + value,
        label: columnLabel(column) + " · " + label,
        sort: { columnId: column.id, direction: value },
      })),
    );

  if (!options.length) return null;

  const active = sortStates.length === 1 ? sortStates[0] : undefined;
  const selected = options.find(
    ({ sort }) =>
      sort.columnId === active?.columnId && sort.direction === active.direction,
  );
  const handleChange = (id: string) => {
    onSort(options.find((option) => option.id === id)?.sort ?? null);
  };

  return (
    <Select value={selected?.id ?? DEFAULT_SORT} onValueChange={handleChange}>
      <SelectTrigger
        aria-label={LABELS.sortBy}
        className={cn(styles.trigger, compact && styles.compactTrigger)}
        title={selected?.label}
      >
        <SelectValue>{selected?.label ?? LABELS.sortBy}</SelectValue>
      </SelectTrigger>
      <SelectContent className={styles.content}>
        <SelectItem value={DEFAULT_SORT}>Default order</SelectItem>
        {options.map(({ id, label }) => (
          <SelectItem key={id} value={id}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
