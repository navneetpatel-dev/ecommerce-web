"use client";
import { useCallback, useState, type ChangeEvent } from "react";
import type { GiftCardStatus } from "@/features/giftCards";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import { ALL_GIFT_CARD_STATUSES } from "../../constants/gift-cards/giftCardStatuses";
export function useAdminGiftCardFilters() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<GiftCardStatus | "">("");
  const [expiringWithinDays, setExpiringWithinDays] = useState("ALL");
  const [purchasedFrom, setPurchasedFrom] = useState("");
  const [purchasedTo, setPurchasedTo] = useState("");
  const [minAmount, setMinAmount] = useState<number | undefined>();
  const [maxAmount, setMaxAmount] = useState<number | undefined>();
  const debouncedSearch = useDebouncedValue(search.trim(), 350);

  const handleSearchChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearch(event.target.value);
      setPage(1);
    },
    [],
  );

  const handleStatusChange = useCallback((value: string) => {
    setStatus(
      value === ALL_GIFT_CARD_STATUSES ? "" : (value as GiftCardStatus),
    );
    setPage(1);
  }, []);

  const handleExpiringWithinDaysChange = useCallback((value: string) => {
    setExpiringWithinDays(value);
    setPage(1);
  }, []);

  const handlePurchasedFromChange = useCallback((value: string) => {
    setPurchasedFrom(value);
    setPage(1);
  }, []);

  const handlePurchasedToChange = useCallback((value: string) => {
    setPurchasedTo(value);
    setPage(1);
  }, []);

  const handleMinAmountChange = useCallback((value: number | undefined) => {
    setMinAmount(value);
    setPage(1);
  }, []);

  const handleMaxAmountChange = useCallback((value: number | undefined) => {
    setMaxAmount(value);
    setPage(1);
  }, []);

  const handleClear = useCallback(() => {
    setSearch("");
    setStatus("");
    setExpiringWithinDays("ALL");
    setPurchasedFrom("");
    setPurchasedTo("");
    setMinAmount(undefined);
    setMaxAmount(undefined);
    setPage(1);
  }, []);

  return {
    page,
    setPage,
    search,
    status,
    expiringWithinDays,
    purchasedFrom,
    purchasedTo,
    minAmount,
    maxAmount,
    debouncedSearch,
    filters: {
      search,
      status: status || ALL_GIFT_CARD_STATUSES,
      expiringWithinDays,
      purchasedFrom,
      purchasedTo,
      minAmount,
      maxAmount,
      onSearchChange: handleSearchChange,
      onStatusChange: handleStatusChange,
      onExpiringWithinDaysChange: handleExpiringWithinDaysChange,
      onPurchasedFromChange: handlePurchasedFromChange,
      onPurchasedToChange: handlePurchasedToChange,
      onMinAmountChange: handleMinAmountChange,
      onMaxAmountChange: handleMaxAmountChange,
      onClear: handleClear,
    },
  };
}
