"use client";

import type { ReturnRequest } from "@/shared/api/types";
import { useVendorReturnsTablePresentation } from "../../hooks/returns/useVendorReturnsTablePresentation.hook";
import {
  VendorReturnCards,
  VendorReturnsDesktopTable,
} from "./VendorReturnsTable";

interface VendorReturnsTableProps {
  returns: ReturnRequest[];
}

export function VendorReturnsTable({ returns }: VendorReturnsTableProps) {
  const { rows, isEmpty } = useVendorReturnsTablePresentation(returns);

  return (
    <div>
      <VendorReturnCards rows={rows} isEmpty={isEmpty} />
      <VendorReturnsDesktopTable rows={rows} isEmpty={isEmpty} />
    </div>
  );
}
