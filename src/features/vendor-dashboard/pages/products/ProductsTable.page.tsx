"use client";

import { useRouter } from "next/navigation";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { StatusDialog } from "@/shared/components/dialogs/StatusDialog.component";
import { ProductsTableView } from "../../components/products/ProductsTableView.component";
import {
  ProductCustomerPreviewDialog,
  ProductEditorDialog,
  ProductVariantsDialog,
} from "@/features/products";
import { VendorBulkImportDialog } from "../../components/products/VendorBulkImportDialog.component";
import { useVendorProductsPage } from "../../hooks/products/useVendorProductsPage.hook";

export function ProductsTable() {
  const page = useVendorProductsPage();
  const ImagesDialog = page.ImagesDialog;
  const router = useRouter();

  const handleImported = () => router.refresh();
  const importAction = page.tableViewProps.onAddProduct ? (
    <VendorBulkImportDialog onImported={handleImported} />
  ) : null;

  return (
    <RequirePermission permission={[...page.permission]}>
      <>
        <ProductsTableView
          {...page.tableViewProps}
          importAction={importAction}
        />
        <ProductEditorDialog {...page.formDialogProps} />
        <StatusDialog {...page.deleteDialogProps} />
        {page.imagesDialogProps ? (
          <ImagesDialog {...page.imagesDialogProps} />
        ) : null}
        {page.previewDialogProps ? (
          <ProductCustomerPreviewDialog {...page.previewDialogProps} />
        ) : null}
        {page.variantsDialogProps ? (
          <ProductVariantsDialog {...page.variantsDialogProps} />
        ) : null}
      </>
    </RequirePermission>
  );
}
