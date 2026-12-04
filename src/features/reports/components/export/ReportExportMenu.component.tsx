"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  ChevronDown,
  Download,
  FileDown,
  FileSpreadsheet,
  FileText,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { DisabledActionHint } from "@/shared/components/forms/DisabledActionHint.component";
import { reportExportMenuStyles as styles } from "../../styles/export/reportExportMenu.styles";

interface ReportExportMenuProps {
  disabled?: boolean;
  disabledHint?: string;
  controlsDisabled: boolean;
  onExcel: () => void;
  onCsv: () => void;
  onPdf: () => void;
}

export function ReportExportMenu({
  disabled = false,
  disabledHint = "",
  controlsDisabled,
  onExcel,
  onCsv,
  onPdf,
}: ReportExportMenuProps) {
  return (
    <DropdownMenu.Root modal={false}>
      <DisabledActionHint disabled={disabled} message={disabledHint}>
        <DropdownMenu.Trigger asChild>
          <Button
            variant="outline"
            size="sm"
            className={styles.trigger}
            disabled={disabled}
            aria-busy={controlsDisabled}
          >
            <Download className={styles.triggerIcon} aria-hidden />
            Export
            <ChevronDown className={styles.chevron} aria-hidden />
          </Button>
        </DropdownMenu.Trigger>
      </DisabledActionHint>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className={styles.menu}
          align="start"
          sideOffset={6}
          collisionPadding={12}
        >
          <DropdownMenu.Item
            className={styles.item}
            disabled={controlsDisabled}
            onSelect={onExcel}
          >
            <FileSpreadsheet className={styles.itemIcon} aria-hidden />
            Excel
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={styles.item}
            disabled={controlsDisabled}
            onSelect={onCsv}
          >
            <FileText className={styles.itemIcon} aria-hidden />
            CSV
          </DropdownMenu.Item>
          <DropdownMenu.Item
            className={styles.item}
            disabled={controlsDisabled}
            onSelect={onPdf}
          >
            <FileDown className={styles.itemIcon} aria-hidden />
            PDF
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
