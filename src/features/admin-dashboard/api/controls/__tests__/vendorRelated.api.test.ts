import { beforeEach, describe, expect, it, vi } from "vitest";

const getWithResponse = vi.fn();
vi.mock("@/shared/api/client/client", () => ({
  apiClient: {
    getWithResponse: (...args: unknown[]) => getWithResponse(...args),
  },
}));

import { vendorRelatedApi } from "../vendorRelated.api";

const VENDOR = "11111111-1111-4111-8111-111111111111";
const at = "2026-12-01T10:00:00.000Z";

/** The payloads below are what the API actually returns for each list (taken from its serializers). */
describe("vendorRelatedApi", () => {
  beforeEach(() => getWithResponse.mockReset());

  it("reads the store's own lean product list", async () => {
    getWithResponse.mockResolvedValue({
      data: [
        {
          id: "p1",
          name: "Kettle",
          status: "LIVE",
          basePrice: 499,
          createdAt: at,
        },
      ],
      meta: { pagination: { total: 1, page: 1, limit: 10, totalPages: 1 } },
    });
    const result = await vendorRelatedApi.list("products", VENDOR);
    expect(getWithResponse.mock.calls[0]![0]).toContain(
      `/api/vendors/${VENDOR}/product-list?`,
    );
    expect(result.items[0]).toMatchObject({
      id: "p1",
      title: "Kettle",
      status: "LIVE",
      amount: 499,
    });
  });

  it("reads the store's own lean order list", async () => {
    getWithResponse.mockResolvedValue({
      data: [
        {
          id: "so-1234567890",
          orderReference: "AB12CD34",
          status: "CONFIRMED",
          subtotal: 1200,
          itemCount: 3,
          createdAt: at,
        },
      ],
    });
    const result = await vendorRelatedApi.list("orders", VENDOR);
    expect(result.items[0]).toMatchObject({
      title: "Order AB12CD34 · 3 item(s)",
      status: "CONFIRMED",
      amount: 1200,
      createdAt: at,
    });
  });

  it("reads payouts with their amount and status", async () => {
    getWithResponse.mockResolvedValue({
      data: [
        {
          id: "po-1",
          amount: 8800.5,
          status: "PENDING",
          grossAmount: 9000,
          createdAt: at,
        },
      ],
    });
    const result = await vendorRelatedApi.list("payouts", VENDOR);
    expect(getWithResponse.mock.calls[0]![0]).toContain(
      `/api/vendors/${VENDOR}/payout-list?`,
    );
    expect(result.items[0]).toMatchObject({
      status: "PENDING",
      amount: 8800.5,
    });
  });

  it("reads the commission ledger a page at a time, narrowed to the store", async () => {
    getWithResponse.mockResolvedValue({
      data: [
        {
          id: "c1",
          subOrderId: "so-99",
          saleAmount: 1000,
          commissionAmount: 100,
          status: "PENDING",
          createdAt: at,
        },
      ],
    });
    const result = await vendorRelatedApi.list("ledger", VENDOR);
    expect(getWithResponse.mock.calls[0]![0]).toBe(
      `/api/commissions?page=1&limit=10&vendorId=${VENDOR}`,
    );
    expect(result.items[0]).toMatchObject({ status: "PENDING", amount: 100 });
    expect(result.totalPages).toBeGreaterThanOrEqual(1);
  });

  it("reads tickets from the admin ticket list, which pages by cursor, and links to each ticket", async () => {
    getWithResponse.mockResolvedValue({
      data: [
        {
          id: "t1",
          ticketNumber: "TKT-1001",
          subject: "Late pickup",
          status: "OPEN",
          createdAt: at,
        },
      ],
      meta: { nextCursor: null },
    });
    const result = await vendorRelatedApi.list("tickets", VENDOR);
    expect(getWithResponse.mock.calls[0]![0]).toContain(
      `/api/support-tickets/admin`,
    );
    expect(getWithResponse.mock.calls[0]![0]).toContain(`vendorId=${VENDOR}`);
    expect(result.items[0]).toMatchObject({
      title: "TKT-1001 · Late pickup",
      href: "/admin/support-tickets/t1",
    });
    expect(result.totalPages).toBe(1);
  });

  it("sends the chosen status to every list", async () => {
    getWithResponse.mockResolvedValue({ data: [] });
    for (const kind of ["products", "orders", "payouts", "ledger"] as const) {
      await vendorRelatedApi.list(kind, VENDOR, 1, "PENDING");
    }
    await vendorRelatedApi.listTickets(VENDOR, null, "OPEN");
    const paths = getWithResponse.mock.calls.map((call) => String(call[0]));
    expect(paths.slice(0, 4).every((p) => p.includes("status=PENDING"))).toBe(
      true,
    );
    expect(paths[4]).toContain("status=OPEN");
  });

  it("reads tickets by cursor so older ones can be reached", async () => {
    getWithResponse.mockResolvedValueOnce({
      data: [
        {
          id: "t1",
          ticketNumber: "T-1",
          subject: "Late",
          status: "OPEN",
          createdAt: at,
        },
      ],
      meta: { nextCursor: "abc" },
    });
    const first = await vendorRelatedApi.listTickets(VENDOR, null);
    expect(getWithResponse.mock.calls[0]![0]).not.toContain("cursor=");
    expect(first.nextCursor).toBe("abc");
    expect(first.items[0]).toMatchObject({ id: "t1", title: "T-1 · Late" });

    getWithResponse.mockResolvedValueOnce({ data: [], meta: {} });
    const second = await vendorRelatedApi.listTickets(VENDOR, "abc");
    expect(getWithResponse.mock.calls[1]![0]).toContain("cursor=abc");
    expect(second.nextCursor).toBeNull();
  });
});
