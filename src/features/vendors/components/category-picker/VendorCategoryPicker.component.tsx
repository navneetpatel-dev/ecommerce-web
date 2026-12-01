"use client";
import { ChevronLeft, ChevronRight, Layers3, Search } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { Button } from "@/shared/components/ui/button";
import { IconCloseButton } from "@/shared/components/ui/icon-close-button";
import { QueryErrorAlert } from "@/shared/components/notices/QueryErrorAlert.component";
import { PaginationResultSummary } from "@/shared/components/navigation/PaginationResultSummary.component";
import { VendorCategoryRows } from "./VendorCategoryRows.component";
import { VendorCategoryBreadcrumbs } from "./VendorCategoryBreadcrumbs.component";
import { VendorCategorySelection } from "./VendorCategorySelection.component";
import { useVendorCategoryPicker } from "./useVendorCategoryPicker.hook";
import type { VendorCategoryPickerProps } from "./vendorCategoryPicker.types";
import { categoryPickerStyles as styles } from "./vendorCategoryPicker.styles";
export function VendorCategoryPicker(props: VendorCategoryPickerProps) {
  const vm = useVendorCategoryPicker(props);
  return (
    <div
      className={styles.root}
      role="group"
      aria-label="Selling category picker"
    >
      <div className={styles.header}>
        <div className={styles.headingRow}>
          <span className={styles.heading}>
            <Layers3 className={styles.icon} aria-hidden />
            Explore selling categories
          </span>
          <span className={styles.badge} role="status">
            {vm.selectedCount}
          </span>
        </div>
        <p className={styles.hint}>
          Choose categories individually. Open a category to explore its
          subcategories, or search across every level.
        </p>
        <div className={styles.search}>
          <Search className={styles.searchIcon} aria-hidden />
          <Input
            aria-label="Search all selling categories"
            placeholder="Search all categories…"
            value={vm.search}
            onChange={vm.changeSearch}
            maxLength={100}
            className={styles.input}
          />
          {vm.search ? (
            <IconCloseButton
              label="Clear category search"
              onClick={vm.clearSearch}
              className={styles.clear}
            />
          ) : null}
        </div>
        <VendorCategoryBreadcrumbs trail={vm.trail} navigate={vm.navigate} />
      </div>
      <VendorCategorySelection items={vm.selected} remove={vm.remove} />
      <div className={styles.body} aria-busy={vm.loading}>
        <p className={styles.heading}>{vm.resultSummary}</p>
        <QueryErrorAlert
          error={vm.error}
          fallback="Unable to load categories."
          onRetry={vm.retry}
        />
        {vm.loading ? (
          <p className={styles.loading} role="status">
            Loading categories…
          </p>
        ) : null}
        {vm.showResults ? (
          vm.items.length ? (
            <div className={styles.grid}>
              <VendorCategoryRows
                items={vm.items}
                selectedIds={props.selectedIds}
                toggle={vm.toggle}
                open={vm.openCategory}
              />
            </div>
          ) : (
            <p role="status" className={styles.empty}>
              {vm.emptyMessage}
            </p>
          )
        ) : null}
      </div>
      <div className={styles.footer}>
        <PaginationResultSummary
          from={vm.from}
          to={vm.to}
          total={vm.total}
          isFiltered={vm.searching}
          className={styles.count}
        />
        <nav aria-label="Category pages" className={styles.paging}>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Previous category page"
            disabled={vm.previousDisabled}
            onClick={vm.previousPage}
          >
            <ChevronLeft aria-hidden />
          </Button>
          <span className={styles.pageLabel}>{vm.pageSummary}</span>
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Next category page"
            disabled={vm.nextDisabled}
            onClick={vm.nextPage}
          >
            <ChevronRight aria-hidden />
          </Button>
        </nav>
      </div>
    </div>
  );
}
