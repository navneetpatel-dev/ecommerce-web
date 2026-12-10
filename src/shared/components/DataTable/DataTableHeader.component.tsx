"use client";

import type { ReactNode } from "react";
import { cn } from "@/shared/utils/dom/cn";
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
    <div className={dataTableHeaderStyles.container} data-table-header="">
      <div className={dataTableHeaderStyles.titleGroup}>
        {title ? (
          <div
            className={cn(
              dataTableHeaderStyles.titleSlot,
              showSummary && dataTableHeaderStyles.compactTitleFull,
            )}
          >
            {typeof title === "string" ? (
              titleLevel === 1 ? (
                <h1 className={dataTableHeaderStyles.title}>{title}</h1>
              ) : (
                <h2 className={dataTableHeaderStyles.title}>{title}</h2>
              )
            ) : (
              title
            )}
          </div>
        ) : null}
        {showSummary ? (
          <div
            className={dataTableHeaderStyles.summarySlot}
            data-table-result-summary=""
          >
            <PaginationResultSummary
              className={dataTableHeaderStyles.resultCount}
              from={from!}
              to={to!}
              total={total!}
              isFiltered={isFiltered}
            />
          </div>
        ) : null}
      </div>
      <div className={dataTableHeaderStyles.buttonGroup}>{toolbar}</div>
    </div>
  );
}
