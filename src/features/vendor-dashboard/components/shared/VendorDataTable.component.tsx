import { DataTable } from "@/shared/components/DataTable";
import type { DataTableProps } from "@/shared/types/data-table/types";

export function VendorDataTable<T>(props: DataTableProps<T>) {
  return (
    <DataTable
      rowDetails={false}
      enableColumnVisibility
      enableDensityToggle
      enableExport
      {...props}
    />
  );
}
