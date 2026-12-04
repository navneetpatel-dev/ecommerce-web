import * as React from "react";
import { TableScrollShell } from "@/shared/components/DataTable/TableScrollShell.component";
import { LABELS } from "@/shared/constants/labels";
import { isBlankTableValue } from "@/shared/utils/formatting/isBlankTableValue";
import { cn } from "@/shared/utils/dom/cn";

import { tableStyles } from "../../styles/ui/table.styles";

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  /** When false, renders only `<table>` — scroll must live in a parent `TableScrollShell`. */
  scrollContainer?: boolean;
}

const Table = React.forwardRef<HTMLTableElement, TableProps>(
  ({ className, scrollContainer = true, ...props }, ref) => {
    const table = (
      <table
        ref={ref}
        className={cn(tableStyles.table, className)}
        {...props}
      />
    );

    if (!scrollContainer) {
      return table;
    }

    return <TableScrollShell>{table}</TableScrollShell>;
  },
);
Table.displayName = "Table";

const TableHeader = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <thead ref={ref} className={cn(tableStyles.header, className)} {...props} />
));
TableHeader.displayName = "TableHeader";

const TableBody = React.forwardRef<
  HTMLTableSectionElement,
  React.HTMLAttributes<HTMLTableSectionElement>
>(({ className, ...props }, ref) => (
  <tbody ref={ref} className={cn(tableStyles.body, className)} {...props} />
));
TableBody.displayName = "TableBody";

const TableRow = React.forwardRef<
  HTMLTableRowElement,
  React.HTMLAttributes<HTMLTableRowElement>
>(({ className, ...props }, ref) => (
  <tr ref={ref} className={cn(tableStyles.row, className)} {...props} />
));
TableRow.displayName = "TableRow";

const TableHead = React.forwardRef<
  HTMLTableCellElement,
  React.ThHTMLAttributes<HTMLTableCellElement>
>(({ className, ...props }, ref) => (
  <th
    ref={ref}
    scope="col"
    className={cn(tableStyles.head, className)}
    {...props}
  />
));
TableHead.displayName = "TableHead";

const TableCell = React.forwardRef<
  HTMLTableCellElement,
  React.TdHTMLAttributes<HTMLTableCellElement>
>(({ className, children, ...props }, ref) => (
  <td ref={ref} className={cn(tableStyles.cell, className)} {...props}>
    {!props.dangerouslySetInnerHTML && isBlankTableValue(children)
      ? LABELS.emptyCell
      : children}
  </td>
));
TableCell.displayName = "TableCell";

export { Table, TableHeader, TableBody, TableRow, TableHead, TableCell };
