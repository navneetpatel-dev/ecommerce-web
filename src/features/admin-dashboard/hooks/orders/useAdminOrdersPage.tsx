"use client";

import { useCallback } from "react";
import { PERMISSIONS } from "@/shared/constants/permissions/permissions";
import { LABELS } from "@/shared/constants/labels";
import { ordersApi } from "@/features/orders";
import { useAdminOrderFilters } from "./useAdminOrderFilters.hook";
import type { AdminDataRow } from "../shared/useAdminDataList.hook";
import type { AdminListPageModel } from "../../types/shared/adminListPage.types";
import type { AdminOrdersFiltersProps } from "../../components/orders/AdminOrdersFilters.component";
import { useAdminOrderRowActions } from "./useAdminOrderRowActions";

export type AdminOrdersPageModel = AdminListPageModel & {
  filters: AdminOrdersFiltersProps;
};

interface UseAdminOrdersPageProps {
  initialSearch?: string;
  initialStatus?: string;
}

export function useAdminOrdersPage(
  props: UseAdminOrdersPageProps = {},
): AdminOrdersPageModel {
  const {
    userId,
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
  } = useAdminOrderFilters(props);

  const load = useCallback(
    ({ page, limit }: { page: number; limit: number }) =>
      ordersApi.myOrders(page, limit, userId || undefined, {
        status: status || undefined,
        paymentStatus: paymentStatus || undefined,
        paymentMethod: paymentMethod || undefined,
        createdFrom: createdFrom || undefined,
        createdTo: createdTo || undefined,
        search: debouncedSearch || undefined,
      }),
    [
      userId,
      debouncedSearch,
      status,
      paymentStatus,
      paymentMethod,
      createdFrom,
      createdTo,
    ],
  );

  const onClear = useCallback(() => {
    setSearch("");
    setStatus("");
    setPaymentStatus("");
    setPaymentMethod("");
    setCreatedFrom("");
    setCreatedTo("");
    update({
      userId: undefined,
      search: undefined,
      status: undefined,
      paymentStatus: undefined,
      paymentMethod: undefined,
      createdFrom: undefined,
      createdTo: undefined,
    });
  }, [
    update,
    setSearch,
    setStatus,
    setPaymentStatus,
    setPaymentMethod,
    setCreatedFrom,
    setCreatedTo,
  ]);

  const fetchDetail = useCallback(
    async (row: AdminDataRow) =>
      (await ordersApi.detail(String(row.id))) as unknown as Record<
        string,
        unknown
      >,
    [],
  );
  const actions = useAdminOrderRowActions();

  return {
    title: LABELS.orders,
    permission: PERMISSIONS.ORDER_MANAGE,
    load,
    actions,
    fetchDetail,
    columnKeys: [
      "orderReference",
      "customerName",
      "status",
      "paymentStatus",
      "paymentMethod",
      "totalAmount",
      "createdAt",
    ],
    filters: {
      search,
      status,
      paymentStatus,
      paymentMethod,
      createdFrom,
      createdTo,
      onSearchChange: setSearch,
      onStatusChange: setStatus,
      onPaymentStatusChange: setPaymentStatus,
      onPaymentMethodChange: setPaymentMethod,
      onCreatedFromChange: setCreatedFrom,
      onCreatedToChange: setCreatedTo,
      onClear,
    },
  };
}
