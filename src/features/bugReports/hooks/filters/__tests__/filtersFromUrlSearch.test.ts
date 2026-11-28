import { afterEach, describe, expect, it, vi } from "vitest";
import { renderHook } from "@testing-library/react";
import { apiClient } from "@/shared/api/client/client";
import { bugReportsApi } from "../../../api/list/bugReports.api";
import { useBugFiltersFromUrl } from "../useBugFiltersFromUrl.hook";

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("search=%20refund%20"),
}));

afterEach(() => vi.restoreAllMocks());

describe("the list search box", () => {
  it("reaches every list request", async () => {
    const filters = renderHook(() => useBugFiltersFromUrl()).result.current;
    expect(filters.search).toBe("refund");

    const request = vi
      .spyOn(apiClient, "getWithResponse")
      .mockResolvedValue({ data: [], meta: {} } as never);
    for (const list of [bugReportsApi.listMine, bugReportsApi.listAdmin]) {
      request.mockClear();
      await list(filters).catch(() => undefined);
      expect(String(request.mock.calls[0]?.[0])).toContain("search=refund");
    }
  });
});
