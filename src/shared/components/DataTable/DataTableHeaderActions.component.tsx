"use client";

import { Maximize2, Minimize2, RefreshCw } from "lucide-react";
import { PopoverClose } from "@/shared/components/ui/popover";
import { Button } from "@/shared/components/ui/button";
import { LABELS } from "@/shared/constants/labels";
import { dataTableHeaderStyles } from "../../styles/data-table/dataTable.styles";

export type DataTableHeaderActionsProps = {
  onRefresh?: () => void;
  isFullscreen?: boolean;
  insideMore?: boolean;
  onToggleFullscreen?: () => void;
};

export function DataTableHeaderActions({
  onRefresh,
  isFullscreen,
  insideMore,
  onToggleFullscreen,
}: DataTableHeaderActionsProps) {
  const fullscreenButton = onToggleFullscreen ? (
    <Button
      type="button"
      size="sm"
      variant="outline"
      onClick={onToggleFullscreen}
      className={
        insideMore
          ? dataTableHeaderStyles.compactIconButton
          : dataTableHeaderStyles.fullscreenButton
      }
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
      title={isFullscreen ? "Exit fullscreen (Esc)" : "Fullscreen focus mode"}
    >
      {isFullscreen ? (
        <Minimize2 className={dataTableHeaderStyles.actionIcon} aria-hidden />
      ) : (
        <Maximize2 className={dataTableHeaderStyles.actionIcon} aria-hidden />
      )}
      <span>{isFullscreen ? "Exit Fullscreen" : "Fullscreen"}</span>
    </Button>
  ) : null;

  return (
    <>
      {insideMore && fullscreenButton ? (
        <PopoverClose asChild>{fullscreenButton}</PopoverClose>
      ) : (
        fullscreenButton
      )}
      {onRefresh ? (
        <Button
          type="button"
          size="sm"
          variant="outline"
          onClick={onRefresh}
          aria-label={LABELS.refresh}
          title={LABELS.refresh}
          className={dataTableHeaderStyles.compactIconButton}
        >
          <RefreshCw className={dataTableHeaderStyles.actionIcon} aria-hidden />
          <span>{LABELS.refresh}</span>
        </Button>
      ) : null}
    </>
  );
}
