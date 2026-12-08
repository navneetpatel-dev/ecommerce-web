"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useUrlQueryState } from "@/shared/hooks/navigation/useUrlQueryState.hook";
import { useDebouncedValue } from "@/shared/hooks/ui/use-debounce.hook";
export function useAdminOrderFilters(props: {
  initialSearch?: string;
  initialStatus?: string;
}) {
  const searchParams = useSearchParams();
  const { update } = useUrlQueryState();

  const urlSearch = searchParams.get("search") ?? "";
  const urlStatus = searchParams.get("status") ?? "";
  const urlPaymentStatus = searchParams.get("paymentStatus") ?? "";
  const urlPaymentMethod = searchParams.get("paymentMethod") ?? "";
  const urlCreatedFrom = searchParams.get("createdFrom") ?? "";
  const urlCreatedTo = searchParams.get("createdTo") ?? "";
  const urlUserId = searchParams.get("userId") ?? "";

  const { initialSearch = urlSearch, initialStatus = urlStatus } = props;
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialStatus);
  const [paymentStatus, setPaymentStatus] = useState(urlPaymentStatus);
  const [paymentMethod, setPaymentMethod] = useState(urlPaymentMethod);
  const [createdFrom, setCreatedFrom] = useState(urlCreatedFrom);
  const [createdTo, setCreatedTo] = useState(urlCreatedTo);
  const debouncedSearch = useDebouncedValue(search.trim(), 350);
  // Sync from URL changes (e.g. browser back/forward)
  useEffect(() => {
    const nextSearch = searchParams.get("search") ?? "";
    const nextStatus = searchParams.get("status") ?? "";
    const nextPaymentStatus = searchParams.get("paymentStatus") ?? "";
    const nextPaymentMethod = searchParams.get("paymentMethod") ?? "";
    const nextCreatedFrom = searchParams.get("createdFrom") ?? "";
    const nextCreatedTo = searchParams.get("createdTo") ?? "";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSearch((prev) =>
      prev.trim() !== nextSearch.trim() ? nextSearch : prev,
    );
    setStatus((prev) => (prev !== nextStatus ? nextStatus : prev));
    setPaymentStatus((prev) =>
      prev !== nextPaymentStatus ? nextPaymentStatus : prev,
    );
    setPaymentMethod((prev) =>
      prev !== nextPaymentMethod ? nextPaymentMethod : prev,
    );
    setCreatedFrom((prev) =>
      prev !== nextCreatedFrom ? nextCreatedFrom : prev,
    );
    setCreatedTo((prev) => (prev !== nextCreatedTo ? nextCreatedTo : prev));
  }, [searchParams]);

  // Sync to URL only when active filters actually differ from URL parameters
  useEffect(() => {
    const currentSearch = (searchParams.get("search") ?? "").trim();
    const currentStatus = (searchParams.get("status") ?? "").trim();
    const currentPaymentStatus = (
      searchParams.get("paymentStatus") ?? ""
    ).trim();
    const currentPaymentMethod = (
      searchParams.get("paymentMethod") ?? ""
    ).trim();
    const currentCreatedFrom = (searchParams.get("createdFrom") ?? "").trim();
    const currentCreatedTo = (searchParams.get("createdTo") ?? "").trim();
    const targetSearch = debouncedSearch.trim();
    const targetStatus = status.trim();

    if (
      currentSearch !== targetSearch ||
      currentStatus !== targetStatus ||
      currentPaymentStatus !== paymentStatus ||
      currentPaymentMethod !== paymentMethod ||
      currentCreatedFrom !== createdFrom ||
      currentCreatedTo !== createdTo
    ) {
      update({
        search: targetSearch || undefined,
        status: targetStatus || undefined,
        paymentStatus: paymentStatus || undefined,
        paymentMethod: paymentMethod || undefined,
        createdFrom: createdFrom || undefined,
        createdTo: createdTo || undefined,
      });
    }
  }, [
    debouncedSearch,
    status,
    paymentStatus,
    paymentMethod,
    createdFrom,
    createdTo,
    searchParams,
    update,
  ]);

  return {
    userId: urlUserId,
    search,
    status,
    paymentStatus,
    paymentMethod,
    createdFrom,
    createdTo,
    debouncedSearch,
    setSearch,
    setStatus,
    setPaymentStatus,
    setPaymentMethod,
    setCreatedFrom,
    setCreatedTo,
    update,
  };
}
