import { ArrowUpDown } from "lucide-react";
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
const DEFAULT_SORT_LABEL = "Default order";
const DIRECTIONS = [
  { value: "asc", label: "Ascending" },
  { value: "desc", label: "Descending" },
] as const;

interface DataTableMobileSortProps<T> {
  columns: DataTableColumn<T>[];
  compact?: boolean;
  /** Sits beside "Table tools" as an icon button on phones. */
  iconOnPhone?: boolean;
  sortStates: ColumnSortState[];
  onSort: (sort: ColumnSortState | null) => void;
}

export function DataTableMobileSort<T>({
  columns,
  compact,
  iconOnPhone,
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
        className={cn(
          styles.trigger,
          compact && styles.compactTrigger,
          iconOnPhone && styles.iconTrigger,
        )}
        title={selected?.label ?? DEFAULT_SORT_LABEL}
      >
        <ArrowUpDown className={styles.icon} aria-hidden />
        <SelectValue>{selected?.label ?? DEFAULT_SORT_LABEL}</SelectValue>
      </SelectTrigger>
      <SelectContent className={styles.content}>
        <SelectItem value={DEFAULT_SORT}>{DEFAULT_SORT_LABEL}</SelectItem>
        {options.map(({ id, label }) => (
          <SelectItem key={id} value={id}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
