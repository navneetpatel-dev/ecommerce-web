"use client";

import { PackagePlus, Plus } from "lucide-react";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { RequirePermission } from "@/shared/components/system/RequirePermission.component";
import { ProductModerationQueue } from "./ProductModerationQueue.page";
import { AdminSectionTabs } from "../../components/shared/AdminSectionTabs.component";
import { AdminProductsFilters } from "../../components/vendors/AdminProductsFilters.component";
import { useAdminProductsPage } from "../../hooks/vendors/useAdminProductsPage";
import { useProductModerationQueue } from "../../hooks/vendors/useProductModerationQueue.hook";
import { useUrlTabState } from "@/shared/hooks/navigation/useUrlTabState.hook";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { ResponsiveSearchBar } from "@/shared/components/filters";
import { LABELS } from "@/shared/constants/labels";
import { Button } from "@/shared/components/ui/button";
import {
  ProductCustomerPreviewDialog,
  ProductVariantsDialog,
} from "@/features/products";
import { AdminProductEditorDialog } from "../../components/vendors/AdminProductEditorDialog.component";
import { SubmitOnBehalfDialog } from "../../components/vendors/SubmitOnBehalfDialog.component";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

export function AdminProductsPage() {
  const page = useAdminProductsPage();
  const moderationQueue = useProductModerationQueue();
  const allResponsive = useResponsiveTableFilters({
    onSearchChange: page.filters.onSearchChange,
    onClear: page.filters.onClear,
  });
  const pendingResponsive = useResponsiveTableFilters({
    onSearchChange: moderationQueue.filters.onSearchChange,
    onClear: moderationQueue.filters.onClear,
  });

  const editor = page.editor;
  const hasFilter = Boolean(
    page.filters.search ||
    page.filters.categoryId ||
    page.filters.vendorId ||
    page.filters.inStock ||
    page.filters.minPrice ||
    page.filters.maxPrice ||
    page.filters.sort,
  );
  const defaultTab =
    page.filters.status === "PENDING_APPROVAL" ||
    page.filters.status === "PENDING"
      ? "pending"
      : hasFilter
        ? "all"
        : page.pendingCount > 0
          ? "pending"
          : "all";
  const [activeTab, setActiveTab] = useUrlTabState(
    ["all", "pending"],
    defaultTab,
  );

  const createButton = editor.canCreate ? (
    <Button
      type="button"
      onClick={editor.openCreate}
      className={styles.createButton}
    >
      <Plus className={styles.createIconMobile} aria-hidden />
      <PackagePlus className={styles.createIconDesktop} aria-hidden />
      <span className={styles.createLabelMobile}>Create</span>
      <span className={styles.createLabelDesktop}>
        {LABELS.addProductForVendor}
      </span>
    </Button>
  ) : null;

  const allActiveCount = [
    page.filters.status,
    page.filters.categoryId,
    page.filters.vendorId,
    page.filters.inStock,
    page.filters.minPrice,
    page.filters.maxPrice,
    page.filters.sort,
  ].filter(Boolean).length;

  const pendingActiveCount = [
    moderationQueue.filters.categoryId,
    moderationQueue.filters.vendorId,
    moderationQueue.filters.inStock,
    moderationQueue.filters.minPrice,
    moderationQueue.filters.maxPrice,
    moderationQueue.filters.sort,
  ].filter(Boolean).length;

  const allSearchBar = (
    <ResponsiveSearchBar
      id="admin-products-search"
      value={page.filters.search}
      placeholder="Search products, SKU, tag..."
      onChange={allResponsive.handleSearchInputChange}
      onClear={allResponsive.handleSearchClear}
      onOpenMobileFilters={allResponsive.handleOpenMobileSheet}
      activeFilterCount={allActiveCount}
      showShortcutHint
    />
  );

  const pendingSearchBar = (
    <ResponsiveSearchBar
      id="admin-products-pending-search"
      value={moderationQueue.filters.search}
      placeholder="Search pending products..."
      onChange={pendingResponsive.handleSearchInputChange}
      onClear={pendingResponsive.handleSearchClear}
      onOpenMobileFilters={pendingResponsive.handleOpenMobileSheet}
      activeFilterCount={pendingActiveCount}
      showShortcutHint
    />
  );

  const catalog = (
    <div className={styles.pageStack}>
      {!page.showApprovalQueue ? allSearchBar : null}
      <AdminProductsFilters
        {...page.filters}
        hideSearchBar
        externalResponsive={allResponsive}
      />
      <AdminDataPage
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        columnKeys={page.columnKeys}
        hideTitle
        fetchRowDetail={page.fetchDetail}
        cellOverrides={page.cellOverrides}
      />
      <AdminProductEditorDialog {...editor.editorDialogProps} />
      {editor.previewDialogProps ? (
        <ProductCustomerPreviewDialog {...editor.previewDialogProps} />
      ) : null}
      {editor.variantsDialogProps ? (
        <ProductVariantsDialog {...editor.variantsDialogProps} />
      ) : null}
      {editor.submitDialogProps ? (
        <SubmitOnBehalfDialog {...editor.submitDialogProps} />
      ) : null}
    </div>
  );

  if (!page.showApprovalQueue) {
    return (
      <div className={styles.pageStack}>
        <header className={styles.headerRow}>
          <h1 className={styles.title}>{page.title}</h1>
          {createButton}
        </header>
        {catalog}
      </div>
    );
  }

  return (
    <AdminSectionTabs
      title={page.title}
      defaultValue={defaultTab}
      value={activeTab}
      onValueChange={setActiveTab}
      headerAction={createButton}
      compactTabs
      tabsRight={activeTab === "pending" ? pendingSearchBar : allSearchBar}
      tabs={[
        {
          value: "all",
          label: LABELS.allProducts,
          content: catalog,
        },
        {
          value: "pending",
          label: LABELS.pendingReview,
          count: page.pendingCount,
          content: (
            <RequirePermission permission={page.approvePermission}>
              <ProductModerationQueue
                queue={moderationQueue}
                responsive={pendingResponsive}
                hideSearchBar
              />
            </RequirePermission>
          ),
        },
      ]}
    />
  );
}
