"use client";

import { useCallback, useMemo, useState } from "react";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
import type { AdminFinanceFiltersProps } from "../../components/finance/AdminFinanceFilters.component";

import {
  COMMISSION_STATUS_OPTIONS,
  PAYOUT_STATUS_OPTIONS,
  PAYOUT_METHOD_OPTIONS,
} from "../../constants/finance/financeFilterOptions";

export function useAdminFinanceFilters() {
  const [commSearch, setCommSearch] = useState("");
  const [commStatus, setCommStatus] = useState("");
  const [commVendorId, setCommVendorId] = useState("");
  const [commFrom, setCommFrom] = useState("");
  const [commTo, setCommTo] = useState("");
  const debouncedCommSearch = useDebouncedValue(commSearch.trim(), 350);

  const [invSearch, setInvSearch] = useState("");
  const [invVendorId, setInvVendorId] = useState("");
  const [invFrom, setInvFrom] = useState("");
  const [invTo, setInvTo] = useState("");
  const debouncedInvSearch = useDebouncedValue(invSearch.trim(), 350);

  const [paySearch, setPaySearch] = useState("");
  const [payStatus, setPayStatus] = useState("");
  const [payMethod, setPayMethod] = useState("");
  const [payVendorId, setPayVendorId] = useState("");
  const [payFrom, setPayFrom] = useState("");
  const [payTo, setPayTo] = useState("");
  const debouncedPaySearch = useDebouncedValue(paySearch.trim(), 350);

  const resetCommissions = useCallback(() => {
    setCommSearch("");
    setCommStatus("");
    setCommVendorId("");
    setCommFrom("");
    setCommTo("");
  }, []);

  const resetInvoices = useCallback(() => {
    setInvSearch("");
    setInvVendorId("");
    setInvFrom("");
    setInvTo("");
  }, []);

  const resetPayouts = useCallback(() => {
    setPaySearch("");
    setPayStatus("");
    setPayMethod("");
    setPayVendorId("");
    setPayFrom("");
    setPayTo("");
  }, []);

  const commissionsFilters: AdminFinanceFiltersProps = {
    idPrefix: "finance-commissions",
    search: commSearch,
    searchPlaceholder: "Search vendor or sub-order ID...",
    onSearchChange: setCommSearch,
    status: commStatus,
    statusOptions: COMMISSION_STATUS_OPTIONS,
    onStatusChange: setCommStatus,
    vendorId: commVendorId,
    onVendorChange: setCommVendorId,
    from: commFrom,
    to: commTo,
    onFromChange: setCommFrom,
    onToChange: setCommTo,
    onReset: resetCommissions,
  };

  const invoicesFilters: AdminFinanceFiltersProps = {
    idPrefix: "finance-invoices",
    search: invSearch,
    searchPlaceholder: "Search invoice number or vendor...",
    onSearchChange: setInvSearch,
    vendorId: invVendorId,
    onVendorChange: setInvVendorId,
    from: invFrom,
    to: invTo,
    onFromChange: setInvFrom,
    onToChange: setInvTo,
    onReset: resetInvoices,
  };

  const payoutsFilters: AdminFinanceFiltersProps = {
    idPrefix: "finance-payouts",
    search: paySearch,
    searchPlaceholder: "Search vendor, payout ID, or reference...",
    onSearchChange: setPaySearch,
    status: payStatus,
    statusOptions: PAYOUT_STATUS_OPTIONS,
    onStatusChange: setPayStatus,
    paymentMethod: payMethod,
    paymentMethodOptions: PAYOUT_METHOD_OPTIONS,
    onPaymentMethodChange: setPayMethod,
    vendorId: payVendorId,
    onVendorChange: setPayVendorId,
    from: payFrom,
    to: payTo,
    onFromChange: setPayFrom,
    onToChange: setPayTo,
    onReset: resetPayouts,
  };

  const commissionsQuery = useMemo(
    () => ({
      search: debouncedCommSearch || undefined,
      status: commStatus || undefined,
      vendorId: commVendorId || undefined,
      from: commFrom || undefined,
      to: commTo || undefined,
    }),
    [debouncedCommSearch, commStatus, commVendorId, commFrom, commTo],
  );

  const invoicesQuery = useMemo(
    () => ({
      search: debouncedInvSearch || undefined,
      vendorId: invVendorId || undefined,
      from: invFrom || undefined,
      to: invTo || undefined,
    }),
    [debouncedInvSearch, invVendorId, invFrom, invTo],
  );

  const payoutsQuery = useMemo(
    () => ({
      search: debouncedPaySearch || undefined,
      status: payStatus || undefined,
      paymentMethod: payMethod || undefined,
      vendorId: payVendorId || undefined,
      from: payFrom || undefined,
      to: payTo || undefined,
    }),
    [debouncedPaySearch, payStatus, payMethod, payVendorId, payFrom, payTo],
  );
  return {
    commissionsQuery,
    invoicesQuery,
    payoutsQuery,
    commissionsFilters,
    invoicesFilters,
    payoutsFilters,
  };
}
