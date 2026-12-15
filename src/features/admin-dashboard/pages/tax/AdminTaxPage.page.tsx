"use client";

import { Plus } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import { AdminDataPage } from "../shared/AdminDataPage.page";
import { TaxCategoryFocus } from "../../components/tax/TaxCategoryFocus.component";
import { TaxEffectiveLookup } from "../../components/tax/TaxEffectiveLookup.component";
import { TaxFilterSelects } from "../../components/tax/TaxFilterSelects.component";
import { TaxRuleDialog } from "../../components/tax/TaxRuleDialog.component";
import { useAdminTaxPage } from "../../hooks/tax/useAdminTaxPage";
import { adminTaxStyles as styles } from "../../styles/tax/adminTax.styles";
import { adminHeaderLayoutStyles as layoutStyles } from "../../styles/shared/adminHeaderLayout.styles";
import { taxRuleColumns } from "../../utils/tax/taxRuleColumns";

export function AdminTaxPage() {
  const page = useAdminTaxPage();
  const { filters } = page;

  const responsive = useResponsiveTableFilters({
    onSearchChange: filters.onSearchChange,
    onClear: filters.onClear,
  });

  const activeFilterCount = [
    filters.gstTier,
    filters.hasPriceBand,
    filters.scope,
  ].filter(Boolean).length;

  const searchBar = (
    <ResponsiveSearchBar
      id="tax-filter-search"
      value={filters.search}
      placeholder="Search by HSN code, category, GST %..."
      onChange={responsive.handleSearchInputChange}
      onClear={responsive.handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={layoutStyles.pageStack}>
      <header className={layoutStyles.headerRow}>
        <h1 className={layoutStyles.title}>{page.title}</h1>
        <Button
          type="button"
          onClick={page.openCreate}
          className={layoutStyles.createButton}
        >
          <Plus aria-hidden />
          <span className={layoutStyles.createLabelMobile}>Add</span>
          <span className={layoutStyles.createLabelDesktop}>
            {LABELS.addTaxRule}
          </span>
        </Button>
      </header>

      <TaxCategoryFocus {...page.focus} />
      <TaxRuleDialog {...page.dialog} />
      <TaxEffectiveLookup />

      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={filters.onClear}
        searchBar={searchBar}
      >
        <div className={styles.filterGrid}>
          <TaxFilterSelects
            gstTier={filters.gstTier}
            hasPriceBand={filters.hasPriceBand}
            scope={filters.scope}
            onGstTierChange={filters.onGstTierChange}
            onHasPriceBandChange={filters.onHasPriceBandChange}
            onScopeChange={filters.onScopeChange}
          />
        </div>
      </ResponsiveFiltersPanel>

      <AdminDataPage
        detailPresentation="tax"
        title={page.title}
        permission={page.permission}
        load={page.load}
        actions={page.actions}
        {...taxRuleColumns}
        hideTitle
        fetchRowDetail={page.fetchDetail}
      />
    </div>
  );
}
