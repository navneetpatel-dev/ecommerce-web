"use client";

import type { KeyboardEvent, MouseEvent, ReactNode } from "react";
import { Eye } from "lucide-react";
import { Checkbox } from "@/shared/components/ui/checkbox";
import { TableRowActions } from "@/shared/components/DataTable/TableRowActions.component";
import { RowActionButton } from "@/shared/components/DataTable/RowActions/RowActionButton.component";
import { LABELS } from "@/shared/constants/labels";
import { cn } from "@/shared/utils/dom/cn";
import { dataTableMobileStyles } from "../../styles/data-table/dataTable.styles";
import type { DataTableColumn } from "../../types/data-table/types";
import { tableCardStyles as styles } from "@/shared/styles/table.styles";
import {
  DataTableCardFields,
  DataTableCardHeader,
} from "./DataTableCardFields.component";
import { useInlineTableCardActions } from "./InlineTableCardActions.component";
import { resolveTableCardField } from "./tableCardFields.utils";

export type DataTableMobileCardsProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowId?: (row: T, index: number) => string;
  rowsInteractive: boolean;
  selectable?: boolean;
  selectedIds?: string[];
  onToggleSelectRow?: (rowId: string) => void;
  renderActionCell?: (row: T, inline: boolean) => ReactNode;
  actions?: (row: T, index: number) => ReactNode;
  showViewButton?: boolean;
  onActivateRow: (row: T, index: number) => void;
  onRowKeyDown: (
    event: KeyboardEvent<HTMLElement>,
    row: T,
    index: number,
  ) => void;
};

export function DataTableMobileCards<T>({
  columns,
  rows,
  getRowId,
  rowsInteractive,
  selectable,
  selectedIds,
  onToggleSelectRow,
  actions,
  renderActionCell,
  showViewButton = true,
  onActivateRow,
  onRowKeyDown,
}: DataTableMobileCardsProps<T>) {
  const expandActions = useInlineTableCardActions();
  const mobileColumns = columns.filter((column) => !column.hideOnMobile);
  const hasActions =
    Boolean(renderActionCell || actions) || (showViewButton && rowsInteractive);

  return (
    <ul className={dataTableMobileStyles.list}>
      {rows.map((row, index) => {
        const rowId =
          getRowId?.(row, index) ??
          String((row as { id?: unknown }).id ?? index);
        const isSelected = selectedIds?.includes(rowId) ?? false;
        const [primary, ...rest] = mobileColumns.map((column) =>
          resolveTableCardField(column, row, index),
        );
        const statuses = rest.filter((field) => field.layout === "status");
        const metrics = rest.filter((field) => field.layout === "metric");
        const facts = rest.filter(
          (field) => field.layout !== "status" && field.layout !== "metric",
        );

        const activateCard = () => onActivateRow(row, index);
        const activateFromCardContent = (event: MouseEvent<HTMLDivElement>) => {
          const target = event.target;
          if (
            target instanceof Element &&
            event.currentTarget.contains(target) &&
            !target.closest(
              "a, button, input, label, select, textarea, [contenteditable=true]",
            )
          ) {
            activateCard();
          }
        };
        const toggleSelection = () => onToggleSelectRow?.(rowId);
        const rowFocusProps = rowsInteractive
          ? {
              role: "button" as const,
              tabIndex: 0,
              onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
                if (event.target === event.currentTarget) {
                  onRowKeyDown(event, row, index);
                }
              },
            }
          : {};

        const rowActivationProps = rowsInteractive
          ? { ...rowFocusProps, onClick: activateCard }
          : {};
        const inline = expandActions && hasActions;
        const heading = (
          <DataTableCardHeader primary={primary} statuses={statuses} />
        );
        const fields = <DataTableCardFields fields={[...metrics, ...facts]} />;
        const rowMenu = renderActionCell ? (
          renderActionCell(row, inline)
        ) : hasActions ? (
          <TableRowActions inline={inline}>
            {showViewButton && rowsInteractive ? (
              <RowActionButton
                kind="view"
                icon={Eye}
                label={LABELS.view}
                onClick={activateCard}
              />
            ) : null}
            {actions?.(row, index)}
          </TableRowActions>
        ) : null;

        return (
          <li
            key={rowId}
            data-row-focus-key={rowId}
            data-state={isSelected ? "selected" : undefined}
            className={cn(styles.card, isSelected && styles.selected)}
          >
            {selectable && (
              <div className={styles.selection}>
                {/* eslint-disable-next-line jsx-a11y/label-has-associated-control -- Checkbox renders the control */}
                <label className={styles.selectionLabel}>
                  <Checkbox
                    checked={isSelected}
                    onCheckedChange={toggleSelection}
                    aria-label={`Select item ${rowId}`}
                  />
                  <span>Select</span>
                </label>
              </div>
            )}
            {inline ? (
              <div
                role="presentation"
                className={cn(
                  styles.content,
                  rowsInteractive && dataTableMobileStyles.cardInteractive,
                )}
                onClick={rowsInteractive ? activateFromCardContent : undefined}
              >
                <div
                  className={cn(
                    styles.headerWithActions,
                    styles.expandableHeader,
                  )}
                  data-card-header-actions=""
                >
                  <div
                    className={cn(
                      dataTableMobileStyles.expandableHeading,
                      rowsInteractive && dataTableMobileStyles.cardFocus,
                    )}
                    {...rowFocusProps}
                  >
                    {heading}
                  </div>
                  {rowMenu}
                </div>
                {fields}
              </div>
            ) : (
              <div className={styles.content} data-card-content="">
                <div
                  className={cn(
                    rowsInteractive && dataTableMobileStyles.cardInteractive,
                  )}
                  {...rowActivationProps}
                >
                  {heading}
                  {fields}
                </div>
                {rowMenu && (
                  <div
                    className={styles.cornerActions}
                    data-card-corner-actions=""
                  >
                    {rowMenu}
                  </div>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
