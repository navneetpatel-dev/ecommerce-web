import { useMemo } from "react";
import type { DataTableColumn } from "@/shared/components/DataTable";
import { TableCellImage } from "@/shared/components/DataTable/TableCellImage.component";
import { StatusBadge } from "@/shared/components/badges/StatusBadge.component";
import { LABELS } from "@/shared/constants/labels";
import { CATEGORY_STATUS } from "@/shared/constants/statuses";
import type { Category } from "@/shared/api/types";
import { categoriesTableStyles } from "../../styles/categories/categoriesTable.styles";
import {
  CategoryNameCell,
  CategoryGstCell,
} from "../../components/categories/CategoriesTable/CategoryCells.component";
import { CategorySortableHandle } from "../../components/categories/CategoriesTable/CategorySortableHandle.component";

const categoryStatusLabel = (row: Category) =>
  row.status === CATEGORY_STATUS.ARCHIVED
    ? LABELS.categoryStatusArchived
    : LABELS.categoryStatusActive;

export function useCategoriesTableColumns() {
  const columns: DataTableColumn<Category>[] = useMemo(
    () => [
      {
        id: "drag",
        header: "",
        truncate: false,
        className: categoriesTableStyles.dragColWidth,
        hideOnMobile: true,
        cell: (row) => <CategorySortableHandle id={row.id} />,
      },
      {
        id: "image",
        header: LABELS.imageUrl,
        truncate: false,
        className: categoriesTableStyles.imageColWidth,
        exportValue: (row) => row.imageUrl || LABELS.emptyCell,
        cell: (row) => <TableCellImage src={row.imageUrl} alt={row.name} />,
        mobileCell: (row) => (
          <div className={categoriesTableStyles.mobileImageAndHandle}>
            <TableCellImage src={row.imageUrl} alt={row.name} />
            <CategorySortableHandle id={row.id} mobile />
          </div>
        ),
      },
      {
        id: "name",
        header: LABELS.name,
        className: categoriesTableStyles.nameColumn,
        exportValue: (row) =>
          row.path ? `${row.name}\n${row.path}` : row.name,
        cell: (row) => <CategoryNameCell category={row} />,
      },
      {
        id: "slug",
        header: LABELS.slug,
        className: categoriesTableStyles.slugColumn,
        accessor: "slug",
      },
      {
        id: "status",
        header: LABELS.status,
        truncate: false,
        exportValue: categoryStatusLabel,
        cell: (row) => (
          <StatusBadge
            status={row.status || CATEGORY_STATUS.ACTIVE}
            label={categoryStatusLabel(row)}
          />
        ),
      },
      {
        id: "parent",
        header: LABELS.parentName,
        cell: (row) => row.parent?.name || LABELS.parentCategoryNone,
      },
      {
        id: "productCount",
        header: LABELS.categoryProducts,
        accessor: "productCount",
      },
      {
        id: "childCount",
        header: LABELS.categorySubcategories,
        accessor: "childCount",
      },
      {
        id: "gst",
        header: LABELS.categoryGst,
        truncate: false,
        exportValue: (row) =>
          row.gst ? `${row.gst.percent}%` : LABELS.emptyCell,
        cell: (row) => <CategoryGstCell category={row} />,
      },
    ],
    [],
  );

  return columns;
}
