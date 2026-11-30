import type { ReactNode } from "react";

export type InfiniteMultiSelectOption = {
  id: string;
  label: string;
};

export type InfiniteMultiSelectPageQuery = {
  page: number;
  limit: number;
  search?: string;
};

export type InfiniteMultiSelectPageResult<
  Option extends InfiniteMultiSelectOption = InfiniteMultiSelectOption,
> = {
  items: Option[];
  page: number;
  totalPages: number;
  total: number;
};

export interface InfiniteMultiSelectProps<
  Option extends InfiniteMultiSelectOption = InfiniteMultiSelectOption,
> {
  value: string[];
  onChange: (ids: string[]) => void;
  /** Fetch one page. Must return server pagination meta so infinite scroll can continue. */
  fetchPage: (
    query: InfiniteMultiSelectPageQuery,
  ) => Promise<InfiniteMultiSelectPageResult<Option>>;
  /** Draws the content beside the checkbox. The option label still names the checkbox. */
  renderOption?: (option: Option) => ReactNode;
  /**
   * When this changes, the list resets and reloads from page 1
   * (e.g. scope type, vendor filter).
   */
  resetKey?: string | number | null;
  searchPlaceholder?: string;
  emptyMessage?: string;
  noneSelectedLabel?: string;
  selectedCountLabel?: string;
  showSummary?: boolean;
  error?: boolean;
  disabled?: boolean;
  pageSize?: number;
  className?: string;
  listClassName?: string;
  /** Prefix for option checkbox ids (avoid collisions when multiple pickers mount). */
  idPrefix?: string;
}
