"use client";

import { useState, useMemo } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { LABELS } from "@/shared/constants/labels";
import type { PayoutEntry } from "@/shared/api/types";
import { payoutsTableStyles } from "../../../styles/payouts/payoutsTable.styles";
import { usePayoutsTablePresentation } from "../../../hooks/payouts/usePayoutsTablePresentation.hook";
import { PayoutMobileList } from "./PayoutMobileList.component";
import { PayoutDesktopTable } from "./PayoutDesktopTable.component";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";

interface PayoutsTableProps {
  payouts?: { items?: PayoutEntry[] };
}

export function PayoutsTable({ payouts }: PayoutsTableProps) {
  const { isEmpty, rows } = usePayoutsTablePresentation(payouts);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const filteredRows = useMemo(() => {
    return rows.filter((r) => {
      if (debouncedSearch) {
        const q = debouncedSearch.toLowerCase();
        const match =
          r.id.toLowerCase().includes(q) ||
          r.periodLabel.toLowerCase().includes(q) ||
          r.detailsLabel.toLowerCase().includes(q) ||
          r.amountLabel.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (status && r.status !== status) return false;
      return true;
    });
  }, [rows, debouncedSearch, status]);

  const handleClearPayoutFilters = () => {
    setSearch("");
    setStatus("");
  };

  const responsive = useResponsiveTableFilters({
    onSearchChange: setSearch,
    onClear: handleClearPayoutFilters,
  });

  const activeFilterCount = status ? 1 : 0;

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-3">
        <h2 className={payoutsTableStyles.title}>{LABELS.payouts}</h2>
      </div>
      {!isEmpty && (
        <div className="mb-4 space-y-3 sm:space-y-4">
          <ResponsiveFiltersPanel
            title="Filters"
            activeFilterCount={activeFilterCount}
            desktopOpen={responsive.desktopOpen}
            mobileSheetOpen={responsive.mobileSheetOpen}
            onToggleDesktop={responsive.handleToggleDesktop}
            onCloseMobileSheet={responsive.handleCloseMobileSheet}
            onClear={handleClearPayoutFilters}
            searchBar={
              <ResponsiveSearchBar
                id="vendor-payouts-filter-search"
                value={search}
                placeholder="Search payouts by ID, ref, period..."
                onChange={responsive.handleSearchInputChange}
                onClear={responsive.handleSearchClear}
                onOpenMobileFilters={responsive.handleOpenMobileSheet}
                activeFilterCount={activeFilterCount}
                showShortcutHint
              />
            }
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 items-end">
              <FormFieldFrame
                label={LABELS.status}
                htmlFor="vendor-payouts-filter-status"
              >
                <Select
                  value={status || "__ALL__"}
                  onValueChange={(val) =>
                    setStatus(val === "__ALL__" ? "" : val)
                  }
                >
                  <SelectTrigger
                    id="vendor-payouts-filter-status"
                    className="h-10"
                  >
                    <SelectValue placeholder="All Statuses" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="__ALL__">All Statuses</SelectItem>
                    <SelectItem value="PAID">Paid</SelectItem>
                    <SelectItem value="PENDING">Pending</SelectItem>
                    <SelectItem value="FAILED">Failed</SelectItem>
                  </SelectContent>
                </Select>
              </FormFieldFrame>
            </div>
          </ResponsiveFiltersPanel>
        </div>
      )}
      <PayoutMobileList
        rows={filteredRows}
        isEmpty={isEmpty || filteredRows.length === 0}
      />
      <PayoutDesktopTable
        rows={filteredRows}
        isEmpty={isEmpty || filteredRows.length === 0}
      />
    </div>
  );
}
