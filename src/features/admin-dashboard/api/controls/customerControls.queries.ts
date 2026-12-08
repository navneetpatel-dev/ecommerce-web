import { useQuery } from "@tanstack/react-query";
import type { CustomerContentKind } from "../../types/controls/customerControls.types";
import {
  customerAddressApi,
  customerCartApi,
  customerModerationApi,
  customerViewsApi,
} from "./customerControls.api";

export const customerControlKeys = {
  returns: (id: string, page: number) =>
    ["admin", "cust-returns", id, page] as const,
  tickets: (id: string, page: number) =>
    ["admin", "cust-tickets", id, page] as const,
  wallet: (id: string, page: number) =>
    ["admin", "cust-wallet", id, page] as const,
  addresses: (id: string) => ["admin", "cust-addresses", id] as const,
  cart: (id: string) => ["admin", "cust-cart", id] as const,
  counts: (id: string) => ["admin", "cust-counts", id] as const,
  contentItems: (
    id: string,
    kind: CustomerContentKind,
    status: string,
    page: number,
  ) => ["admin", "cust-content-items", id, kind, status, page] as const,
};

export const useCustomerReturns = (id: string, page: number) =>
  useQuery({
    queryKey: customerControlKeys.returns(id, page),
    queryFn: () => customerViewsApi.returns(id, page),
    placeholderData: (previous) => previous,
  });

export const useCustomerTickets = (id: string, page: number) =>
  useQuery({
    queryKey: customerControlKeys.tickets(id, page),
    queryFn: () => customerViewsApi.tickets(id, page),
    placeholderData: (previous) => previous,
  });

export const useCustomerWallet = (id: string, page: number) =>
  useQuery({
    queryKey: customerControlKeys.wallet(id, page),
    queryFn: () => customerViewsApi.wallet(id, page),
    placeholderData: (previous) => previous,
  });

export const useCustomerAddresses = (id: string) =>
  useQuery({
    queryKey: customerControlKeys.addresses(id),
    queryFn: () => customerAddressApi.list(id),
  });

export const useCustomerCart = (id: string) =>
  useQuery({
    queryKey: customerControlKeys.cart(id),
    queryFn: () => customerCartApi.get(id),
  });

export const useContentCounts = (id: string) =>
  useQuery({
    queryKey: customerControlKeys.counts(id),
    queryFn: () => customerModerationApi.counts(id),
  });

export const useCustomerContentItems = (
  id: string,
  kind: CustomerContentKind,
  status: string,
  page: number,
) =>
  useQuery({
    queryKey: customerControlKeys.contentItems(id, kind, status, page),
    queryFn: () =>
      customerModerationApi.items(id, {
        kind,
        status: status || undefined,
        page,
        limit: 10,
      }),
    placeholderData: (previous) => previous,
  });
