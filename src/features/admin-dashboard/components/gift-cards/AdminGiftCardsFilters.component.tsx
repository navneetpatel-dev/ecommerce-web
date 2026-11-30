"use client";

import type { ChangeEvent } from "react";
import { DateTimePicker } from "@/shared/components/DateTimePicker";
import { Input } from "@/shared/components/ui/input";
import { NumberInput } from "@/shared/components/forms/NumberInput.component";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import { FormFieldFrame } from "@/shared/components/forms";
import { CollapsibleTableFilters } from "@/shared/components/filters";
import { LABELS } from "@/shared/constants/labels";
import { CURRENCY_SYMBOL } from "@/shared/utils/formatting/orderFormat";
import { GiftCardStatusOptionsList } from "./GiftCardStatusOptionsList.component";
import { ALL_GIFT_CARD_STATUSES } from "../../constants/gift-cards/giftCardStatuses";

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

/** Search by code or email, and filter by status, expiry window, date range, and amount. */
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
  const activeCount =
    (search.trim() ? 1 : 0) +
    (status && status !== ALL_GIFT_CARD_STATUSES ? 1 : 0) +
    (expiringWithinDays && expiringWithinDays !== "ALL" ? 1 : 0) +
    (purchasedFrom ? 1 : 0) +
    (purchasedTo ? 1 : 0) +
    (minAmount != null ? 1 : 0) +
    (maxAmount != null ? 1 : 0);

  return (
    <CollapsibleTableFilters activeCount={activeCount} onClear={onClear}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 items-end">
        <FormFieldFrame
          label={LABELS.search}
          htmlFor="admin-gift-cards-filter-search"
        >
          <Input
            id="admin-gift-cards-filter-search"
            type="search"
            value={search}
            onChange={onSearchChange}
            placeholder={LABELS.giftCardSearchPlaceholder}
          />
        </FormFieldFrame>

        <FormFieldFrame
          label={LABELS.status}
          htmlFor="admin-gift-cards-filter-status"
        >
          <Select value={status} onValueChange={onStatusChange}>
            <SelectTrigger id="admin-gift-cards-filter-status">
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
            <SelectTrigger id="admin-gift-cards-filter-expiring">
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

        <FormFieldFrame label="Issued to" htmlFor="admin-gift-cards-filter-to">
          <DateTimePicker
            id="admin-gift-cards-filter-to"
            mode="date"
            value={purchasedTo}
            min={purchasedFrom || undefined}
            onChange={onPurchasedToChange}
          />
        </FormFieldFrame>

        <div className="grid grid-cols-2 gap-2">
          <FormFieldFrame
            label="Min amount"
            htmlFor="admin-gift-cards-filter-min"
          >
            <NumberInput
              id="admin-gift-cards-filter-min"
              value={minAmount}
              min={0}
              prefix={CURRENCY_SYMBOL}
              showSteppers={false}
              onChange={onMinAmountChange}
            />
          </FormFieldFrame>
          <FormFieldFrame
            label="Max amount"
            htmlFor="admin-gift-cards-filter-max"
          >
            <NumberInput
              id="admin-gift-cards-filter-max"
              value={maxAmount}
              min={0}
              prefix={CURRENCY_SYMBOL}
              showSteppers={false}
              onChange={onMaxAmountChange}
            />
          </FormFieldFrame>
        </div>
      </div>
    </CollapsibleTableFilters>
  );
}
