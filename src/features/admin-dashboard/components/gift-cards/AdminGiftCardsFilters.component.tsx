"use client";

import type { ChangeEvent } from "react";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import {
  ResponsiveFiltersPanel,
  ResponsiveSearchBar,
} from "@/shared/components/filters";
import { useResponsiveTableFilters } from "@/shared/hooks/filters/useResponsiveTableFilters.hook";
import { LABELS } from "@/shared/constants/labels";
import { GiftCardAmountFilters } from "./GiftCardAmountFilters.component";
import { GiftCardStatusOptionsList } from "./GiftCardStatusOptionsList.component";
import { ALL_GIFT_CARD_STATUSES } from "../../constants/gift-cards/giftCardStatuses";
import { adminHeaderLayoutStyles as styles } from "../../styles/shared/adminHeaderLayout.styles";

interface AdminGiftCardsFiltersProps {
  search: string;
  status: string;
  expiringWithinDays: string;
  purchasedFrom: string;
  purchasedTo: string;
  minAmount: number | undefined;
  maxAmount: number | undefined;
  onSearchChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onStatusChange: (value: string) => void;
  onExpiringWithinDaysChange: (value: string) => void;
  onPurchasedFromChange: (value: string) => void;
  onPurchasedToChange: (value: string) => void;
  onMinAmountChange: (value: number | undefined) => void;
  onMaxAmountChange: (value: number | undefined) => void;
  onClear: () => void;
}

export function AdminGiftCardsFilters({
  search,
  status,
  expiringWithinDays,
  purchasedFrom,
  purchasedTo,
  minAmount,
  maxAmount,
  onSearchChange,
  onStatusChange,
  onExpiringWithinDaysChange,
  onPurchasedFromChange,
  onPurchasedToChange,
  onMinAmountChange,
  onMaxAmountChange,
  onClear,
}: AdminGiftCardsFiltersProps) {
  const handleSearchClear = () => {
    onSearchChange({
      target: { value: "" },
    } as ChangeEvent<HTMLInputElement>);
  };
  const responsive = useResponsiveTableFilters({
    onSearchChange: (val) =>
      onSearchChange({
        target: { value: val },
      } as ChangeEvent<HTMLInputElement>),
    onClear,
  });

  const activeFilterCount =
    (status && status !== ALL_GIFT_CARD_STATUSES ? 1 : 0) +
    (expiringWithinDays && expiringWithinDays !== "ALL" ? 1 : 0) +
    (purchasedFrom ? 1 : 0) +
    (purchasedTo ? 1 : 0) +
    (minAmount != null ? 1 : 0) +
    (maxAmount != null ? 1 : 0);

  const searchBar = (
    <ResponsiveSearchBar
      id="admin-gift-cards-filter-search"
      value={search}
      placeholder={LABELS.giftCardSearchPlaceholder}
      onChange={onSearchChange}
      onClear={handleSearchClear}
      onOpenMobileFilters={responsive.handleOpenMobileSheet}
      activeFilterCount={activeFilterCount}
      showShortcutHint
    />
  );

  return (
    <div className={styles.pageStack}>
      <ResponsiveFiltersPanel
        title="Filters"
        activeFilterCount={activeFilterCount}
        desktopOpen={responsive.desktopOpen}
        mobileSheetOpen={responsive.mobileSheetOpen}
        onToggleDesktop={responsive.handleToggleDesktop}
        onCloseMobileSheet={responsive.handleCloseMobileSheet}
        onClear={onClear}
        searchBar={searchBar}
      >
        <div className={styles.filterGridThree}>
          <FormFieldFrame
            label={LABELS.status}
            htmlFor="admin-gift-cards-filter-status"
          >
            <Select value={status} onValueChange={onStatusChange}>
              <SelectTrigger
                id="admin-gift-cards-filter-status"
                className={styles.filterSelectTrigger}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <GiftCardStatusOptionsList />
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame
            label="Expiring within"
            htmlFor="admin-gift-cards-filter-expiring"
          >
            <Select
              value={expiringWithinDays}
              onValueChange={onExpiringWithinDaysChange}
            >
              <SelectTrigger
                id="admin-gift-cards-filter-expiring"
                className={styles.filterSelectTrigger}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Any expiry</SelectItem>
                <SelectItem value="7">Next 7 days</SelectItem>
                <SelectItem value="30">Next 30 days</SelectItem>
                <SelectItem value="90">Next 90 days</SelectItem>
              </SelectContent>
            </Select>
          </FormFieldFrame>

          <FormFieldFrame
            label="Issued from"
            htmlFor="admin-gift-cards-filter-from"
          >
            <DateTimePicker
              id="admin-gift-cards-filter-from"
              mode="date"
              value={purchasedFrom}
              maxDate={purchasedTo || undefined}
              onChange={onPurchasedFromChange}
            />
          </FormFieldFrame>

          <FormFieldFrame
            label="Issued to"
            htmlFor="admin-gift-cards-filter-to"
          >
            <DateTimePicker
              id="admin-gift-cards-filter-to"
              mode="date"
              value={purchasedTo}
              min={purchasedFrom || undefined}
              onChange={onPurchasedToChange}
            />
          </FormFieldFrame>

          <GiftCardAmountFilters
            minAmount={minAmount}
            maxAmount={maxAmount}
            onMinAmountChange={onMinAmountChange}
            onMaxAmountChange={onMaxAmountChange}
          />
        </div>
      </ResponsiveFiltersPanel>
    </div>
  );
}
