import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SUPPORT_TICKET_STATUS } from "@/shared/constants/statuses";
import type { SupportTicket } from "../../../api/list/supportTickets.api";
import { useTicketThreadState } from "../useTicketThreadState.hook";

const session = vi.hoisted(() => ({ id: "reporter", canManage: false }));

vi.mock("@/shared/stores/auth/auth.store", () => ({
  useAuthStore: (select: (state: { currentUser: { id: string } }) => string) =>
    select({ currentUser: { id: session.id } }),
}));
vi.mock("@/shared/hooks/auth/usePermissions.hook", () => ({
  usePermissions: () => ({ hasPermission: () => session.canManage }),
}));
vi.mock("@/shared/hooks/usePublicSettings.hook", () => ({
  usePublicSettings: () => ({ data: { ticketReopenWindowDays: 7 } }),
}));
vi.mock("../useTicketMessages.hook", () => ({
  useTicketMessages: () => ({}),
}));
vi.mock("../useTicketActions.hook", () => ({
  useTicketActions: () => ({ rate: { isPending: false } }),
  useTicketRating: () => ({}),
  useTicketReply: () => ({}),
}));

const resolvedTicket = {
  customerId: "reporter",
  status: SUPPORT_TICKET_STATUS.RESOLVED,
  resolvedAt: new Date().toISOString(),
  customerSatisfactionRating: null,
} as SupportTicket;

describe("useTicketThreadState reporter actions", () => {
  it.each(["customer", "vendor"] as const)(
    "lets the %s who opened the ticket reopen, rate, or close it",
    (mode) => {
      session.id = "reporter";
      session.canManage = false;
      const { result } = renderHook(() =>
        useTicketThreadState(resolvedTicket, mode),
      );

      expect(result.current).toMatchObject({
        canReopen: true,
        canRate: true,
        canClose: true,
      });
    },
  );

  it("hides reporter actions from the vendor handling a shopper's ticket", () => {
    session.id = "assigned-vendor";
    session.canManage = false;
    const { result } = renderHook(() =>
      useTicketThreadState(resolvedTicket, "vendor"),
    );

    expect(result.current).toMatchObject({
      canReopen: false,
      canRate: false,
      canClose: false,
    });
  });

  it("hides Close for an already closed ticket in the admin view", () => {
    session.id = "admin";
    session.canManage = true;
    const { result } = renderHook(() =>
      useTicketThreadState(
        { ...resolvedTicket, status: SUPPORT_TICKET_STATUS.CLOSED },
        "admin",
      ),
    );

    expect(result.current).toMatchObject({ canManage: true, canClose: false });
  });
});
