"use client";

import { useCallback } from "react";
import {
  type InfiniteSingleSelectPageQuery,
  type InfiniteSingleSelectPageResult,
} from "@/shared/components/InfiniteSingleSelect";
import { ordersApi, subOrdersApi } from "@/features/orders";
import { vendorsApi } from "@/features/vendors";
import { formatOrderOption } from "../../utils/form/utils";

type FetchPage = (
  query: InfiniteSingleSelectPageQuery,
) => Promise<InfiniteSingleSelectPageResult>;

export function useFetchOrdersPage(vendorId?: string): FetchPage {
  return useCallback<FetchPage>(
    async (query) => {
      if (vendorId) {
        const parts = await subOrdersApi.vendorSubOrders(
          query.page,
          query.limit,
          { vendorId, search: query.search },
        );
        return {
          ...parts,
          items: parts.items.map((part) => {
            const { orderId, orderReference } = part as unknown as {
              orderId: string;
              orderReference?: string;
            };
            return { id: orderId, label: orderReference ?? orderId };
          }),
        };
      }
      const result = await ordersApi.myOrders(query.page, query.limit);
      return {
        items: result.items.map((order) => ({
          id: order.id,
          label: formatOrderOption(order),
        })),
        page: result.page,
        totalPages: result.totalPages,
        total: result.total,
      };
    },
    [vendorId],
  );
}

export function useFetchVendorsPage(): FetchPage {
  return useCallback<FetchPage>(async (query) => {
    const result = await vendorsApi.directory({
      page: query.page,
      limit: query.limit,
      search: query.search,
    });
    return {
      items: result.items.map((vendor) => ({
        id: vendor.id,
        label: vendor.businessName,
      })),
      page: result.page,
      totalPages: result.totalPages,
      total: result.total,
    };
  }, []);
}

export type { FetchPage as TicketPickerFetchPage };
