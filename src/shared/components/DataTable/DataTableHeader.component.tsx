"use client";

import type { ReactNode } from "react";
import { PaginationResultSummary } from "@/shared/components/navigation/PaginationResultSummary.component";
import { dataTableHeaderStyles } from "../../styles/data-table/dataTable.styles";

export type DataTableHeaderProps = {
  title?: ReactNode;
  titleLevel?: 1 | 2;
  toolbar?: ReactNode;
  from?: number;
  to?: number;
  total?: number;
  isFiltered?: boolean;
};

export function DataTableHeader({
  title,
  titleLevel = 1,
  toolbar,
  from,
  to,
  total,
  isFiltered,
}: DataTableHeaderProps) {
  const showSummary = total != null && from != null && to != null && total > 0;

  return (
    <div className={dataTableHeaderStyles.container}>
      <div className={dataTableHeaderStyles.titleGroup}>
        {title ? (
          typeof title === "string" ? (
            titleLevel === 1 ? (
              <h1 className={dataTableHeaderStyles.title}>{title}</h1>
            ) : (
              <h2 className={dataTableHeaderStyles.title}>{title}</h2>
            )
          ) : (
            title
          )
        ) : null}
        {showSummary ? (
          <PaginationResultSummary
            className={dataTableHeaderStyles.resultCount}
            from={from!}
            to={to!}
            total={total!}
            isFiltered={isFiltered}
          />
        ) : null}
      </div>
      <div className={dataTableHeaderStyles.buttonGroup}>{toolbar}</div>
    </div>
  );
}
