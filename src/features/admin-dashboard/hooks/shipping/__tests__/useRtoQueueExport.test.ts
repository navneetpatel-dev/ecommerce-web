import { act, renderHook } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { useRtoQueueExport } from "../useRtoQueueExport.hook";

const { list, download } = vi.hoisted(() => ({
  list: vi.fn(),
  download: vi.fn(),
}));

vi.mock("../../../api/shipping/shipping.api", () => ({
  adminShippingApi: { rtoShipments: list },
}));
vi.mock("@/shared/utils/data-table/downloadTable", () => ({
  downloadTable: download,
}));

it("exports every page with the active RTO filters and sorting", async () => {
  list
    .mockReset()
    .mockResolvedValueOnce({ items: [{ id: "one" }], totalPages: 2 })
    .mockResolvedValueOnce({ items: [{ id: "two" }], totalPages: 2 });
  const { result } = renderHook(() =>
    useRtoQueueExport(
      {
        page: 4,
        limit: 25,
        carrier: "Manual",
        minAttempts: "3",
        sort: "attempts",
      },
      [],
    ),
  );
  await act(async () => result.current.exportRows("excel"));
  for (const page of [1, 2]) {
    expect(list).toHaveBeenNthCalledWith(
      page,
      {
        page,
        limit: 100,
        excludePendingCount: "1",
        carrier: "Manual",
        minAttempts: "3",
        sort: "attempts",
      },
      expect.any(AbortSignal),
    );
  }
  expect(download).toHaveBeenCalledExactlyOnceWith(
    "excel",
    [],
    [{ id: "one" }, { id: "two" }],
    "admin-rto-queue",
  );
});
