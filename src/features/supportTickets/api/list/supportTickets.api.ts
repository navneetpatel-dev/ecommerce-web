import { apiClient } from "@/shared/api/client/client";
import { API } from "@/shared/constants/apiRoutes";
import {
  fetchCursorPage,
  type CursorPage,
} from "@/shared/api/client/cursorPagination";
import { buildSearchParams } from "@/shared/api/client/pagination";
import type {
  SupportTicketCategory,
  SupportTicketPriority,
  SupportTicketStatus,
} from "@/shared/constants/statuses";

import type {
  TicketMessage,
  SupportTicket,
  CreateSupportTicketBody,
  ReplySupportTicketBody,
} from "./supportTickets.types";
export * from "./supportTickets.types";
export type { CursorPage };

function buildQuery(
  params: Record<string, string | number | undefined | null>,
): string {
  return buildSearchParams(params).toString();
}

export type TicketListParams = {
  limit?: number;
  cursor?: string | null;
  search?: string;
  status?: SupportTicketStatus;
  priority?: SupportTicketPriority;
  category?: SupportTicketCategory;
  vendorId?: string;
};

export const supportTicketsApi = {
  create: (body: CreateSupportTicketBody, targetVendorId?: string) =>
    apiClient.post<SupportTicket>(
      targetVendorId
        ? API.supportTickets.adminVendor(targetVendorId)
        : API.supportTickets.root,
      body,
    ),

  listMine: (params: TicketListParams = {}) =>
    fetchCursorPage<SupportTicket>(
      API.supportTickets.mine(
        buildQuery({
          limit: params.limit,
          cursor: params.cursor,
          search: params.search,
          status: params.status,
          priority: params.priority,
          category: params.category,
        }),
      ),
    ),

  listVendor: (params: TicketListParams = {}) =>
    fetchCursorPage<SupportTicket>(
      API.supportTickets.vendor(
        buildQuery({
          limit: params.limit,
          cursor: params.cursor,
          search: params.search,
          status: params.status,
          priority: params.priority,
          category: params.category,
        }),
      ),
    ),

  listAdmin: (params: TicketListParams = {}) =>
    fetchCursorPage<SupportTicket>(
      API.supportTickets.admin(
        buildQuery({
          limit: params.limit,
          cursor: params.cursor,
          search: params.search,
          status: params.status,
          priority: params.priority,
          category: params.category,
          vendorId: params.vendorId,
        }),
      ),
    ),

  getById: (id: string) =>
    apiClient.get<SupportTicket>(API.supportTickets.detail(id)),

  listMessages: (
    id: string,
    params: { limit?: number; cursor?: string | null } = {},
  ) =>
    fetchCursorPage<TicketMessage>(
      API.supportTickets.messages(
        id,
        buildQuery({ limit: params.limit, cursor: params.cursor }),
      ),
    ),

  reply: (id: string, body: ReplySupportTicketBody, asVendor = false) =>
    apiClient.post<SupportTicket>(
      asVendor
        ? API.supportTickets.replyAsVendor(id)
        : API.supportTickets.reply(id),
      body,
    ),

  resolve: (id: string) =>
    apiClient.post<SupportTicket>(API.supportTickets.resolve(id)),

  reopen: (id: string) =>
    apiClient.post<SupportTicket>(API.supportTickets.reopen(id)),

  close: (id: string) =>
    apiClient.post<SupportTicket>(API.supportTickets.close(id)),

  reassign: (id: string, assignedToId: string) =>
    apiClient.post<SupportTicket>(API.supportTickets.reassign(id), {
      assignedToId,
    }),

  updatePriority: (id: string, priority: SupportTicketPriority) =>
    apiClient.post<SupportTicket>(API.supportTickets.priority(id), {
      priority,
    }),

  escalate: (id: string) =>
    apiClient.post<SupportTicket>(API.supportTickets.escalate(id)),

  rate: (id: string, rating: number) =>
    apiClient.post<SupportTicket>(API.supportTickets.rate(id), { rating }),
};
