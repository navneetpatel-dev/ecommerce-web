"use client";

import type { ReactNode } from "react";
import { Ellipsis } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/shared/components/ui/popover";
import { dataTableHeaderStyles as styles } from "../../styles/data-table/dataTable.styles";

export function DataTableMoreTools({ children }: { children: ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-label="Table tools"
          className={styles.moreButton}
        >
          <Ellipsis className={styles.moreIcon} aria-hidden />
          <span>Table tools</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        aria-label="Table tools"
        className={styles.morePanel}
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
